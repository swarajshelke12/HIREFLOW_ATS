"use client";

import React, { useState } from "react";
import { Send, Upload, FileText, X, AlertCircle, ShieldCheck, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import GlassmorphismButton from "@/components/ui/glassmorphism-button";
import { CandidateDraft, CountryConfig, SubmissionReceipt } from "@/lib/types";
import { cn } from "@/lib/utils";

export const COUNTRY_CONFIG: CountryConfig[] = [
  { code: "+91", label: "IN (+91)", flag: "🇮🇳", maxLength: 10, placeholder: "98765 43210" },
  { code: "+86", label: "CN (+86)", flag: "🇨🇳", maxLength: 11, placeholder: "139 1234 5678" },
  { code: "+81", label: "JP (+81)", flag: "🇯🇵", maxLength: 10, placeholder: "90 1234 5678" },
  { code: "+65", label: "SG (+65)", flag: "🇸🇬", maxLength: 8, placeholder: "8123 4567" },
  { code: "+971", label: "UAE (+971)", flag: "🇦🇪", maxLength: 9, placeholder: "50 123 4567" },
  { code: "+44", label: "UK (+44)", flag: "🇬🇧", maxLength: 10, placeholder: "7700 900077" },
  { code: "+49", label: "DE (+49)", flag: "🇩🇪", maxLength: 11, placeholder: "151 23456789" },
  { code: "+34", label: "ES (+34)", flag: "🇪🇸", maxLength: 9, placeholder: "612 345 678" },
  { code: "+39", label: "IT (+39)", flag: "🇮🇹", maxLength: 10, placeholder: "312 345 6789" },
  { code: "+31", label: "NL (+31)", flag: "🇳🇱", maxLength: 9, placeholder: "6 12345678" },
];

const MAX_PDF_SIZE = 5_000_000;
const MAX_IMAGE_SIZE = 1_000_000;

interface CandidateFormProps {
  roleTitle?: string;
  draft?: CandidateDraft;
  onSuccess: (receipt: SubmissionReceipt) => void;
}

export function CandidateForm({
  roleTitle = "AI & Automation Specialist",
  draft,
  onSuccess,
}: CandidateFormProps) {
  const [name, setName] = useState(draft?.name ?? "");
  const [countryCode, setCountryCode] = useState(draft?.countryCode ?? "+91");
  const [phone, setPhone] = useState(draft?.phone ?? "");
  const [email, setEmail] = useState(draft?.email ?? "");
  const [file, setFile] = useState<File | null>(() => {
    if (!draft?.sampleResumeName || typeof File === "undefined") return null;
    const mockPayload = new Blob(["%PDF-1.4\n% HireFlow Worst-Case Specimen"], {
      type: "application/pdf",
    });
    return new File([mockPayload], draft.sampleResumeName, { type: "application/pdf" });
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const activeCountry = COUNTRY_CONFIG.find((c) => c.code === countryCode) ?? COUNTRY_CONFIG[0];

  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= activeCountry.maxLength) {
      setPhone(value);
    }
  };

  const validateFile = (selectedFile: File): boolean => {
    const isPDF = selectedFile.type === "application/pdf";
    const isImage = selectedFile.type.startsWith("image/");

    if (!isPDF && !isImage) {
      const message = "Please upload a PDF document or image file (JPG/PNG).";
      setError(message);
      toast.error("Unsupported file format", { description: message });
      return false;
    }

    if (isPDF && selectedFile.size > MAX_PDF_SIZE) {
      const message = "PDF is too large (max 5MB).";
      setError(message);
      toast.error("File exceeds limit", { description: message });
      return false;
    }

    if (isImage && selectedFile.size > MAX_IMAGE_SIZE) {
      const message = "Image is too large (max 1MB).";
      setError(message);
      toast.error("File exceeds limit", { description: message });
      return false;
    }

    setError("");
    setFile(selectedFile);
    toast.success("Resume attached", { description: selectedFile.name });
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      const message = "Please enter your full name.";
      setError(message);
      toast.error(message);
      return;
    }

    if (phone.length !== activeCountry.maxLength) {
      const message = `Please enter a valid ${activeCountry.maxLength}-digit phone number for ${activeCountry.label}.`;
      setError(message);
      toast.error("Invalid phone number", { description: message });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      const message = "Please enter a valid email address.";
      setError(message);
      toast.error(message);
      return;
    }

    if (!file) {
      const message = "Please attach your resume.";
      setError(message);
      toast.error(message);
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Submitting application...");

    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("phone", `${countryCode} ${phone}`);
      formData.append("email", email.trim());
      formData.append("resume", file);

      const webhookUrl =
        process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL ||
        "https://overtensely-polygynous-emilee.ngrok-free.dev/webhook-test/hireflow-apply";

      const response = await fetch(webhookUrl, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Unable to submit application");
      }

      const randomSuffix = Math.random().toString(36).substring(2, 7).toUpperCase();
      const referenceId = `HF-${randomSuffix}`;

      toast.success("Application submitted", {
        id: toastId,
        description: `Reference ${referenceId} confirmed.`,
      });

      onSuccess({
        referenceId,
        candidateName: name.trim(),
        email: email.trim(),
        phone: `${countryCode} ${phone}`,
        roleTitle,
        submittedAt: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      });
    } catch {
      const message = "Service temporarily busy. Please try again in a moment.";
      setError(message);
      toast.error("Submission failed", { id: toastId, description: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      aria-labelledby="intake-heading"
      className="w-full max-w-xl mx-auto rounded-3xl bg-[#ffffff] border border-[rgba(17,17,17,0.07)] p-6 sm:p-8 text-[#111111] shadow-[0_24px_60px_-15px_rgba(17,17,17,0.07),0_1px_2px_rgba(17,17,17,0.04)]"
    >
      {/* Card Header */}
      <div className="space-y-3 pb-6 mb-6 border-b border-[rgba(17,17,17,0.07)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f4f4f5] border border-[rgba(17,17,17,0.06)] font-mono text-[11px] font-medium text-[#111111] whitespace-nowrap shrink-0 tabular-nums">
            <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
            DIRECT APPLICATION
          </span>
          <span className="font-mono text-[11px] text-[#71717a] tabular-nums whitespace-nowrap shrink-0">
            STEPS 01–04
          </span>
        </div>

        <h1
          id="intake-heading"
          className="font-display text-2xl sm:text-[28px] font-bold tracking-[-0.032em] leading-[1.15] text-[#111111] [overflow-wrap:anywhere]"
        >
          {roleTitle}
        </h1>
        <p className="text-sm text-[#52525b] leading-relaxed">
          Complete the four sections below. Every submission is reviewed directly by the studio hiring lead.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* 01 · Full Name */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-md bg-[#f4f4f5] border border-[rgba(17,17,17,0.07)] font-mono text-[10px] font-semibold text-[#111111] tabular-nums shrink-0">
              01
            </span>
            <label
              htmlFor="candidate-name"
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[#52525b]"
            >
              Full Name
            </label>
          </div>
          <input
            id="candidate-name"
            name="name"
            type="text"
            dir="auto"
            required
            autoComplete="name"
            placeholder="Aleksandra Kowalczyk"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full min-w-0 px-4 py-3 rounded-xl bg-[#f4f4f5]/60 border border-[rgba(17,17,17,0.09)] text-[#111111] placeholder:text-[#71717a] text-sm outline-none transition-[border-color,background-color,box-shadow] duration-150 hover:border-[rgba(17,17,17,0.2)] focus:bg-[#ffffff] focus:border-[#111111] focus:ring-2 focus:ring-[#111111]/10"
          />
        </div>

        {/* 02 · Phone */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-md bg-[#f4f4f5] border border-[rgba(17,17,17,0.07)] font-mono text-[10px] font-semibold text-[#111111] tabular-nums shrink-0">
                02
              </span>
              <label
                htmlFor="candidate-phone"
                className="text-xs font-semibold uppercase tracking-[0.06em] text-[#52525b] truncate"
              >
                Phone Number
              </label>
            </div>
            <span className="font-mono text-[11px] text-[#71717a] tabular-nums whitespace-nowrap shrink-0">
              {phone.length}/{activeCountry.maxLength} digits
            </span>
          </div>

          <div className="flex gap-2">
            <div className="relative w-28 min-[380px]:w-32 sm:w-36 shrink-0">
              <select
                id="country-code"
                aria-label="Country Code"
                value={countryCode}
                onChange={(e) => {
                  setCountryCode(e.target.value);
                  setPhone("");
                }}
                className="w-full h-full appearance-none pl-3 pr-8 py-3 rounded-xl bg-[#f4f4f5]/60 border border-[rgba(17,17,17,0.09)] text-[#111111] text-sm font-medium outline-none cursor-pointer transition-[border-color,background-color,box-shadow] duration-150 hover:border-[rgba(17,17,17,0.2)] focus:bg-[#ffffff] focus:border-[#111111] focus:ring-2 focus:ring-[#111111]/10"
              >
                {COUNTRY_CONFIG.map((c) => (
                  <option key={c.code} value={c.code} className="bg-white text-[#111111]">
                    {c.flag ?? ""} {c.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#52525b]"
              />
            </div>

            <input
              id="candidate-phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              required
              autoComplete="tel-national"
              placeholder={activeCountry.placeholder}
              maxLength={activeCountry.maxLength}
              value={phone}
              onChange={handlePhoneInput}
              className="flex-1 min-w-0 px-4 py-3 rounded-xl bg-[#f4f4f5]/60 border border-[rgba(17,17,17,0.09)] text-[#111111] placeholder:text-[#71717a] text-sm font-mono tabular-nums outline-none transition-[border-color,background-color,box-shadow] duration-150 hover:border-[rgba(17,17,17,0.2)] focus:bg-[#ffffff] focus:border-[#111111] focus:ring-2 focus:ring-[#111111]/10"
            />
          </div>
        </div>

        {/* 03 · Email */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-md bg-[#f4f4f5] border border-[rgba(17,17,17,0.07)] font-mono text-[10px] font-semibold text-[#111111] tabular-nums shrink-0">
              03
            </span>
            <label
              htmlFor="candidate-email"
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[#52525b]"
            >
              Email Address
            </label>
          </div>
          <input
            id="candidate-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full min-w-0 px-4 py-3 rounded-xl bg-[#f4f4f5]/60 border border-[rgba(17,17,17,0.09)] text-[#111111] placeholder:text-[#71717a] text-sm outline-none transition-[border-color,background-color,box-shadow] duration-150 hover:border-[rgba(17,17,17,0.2)] focus:bg-[#ffffff] focus:border-[#111111] focus:ring-2 focus:ring-[#111111]/10"
          />
        </div>

        {/* 04 · Resume Upload */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-md bg-[#f4f4f5] border border-[rgba(17,17,17,0.07)] font-mono text-[10px] font-semibold text-[#111111] tabular-nums shrink-0">
              04
            </span>
            <label
              htmlFor="resume-upload"
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[#52525b]"
            >
              Resume (PDF or Image)
            </label>
          </div>

          <div
            className="relative group cursor-pointer"
            onDragEnter={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              setDragActive(false);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              if (e.dataTransfer.files?.[0]) validateFile(e.dataTransfer.files[0]);
            }}
          >
            <input
              type="file"
              id="resume-upload"
              accept=".pdf, application/pdf, image/jpeg, image/png"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
              onChange={(e) => {
                if (e.target.files?.[0]) validateFile(e.target.files[0]);
              }}
            />

            <div
              className={cn(
                "w-full p-5 rounded-2xl border border-dashed transition-[border-color,background-color] duration-150",
                dragActive
                  ? "border-[#111111] bg-[#f4f4f5]"
                  : file
                    ? "border-emerald-600/35 bg-emerald-50/60"
                    : "border-[rgba(17,17,17,0.16)] bg-[#f4f4f5]/50 hover:border-[rgba(17,17,17,0.35)]",
              )}
            >
              {file ? (
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <span className="w-9 h-9 rounded-xl bg-emerald-600/10 border border-emerald-600/20 flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4 text-emerald-700" />
                    </span>
                    <div className="text-left min-w-0 flex-1">
                      <p
                        title={file.name}
                        className="text-sm font-semibold text-[#111111] [overflow-wrap:anywhere] leading-snug"
                      >
                        {file.name}
                      </p>
                      <p className="text-xs text-[#52525b] font-mono tabular-nums mt-0.5">
                        {Math.max(0.01, file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFile(null);
                      toast.info("Resume removed");
                    }}
                    aria-label="Remove file"
                    className="p-1.5 rounded-lg bg-[#ffffff] border border-[rgba(17,17,17,0.08)] hover:bg-red-50 hover:text-red-600 hover:border-red-200 text-[#52525b] transition-colors z-30 shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1.5 py-1 text-center">
                  <span className="w-9 h-9 rounded-full bg-[#ffffff] border border-[rgba(17,17,17,0.08)] flex items-center justify-center shadow-xs mb-0.5">
                    <Upload className="w-4 h-4 text-[#111111]" />
                  </span>
                  <p className="text-sm font-medium text-[#111111]">
                    {dragActive ? "Drop your resume here" : "Click to browse or drop your resume"}
                  </p>
                  <p className="font-mono text-[11px] text-[#71717a] tabular-nums">
                    PDF max 5MB · JPG / PNG max 1MB
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="min-w-0 [overflow-wrap:anywhere]">{error}</span>
          </div>
        )}

        <div className="pt-1">
          <GlassmorphismButton type="submit" disabled={loading}>
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Submitting Application...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Send className="w-4 h-4" />
                Submit Application
              </span>
            )}
          </GlassmorphismButton>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#71717a] pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#52525b] shrink-0" />
          <span>Encrypted intake · Confidential candidate handling</span>
        </div>
      </form>
    </section>
  );
}
