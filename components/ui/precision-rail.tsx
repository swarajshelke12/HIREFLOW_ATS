"use client";

import React from "react";

const RAIL_MARKERS = ["01", "02", "03", "04"] as const;

/**
 * Subtle precision ruler tick rail rendered exclusively on large studio viewports.
 */
export function PrecisionRail() {
  return (
    <>
      {/* Left studio calibration rail */}
      <aside
        aria-hidden="true"
        className="hidden xl:flex fixed left-6 inset-y-0 z-10 pointer-events-none flex-col justify-between py-24 select-none"
      >
        <div className="flex flex-col items-start gap-2">
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#111111]/35 uppercase tabular-nums">
            HF // 00
          </span>
          <div className="w-3 h-px bg-[#111111]/20" />
        </div>

        <div className="flex flex-col justify-between flex-1 my-8 border-l border-[rgba(17,17,17,0.08)] pl-2.5">
          {RAIL_MARKERS.map((marker) => (
            <div key={marker} className="flex items-center gap-2">
              <span className="w-2.5 h-px bg-[#111111]/25 -ml-2.5" />
              <span className="font-mono text-[10px] font-medium text-[#111111]/35 tabular-nums">
                {marker}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start gap-1">
          <div className="w-3 h-px bg-[#111111]/20" />
          <span className="font-mono text-[10px] text-[#111111]/30 tabular-nums">
            STUDIO.26
          </span>
        </div>
      </aside>

      {/* Right millimeter tick rail */}
      <aside
        aria-hidden="true"
        className="hidden xl:flex fixed right-6 inset-y-0 z-10 pointer-events-none flex-col justify-between items-end py-28 select-none"
      >
        <span className="font-mono text-[10px] tracking-[0.16em] text-[#111111]/30 uppercase tabular-nums">
          INTAKE
        </span>
        <div className="flex flex-col justify-between h-64 items-end">
          {Array.from({ length: 17 }).map((_, idx) => (
            <span
              key={idx}
              className={
                idx % 4 === 0
                  ? "w-3.5 h-px bg-[#111111]/25"
                  : "w-1.5 h-px bg-[#111111]/12"
              }
            />
          ))}
        </div>
        <span className="font-mono text-[10px] text-[#111111]/30 tabular-nums">
          1:1
        </span>
      </aside>
    </>
  );
}

