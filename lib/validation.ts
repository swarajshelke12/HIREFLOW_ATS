import { CountryConfig } from "./types";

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

export const MAX_PDF_SIZE = 5_000_000;
export const MAX_IMAGE_SIZE = 1_000_000;
export const ALLOWED_IMAGE_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  return trimmed.length <= 320 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function validatePhone(phone: string, countryCode: string): boolean {
  const country = COUNTRY_CONFIG.find((c) => c.code === countryCode);
  if (!country) return false;
  return /^\d+$/.test(phone) && phone.length === country.maxLength;
}

export function validateFileSize(sizeBytes: number, isPdf: boolean): boolean {
  if (sizeBytes <= 0) return false;
  return isPdf ? sizeBytes <= MAX_PDF_SIZE : sizeBytes <= MAX_IMAGE_SIZE;
}

export function validateResumeFileMeta(
  mimeType: string,
  sizeBytes: number,
): { ok: true; isPdf: boolean } | { ok: false; error: string } {
  const isPdf = mimeType === "application/pdf";
  const isImage = ALLOWED_IMAGE_MIME_TYPES.has(mimeType);

  if (!isPdf && !isImage) {
    return {
      ok: false,
      error: "Please upload a PDF document or image file (JPG/PNG).",
    };
  }

  if (sizeBytes <= 0) {
    return { ok: false, error: "Uploaded file appears to be empty." };
  }

  if (isPdf && sizeBytes > MAX_PDF_SIZE) {
    return { ok: false, error: "PDF is too large (max 5MB)." };
  }

  if (isImage && sizeBytes > MAX_IMAGE_SIZE) {
    return { ok: false, error: "Image is too large (max 1MB)." };
  }

  return { ok: true, isPdf };
}

/**
 * Checks leading magic bytes for PDF, JPEG, PNG, and WebP files to prevent spoofed MIME types.
 */
export function hasValidResumeSignature(bytes: Uint8Array, mimeType: string): boolean {
  if (bytes.length < 4) return false;
  if (mimeType === "application/pdf") {
    // %PDF
    return bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
  }
  if (mimeType === "image/jpeg") {
    return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (mimeType === "image/png") {
    return bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  }
  if (mimeType === "image/webp" && bytes.length >= 12) {
    // RIFF....WEBP
    return (
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50
    );
  }
  return false;
}

export function validateTrackingReference(referenceId: string): boolean {
  return /^HF-[A-Z0-9]{5,8}$/.test(referenceId);
}
