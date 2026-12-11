import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  COUNTRY_CONFIG,
  hasValidResumeSignature,
  validateEmail,
  validatePhone,
  validateResumeFileMeta,
} from "@/lib/validation";

export const runtime = "nodejs";

const DEFAULT_WEBHOOK_URL =
  "https://overtensely-polygynous-emilee.ngrok-free.dev/webhook-test/hireflow-apply";

const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const ipHits = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: true } | { allowed: false; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    ipHits.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  ipHits.set(ip, recent);
  return { allowed: true };
}

function createReferenceId(): string {
  return `HF-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function POST(request: NextRequest) {
  const rate = checkRateLimit(getClientIp(request));
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many submissions from this network. Please wait a few minutes and retry." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      },
    );
  }

  let incomingForm: FormData;
  try {
    incomingForm = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid multipart form payload." }, { status: 400 });
  }

  const name = String(incomingForm.get("name") ?? "").trim();
  const countryCode = String(incomingForm.get("countryCode") ?? "").trim();
  const rawPhone = String(incomingForm.get("phone") ?? "").trim();
  const email = String(incomingForm.get("email") ?? "").trim();
  const roleTitle = String(incomingForm.get("roleTitle") ?? "").trim() || "AI & Automation Specialist";
  const resumeEntry = incomingForm.get("resume");

  if (!name || name.length > 200) {
    return NextResponse.json(
      { error: "Please provide a valid full name (1–200 characters)." },
      { status: 400 },
    );
  }

  // Accept either separate countryCode + digits OR combined "+91 9876543210"
  let resolvedCode = countryCode;
  let resolvedDigits = rawPhone;
  if (!resolvedCode && rawPhone.includes(" ")) {
    const [maybeCode, ...rest] = rawPhone.split(" ");
    resolvedCode = maybeCode ?? "";
    resolvedDigits = rest.join("").replace(/\s+/g, "");
  }

  const matchedCountry = COUNTRY_CONFIG.find((c) => c.code === resolvedCode);
  if (!matchedCountry || !validatePhone(resolvedDigits, matchedCountry.code)) {
    return NextResponse.json(
      { error: "Please provide a valid localized phone number." },
      { status: 400 },
    );
  }

  if (!validateEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (!(resumeEntry instanceof File)) {
    return NextResponse.json({ error: "Please attach your resume." }, { status: 400 });
  }

  const fileCheck = validateResumeFileMeta(resumeEntry.type, resumeEntry.size);
  if (!fileCheck.ok) {
    return NextResponse.json({ error: fileCheck.error }, { status: 400 });
  }

  const headerBytes = new Uint8Array(await resumeEntry.slice(0, 12).arrayBuffer());
  if (!hasValidResumeSignature(headerBytes, resumeEntry.type)) {
    return NextResponse.json(
      { error: "Uploaded file contents do not match a valid PDF, JPG, or PNG document." },
      { status: 400 },
    );
  }

  const referenceId = createReferenceId();
  const submittedAt = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const forwardData = new FormData();
  forwardData.append("name", name);
  forwardData.append("phone", `${matchedCountry.code} ${resolvedDigits}`);
  forwardData.append("email", email);
  forwardData.append("roleTitle", roleTitle.slice(0, 200));
  forwardData.append("referenceId", referenceId);
  forwardData.append("resume", resumeEntry, resumeEntry.name);

  const webhookUrl =
    process.env.N8N_WEBHOOK_URL ||
    process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL ||
    DEFAULT_WEBHOOK_URL;

  try {
    const upstreamResponse = await fetch(webhookUrl, {
      method: "POST",
      body: forwardData,
      headers: {
        "ngrok-skip-browser-warning": "true",
      },
      signal: AbortSignal.timeout(15_000),
    });

    if (!upstreamResponse.ok) {
      return NextResponse.json(
        { error: "Intake pipeline is temporarily unavailable. Please try again shortly." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        roleTitle: roleTitle.slice(0, 200),
        submittedAt,
      },
      { status: 200 },
    );
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === "TimeoutError";
    return NextResponse.json(
      {
        error: isTimeout
          ? "Intake pipeline timed out. Please retry in a moment."
          : "Unable to reach intake service. Please try again in a moment.",
      },
      { status: isTimeout ? 504 : 502 },
    );
  }
}
