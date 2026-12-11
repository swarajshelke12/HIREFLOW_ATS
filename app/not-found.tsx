import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[100dvh] w-full bg-[#f4f4f5] text-[#111111] flex items-center justify-center px-4 py-12">
      <section className="w-full max-w-md rounded-3xl bg-[#ffffff] border border-[rgba(17,17,17,0.07)] p-8 text-center shadow-[0_24px_60px_-15px_rgba(17,17,17,0.07)] space-y-5">
        <span className="inline-block px-3 py-1 rounded-full bg-[#f4f4f5] border border-[rgba(17,17,17,0.06)] font-mono text-[11px] text-[#52525b] tabular-nums">
          404 · NOT FOUND
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.032em] text-[#111111]">
          Page not found
        </h1>
        <p className="text-sm text-[#52525b] leading-relaxed">
          The route you requested does not exist on the HireFlow Career Portal.
        </p>
        <div className="pt-1">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-display font-semibold hover:bg-[#1f1f23] active:scale-[0.98] transition-[transform,background-color] duration-150"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Candidate Portal
          </Link>
        </div>
      </section>
    </main>
  );
}
