"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { toast } from "sonner";
import { Spotlight } from "@/components/ui/spotlight";
import { PrecisionRail } from "@/components/ui/precision-rail";
import { Navbar } from "@/components/ui/navbar";
import { CandidateForm } from "@/components/ui/candidate-form";
import { ApplicationSuccess } from "@/components/ui/application-success";
import { RoleDirectory } from "@/components/ui/role-directory";
import { ProcessTimeline } from "@/components/ui/process-timeline";
import { DevDataToggle } from "@/components/ui/dev-data-toggle";
import { PORTAL_DATASETS } from "@/lib/fixtures";
import { IntakeDatasetMode, PortalTab, RoleOpening, SubmissionReceipt } from "@/lib/types";

const IS_DEV = process.env.NODE_ENV === "development";
const STUDIO_EASE = [0.23, 1, 0.32, 1] as const;

function parseDataMode(raw: string | null): IntakeDatasetMode {
  if (raw === "worst" || raw === "empty" || raw === "demo") {
    return raw;
  }
  return "demo";
}

function CandidatePortalContent() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<PortalTab>("apply");
  const [datasetMode, setDatasetMode] = useState<IntakeDatasetMode>("demo");
  const [selectedRoleTitle, setSelectedRoleTitle] = useState<string>(
    PORTAL_DATASETS.demo.roles[0]?.title ?? "AI & Automation Specialist",
  );
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  // Read ?data=demo|worst|empty in development mode
  useEffect(() => {
    if (!IS_DEV) return;
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const nextMode = parseDataMode(params.get("data"));
      setDatasetMode(nextMode);
      const firstRole = PORTAL_DATASETS[nextMode].roles[0];
      if (firstRole) {
        setSelectedRoleTitle(firstRole.title);
      }
    };
    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const handleDatasetChange = (nextMode: IntakeDatasetMode) => {
    if (!IS_DEV) return;
    setDatasetMode(nextMode);
    setReceipt(null);
    const firstRole = PORTAL_DATASETS[nextMode].roles[0];
    setSelectedRoleTitle(firstRole ? firstRole.title : "General Studio Application");

    const url = new URL(window.location.href);
    url.searchParams.set("data", nextMode);
    window.history.replaceState({}, "", url.toString());
  };

  const activeDataset = IS_DEV ? PORTAL_DATASETS[datasetMode] : PORTAL_DATASETS.demo;

  const handleSelectRole = (role: RoleOpening) => {
    setSelectedRoleTitle(role.title);
    setReceipt(null);
    setActiveTab("apply");
    toast.success("Role selected", { description: role.title });
  };

  const viewMotionProps = prefersReducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.16, ease: STUDIO_EASE },
      }
    : {
        initial: { opacity: 0, transform: "translateY(10px) scale(0.985)" },
        animate: { opacity: 1, transform: "translateY(0px) scale(1)" },
        exit: { opacity: 0, transform: "translateY(-8px) scale(0.985)" },
        transition: { duration: 0.24, ease: STUDIO_EASE },
      };

  return (
    <main className="min-h-[100dvh] w-full bg-[#f4f4f5] text-[#111111] relative flex flex-col justify-between overflow-x-hidden">
      {/* Studio Ambient Skylight */}
      <Spotlight className="-top-48 left-0 md:left-48 md:-top-80 fixed pointer-events-none" fill="#111111" />

      {/* Precision Ruler Tick Rail (xl+ viewports) */}
      <PrecisionRail />

      {/* Floating Frosted-Glass Pill Navbar */}
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        openRolesCount={activeDataset.roles.length}
      />

      {/* Main Studio Container */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 pt-24 sm:pt-28 pb-20 flex-1 flex flex-col justify-center">
        {/* Compact Studio Hero Intro */}
        <div className="text-center max-w-xl mx-auto mb-7 space-y-2">
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#71717a] tabular-nums">
            HIREFLOW STUDIO · CANDIDATE PORTAL
          </p>
          <p className="font-display text-lg sm:text-xl font-semibold tracking-[-0.025em] text-[#111111]">
            Direct, distraction-free intake built for craftspeople.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "apply" && (
            <motion.div
              key={receipt ? `receipt-${receipt.referenceId}` : `form-${datasetMode}`}
              {...viewMotionProps}
            >
              {receipt ? (
                <ApplicationSuccess receipt={receipt} onReset={() => setReceipt(null)} />
              ) : (
                <CandidateForm
                  key={`candidate-form-${datasetMode}`}
                  roleTitle={selectedRoleTitle}
                  draft={IS_DEV ? activeDataset.draft : undefined}
                  onSuccess={(newReceipt) => setReceipt(newReceipt)}
                />
              )}
            </motion.div>
          )}

          {activeTab === "roles" && (
            <motion.div key={`roles-${datasetMode}`} {...viewMotionProps}>
              <RoleDirectory
                roles={activeDataset.roles}
                selectedRoleTitle={selectedRoleTitle}
                onSelectRole={handleSelectRole}
              />
            </motion.div>
          )}

          {activeTab === "process" && (
            <motion.div key="process-timeline" {...viewMotionProps}>
              <ProcessTimeline stages={activeDataset.stages} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* High-Contrast Dark (#050505) Studio Footer */}
      <footer className="relative z-10 bg-[#050505] text-[#f4f4f5] border-t border-white/10 py-8 px-4">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display text-sm font-bold tracking-[-0.025em] text-white">
              HireFlow Career Portal
            </p>
            <p className="text-xs text-zinc-400">
              Precision candidate intake &amp; studio evaluation workflow.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-zinc-400 tabular-nums">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              ENCRYPTED INTAKE
            </span>
            <span>REV 2026.12</span>
          </div>
        </div>
      </footer>

      {/* Dev-only ?data=demo|worst|empty toggle */}
      {IS_DEV && <DevDataToggle mode={datasetMode} onChange={handleDatasetChange} />}
    </main>
  );
}

export default function CandidatePortal() {
  return (
    <MotionConfig reducedMotion="user">
      <CandidatePortalContent />
    </MotionConfig>
  );
}
