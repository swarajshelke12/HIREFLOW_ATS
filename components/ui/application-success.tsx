"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import confetti from "canvas-confetti";
import GlassmorphismCta from "@/components/ui/glassmorphism-cta";
import { Avatar } from "@/components/ui/avatar";
import { SubmissionReceipt } from "@/lib/types";

interface ApplicationSuccessProps {
  receipt: SubmissionReceipt;
  onReset: () => void;
}

export function ApplicationSuccess({ receipt, onReset }: ApplicationSuccessProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    confetti({
      particleCount: 70,
      spread: 65,
      origin: { y: 0.6 },
      zIndex: 100,
    });
  }, []);

  const handleCopyReference = async () => {
    try {
      await navigator.clipboard.writeText(receipt.referenceId);
      setCopied(true);
      toast.success("Reference copied", { description: receipt.referenceId });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy reference ID");
    }
  };

  return (
    <section
      aria-labelledby="success-heading"
      className="w-full max-w-xl mx-auto rounded-3xl bg-[#ffffff] border border-[rgba(17,17,17,0.07)] p-7 sm:p-10 text-[#111111] shadow-[0_24px_60px_-15px_rgba(17,17,17,0.07),0_1px_2px_rgba(17,17,17,0.04)] text-center space-y-6"
    >
      <div className="flex items-center justify-center gap-3">
        <Avatar name={receipt.candidateName} email={receipt.email} size="lg" />
        <div className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-5 h-5 text-emerald-700" />
        </div>
      </div>

      <div className="space-y-2.5">
        <span className="inline-block px-2.5 py-1 rounded-full bg-[#f4f4f5] border border-[rgba(17,17,17,0.06)] font-mono text-[11px] font-medium text-[#52525b] tabular-nums">
          RECEIPT CONFIRMED · {receipt.submittedAt}
        </span>
        <h1
          id="success-heading"
          className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.032em] text-[#111111]"
        >
          Application Received
        </h1>
        <p className="text-[#52525b] text-sm max-w-md mx-auto leading-relaxed [overflow-wrap:anywhere]">
          Thank you,{" "}
          <strong dir="auto" className="text-[#111111] font-semibold">
            {receipt.candidateName}
          </strong>
          . Your dossier for{" "}
          <span className="text-[#111111] font-medium">{receipt.roleTitle}</span> has been queued for
          review. Confirmation updates will be sent to{" "}
          <span className="font-mono text-xs text-[#111111] [overflow-wrap:anywhere]">
            {receipt.email}
          </span>
          .
        </p>
      </div>

      <div className="p-4 rounded-2xl bg-[#f4f4f5] border border-[rgba(17,17,17,0.07)] text-xs flex items-center justify-between gap-3">
        <div className="text-left min-w-0 flex-1">
          <span className="text-[#71717a] block font-mono text-[10px] uppercase tracking-wider">
            Application Reference
          </span>
          <span className="font-mono font-semibold text-[#111111] text-sm tabular-nums break-all">
            {receipt.referenceId}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopyReference}
          aria-label="Copy reference code"
          className="p-2 rounded-xl bg-[#ffffff] border border-[rgba(17,17,17,0.08)] hover:bg-[#111111] hover:text-white text-[#111111] transition-colors shrink-0 cursor-pointer active:scale-[0.96]"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>

      <div className="pt-1 flex justify-center">
        <GlassmorphismCta
          label="Submit Another Application"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onReset();
          }}
        />
      </div>
    </section>
  );
}
