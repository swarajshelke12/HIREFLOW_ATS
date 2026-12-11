/**
 * Deterministic Test Script: Form, Country Code, File Signature & Format Validation Engine
 * Layer 3 Execution Tool
 */

import {
  COUNTRY_CONFIG,
  hasValidResumeSignature,
  validateEmail,
  validateFileSize,
  validatePhone,
  validateResumeFileMeta,
  validateTrackingReference,
} from "../lib/validation";
import { formatCount, getInitials } from "../lib/format";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

function runSelfTest() {
  console.log("Running HireFlow Production Validation Tests...");

  // 1. Email validation
  assert(validateEmail("candidate@example.com") === true, "Valid email failed");
  assert(validateEmail("first.last+ats@example.co.uk") === true, "Plus-addressed email failed");
  assert(validateEmail("invalid-email") === false, "Invalid email passed");
  assert(validateEmail("a".repeat(321) + "@example.com") === false, "Oversized email passed");

  // 2. All 10 Country Phone Validations
  assert(COUNTRY_CONFIG.length === 10, "Expected 10 countries in COUNTRY_CONFIG");
  assert(validatePhone("9876543210", "+91") === true, "IN 10-digit failed");
  assert(validatePhone("987654321", "+91") === false, "IN 9-digit passed unexpectedly");
  assert(validatePhone("13912345678", "+86") === true, "CN 11-digit failed");
  assert(validatePhone("9012345678", "+81") === true, "JP 10-digit failed");
  assert(validatePhone("81234567", "+65") === true, "SG 8-digit failed");
  assert(validatePhone("501234567", "+971") === true, "UAE 9-digit failed");
  assert(validatePhone("7700900077", "+44") === true, "UK 10-digit failed");
  assert(validatePhone("15123456789", "+49") === true, "DE 11-digit failed");
  assert(validatePhone("612345678", "+34") === true, "ES 9-digit failed");
  assert(validatePhone("3123456789", "+39") === true, "IT 10-digit failed");
  assert(validatePhone("612345678", "+31") === true, "NL 9-digit failed");
  assert(validatePhone("1234567890", "+1") === false, "Unsupported country passed");

  // 3. File Size, MIME & Magic Byte Signatures
  assert(validateFileSize(4_800_000, true) === true, "Valid 4.8MB PDF failed");
  assert(validateFileSize(5_200_000, true) === false, "Over 5MB PDF passed");
  assert(validateFileSize(950_000, false) === true, "Valid 950KB Image failed");
  assert(validateFileSize(1_050_000, false) === false, "Over 1MB Image passed");
  assert(validateResumeFileMeta("application/pdf", 0).ok === false, "0-byte file passed");
  assert(validateResumeFileMeta("text/html", 1024).ok === false, "HTML upload passed");
  assert(
    hasValidResumeSignature(new Uint8Array([0x25, 0x50, 0x44, 0x46]), "application/pdf") === true,
    "Valid PDF magic bytes failed",
  );
  assert(
    hasValidResumeSignature(new Uint8Array([0x3c, 0x73, 0x63, 0x72]), "application/pdf") === false,
    "Spoofed PDF signature passed",
  );
  assert(
    hasValidResumeSignature(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]), "image/jpeg") === true,
    "Valid JPEG magic bytes failed",
  );
  assert(
    hasValidResumeSignature(new Uint8Array([0x89, 0x50, 0x4e, 0x47]), "image/png") === true,
    "Valid PNG magic bytes failed",
  );

  // 4. Tracking Reference Codes
  assert(validateTrackingReference("HF-AB12C") === true, "5-char reference format failed");
  assert(validateTrackingReference("HF-A1B2C3") === true, "6-char reference format failed");
  assert(validateTrackingReference("INVALID") === false, "Invalid reference format passed");

  // 5. Grapheme-Safe Initials & Pluralization
  assert(getInitials("Aleksandra Wiśniewska-Kowalczyk") === "AW", "Hyphenated initials failed");
  assert(getInitials("Christopher Alexander Montgomery III") === "CM", "Suffix stripping failed");
  assert(getInitials("👩🏽‍💻 Priya") === "P", "Emoji-first initials failed");
  assert(getInitials("J") === "J", "1-letter initials failed");
  assert(getInitials("", "ops@example.com") === "O", "Email fallback initials failed");
  assert(formatCount(0, "role", "roles") === "0 roles", "Zero pluralization failed");
  assert(formatCount(1, "role", "roles") === "1 role", "Singular pluralization failed");
  assert(formatCount(1284, "applicant", "applicants") === "1,284 applicants", "Thousands formatting failed");

  console.log("SUCCESS: All deterministic production validation assertions passed!");
}

runSelfTest();
