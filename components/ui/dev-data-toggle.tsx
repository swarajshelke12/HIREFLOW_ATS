"use client";

import React from "react";
import { IntakeDatasetMode } from "@/lib/types";

interface DevDataToggleProps {
  mode: IntakeDatasetMode;
  onChange: (nextMode: IntakeDatasetMode) => void;
}

const MODES: { id: IntakeDatasetMode; label: string }[] = [
  { id: "demo", label: "Demo data" },
  { id: "worst", label: "Worst case" },
  { id: "empty", label: "Empty" },
];

/**
 * Dev-only fixture switcher persisted via ?data=demo|worst|empty URL param.
 */
export function DevDataToggle({ mode, onChange }: DevDataToggleProps) {
  if (process.env.NODE_ENV !== "development") {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Development fixture switcher"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 pointer-events-auto"
    >
      <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-zinc-200/95 backdrop-blur-md border border-black/10 shadow-[0_8px_24px_rgba(0,0,0,0.14)] font-sans text-xs">
        {MODES.map((item) => {
          const active = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              aria-pressed={active}
              className={
                active
                  ? "px-3 py-1 rounded-full bg-white text-zinc-950 font-medium shadow-xs cursor-pointer whitespace-nowrap"
                  : "px-3 py-1 rounded-full text-zinc-600 hover:text-zinc-950 font-medium cursor-pointer whitespace-nowrap"
              }
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

