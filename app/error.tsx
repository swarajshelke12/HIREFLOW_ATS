"use client";

import React from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <main className="min-h-[100dvh] w-full bg-[#f4f4f5] text-[#111111] flex items-center justify-center px-4 py-12">
      <section className="w-full max-w-md rounded-3xl bg-[#ffffff] border border-[rgba(17,17,17,0.07)] p-8 text-center shadow-[0_24px_60px_-15px_rgba(17,17,17,0.07)] space-y-5">
        <span className="inline-block px-3 py-1 rounded-full bg-[#f4f4f5] border border-[rgba(17,17,17,0.06)] font-mono text-[11px] text-[#52525b] tabular-nums">
          STATUS · RECOVERY
        </span>
        <h1 className="font-display text-2xl font-bold tracking-[-0.032em] text-[#111111]">
          Something interrupted the portal
        </h1>
        <p className="text-sm text-[#52525b] leading-relaxed">
          An unexpected client issue occurred. Your session can be safely reset without losing your place.
        </p>
        {error?.digest && (
          <p className="font-mono text-[11px] text-[#71717a] tabular-nums">
            Digest: {error.digest}
          </p>
        )}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-display font-semibold cursor-pointer hover:bg-[#1f1f23] active:scale-[0.98] transition-[transform,background-color] duration-150"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#f4f4f5] border border-[rgba(17,17,17,0.08)] text-[#111111] text-xs font-display font-semibold hover:bg-[#e4e4e7]/70 transition-colors duration-150"
          >
            Return Home
          </Link>
        </div>
      </section>
    </main>
  );
}
