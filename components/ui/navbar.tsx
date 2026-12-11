"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PortalTab } from "@/lib/types";
import { cn } from "@/lib/utils";

interface NavbarProps {
  activeTab: PortalTab;
  onTabChange: (tab: PortalTab) => void;
  openRolesCount: number;
}

const NAV_ITEMS: { id: PortalTab; label: string }[] = [
  { id: "apply", label: "Apply" },
  { id: "roles", label: "Roles" },
  { id: "process", label: "Process" },
];

/**
 * Floating frosted-glass pill top bar with sliding layoutId tab indicator.
 */
export function Navbar({ activeTab, onTabChange, openRolesCount }: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className="w-full max-w-3xl mx-auto flex items-center justify-between gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 rounded-full bg-white/80 backdrop-blur-xl border border-[rgba(17,17,17,0.07)] shadow-[0_8px_32px_-8px_rgba(17,17,17,0.08)] pointer-events-auto"
      >
        {/* Brand mark */}
        <button
          type="button"
          onClick={() => onTabChange("apply")}
          className="flex items-center gap-2 pl-1 pr-1.5 sm:pr-2 py-1 rounded-full shrink-0 cursor-pointer transition-opacity duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
        >
          <span className="w-7 h-7 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0">
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </span>
          <span className="hidden min-[360px]:inline font-display text-sm sm:text-[15px] font-bold tracking-[-0.032em] text-[#111111] whitespace-nowrap">
            HireFlow
          </span>
        </button>

        {/* Sliding layoutId pill navigation */}
        <div
          role="tablist"
          aria-label="Portal sections"
          className="flex items-center gap-0.5 p-1 rounded-full bg-[#f4f4f5] border border-[rgba(17,17,17,0.05)] min-w-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "relative px-2.5 min-[380px]:px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap cursor-pointer select-none",
                  "transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]",
                  isActive ? "text-white" : "text-[#52525b] hover:text-[#111111]",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.12 }
                        : { type: "spring", duration: 0.36, bounce: 0.14 }
                    }
                    className="absolute inset-0 rounded-full bg-[#111111] shadow-[0_2px_8px_rgba(17,17,17,0.18)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span>{item.label}</span>
                  {item.id === "roles" && (
                    <span
                      className={cn(
                        "font-mono text-[10px] px-1.5 py-0.5 rounded-full tabular-nums",
                        isActive ? "bg-white/15 text-white" : "bg-black/5 text-[#52525b]",
                      )}
                    >
                      {openRolesCount}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right live intake status pill */}
        <div className="hidden sm:flex items-center gap-2 pr-2.5 pl-2.5 py-1.5 rounded-full bg-[#f4f4f5]/80 border border-[rgba(17,17,17,0.05)] shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
          <span className="font-mono text-[11px] font-medium text-[#52525b] whitespace-nowrap tabular-nums">
            INTAKE · 2026
          </span>
        </div>
      </nav>
    </header>
  );
}
