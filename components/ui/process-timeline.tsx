"use client";

import React from "react";
import { HiringStage } from "@/lib/types";

interface ProcessTimelineProps {
  stages: HiringStage[];
}

/**
 * Four-stage numbered studio hiring process overview (01-04).
 */
export function ProcessTimeline({ stages }: ProcessTimelineProps) {
  return (
    <section aria-labelledby="process-heading" className="w-full max-w-3xl mx-auto space-y-5">
      <div className="rounded-3xl bg-[#ffffff] border border-[rgba(17,17,17,0.07)] p-5 sm:p-6 shadow-[0_16px_40px_-15px_rgba(17,17,17,0.05)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="process-heading"
              className="font-display text-xl sm:text-2xl font-bold tracking-[-0.032em] text-[#111111]"
            >
              Intake &amp; Evaluation Protocol
            </h2>
            <p className="text-xs sm:text-sm text-[#52525b] mt-0.5">
              Transparent four-step review SLA from submission to studio decision.
            </p>
          </div>
          <span className="font-mono text-[11px] font-medium px-3 py-1.5 rounded-full bg-[#f4f4f5] border border-[rgba(17,17,17,0.06)] text-[#111111] tabular-nums whitespace-nowrap shrink-0">
            01 — 04 PIPELINE
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {stages.map((stage) => (
          <article
            key={stage.step}
            className="rounded-3xl bg-[#ffffff] border border-[rgba(17,17,17,0.07)] p-5 sm:p-6 shadow-[0_14px_36px_-14px_rgba(17,17,17,0.05)] flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#111111] text-white font-mono text-xs font-semibold tabular-nums shrink-0">
                {stage.step}
              </span>
              <span className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#f4f4f5] border border-[rgba(17,17,17,0.06)] text-[#52525b] tabular-nums whitespace-nowrap shrink-0">
                SLA · {stage.sla}
              </span>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display text-lg font-bold tracking-[-0.025em] text-[#111111]">
                {stage.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#52525b] leading-relaxed">
                {stage.summary}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

