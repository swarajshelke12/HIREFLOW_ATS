"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Inbox, MapPin, Users } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { formatCount, formatDateStamp } from "@/lib/format";
import { RoleOpening } from "@/lib/types";
import { cn } from "@/lib/utils";

interface RoleDirectoryProps {
  roles: RoleOpening[];
  selectedRoleTitle: string;
  onSelectRole: (role: RoleOpening) => void;
}

const STATUS_STYLES: Record<RoleOpening["status"], string> = {
  Open: "bg-emerald-50 text-emerald-800 border-emerald-200",
  Urgent: "bg-[#111111] text-white border-[#111111]",
  "Closing Soon": "bg-amber-50 text-amber-900 border-amber-200",
};

/**
 * Studio role directory with sliding layoutId department filter pills and break-ui hardened rows.
 */
export function RoleDirectory({ roles, selectedRoleTitle, onSelectRole }: RoleDirectoryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const departments = useMemo(() => {
    const unique = new Set<string>();
    for (const role of roles) {
      if (role.department?.trim()) {
        unique.add(role.department.trim());
      }
    }
    return ["All", ...Array.from(unique)];
  }, [roles]);

  const effectiveFilter = departments.includes(activeFilter) ? activeFilter : "All";

  const filteredRoles = useMemo(() => {
    if (effectiveFilter === "All") return roles;
    return roles.filter((r) => r.department?.trim() === effectiveFilter);
  }, [roles, effectiveFilter]);

  return (
    <section aria-labelledby="roles-heading" className="w-full max-w-3xl mx-auto space-y-5">
      {/* Header + Filter Strip */}
      <div className="rounded-3xl bg-[#ffffff] border border-[rgba(17,17,17,0.07)] p-5 sm:p-6 shadow-[0_16px_40px_-15px_rgba(17,17,17,0.05)]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="min-w-0">
            <h2
              id="roles-heading"
              className="font-display text-xl sm:text-2xl font-bold tracking-[-0.032em] text-[#111111]"
            >
              Open Studio Roles
            </h2>
            <p className="text-xs sm:text-sm text-[#52525b] mt-0.5">
              Select an opening to prefill the direct application form.
            </p>
          </div>
          <span className="font-mono text-xs font-medium px-3 py-1.5 rounded-full bg-[#f4f4f5] border border-[rgba(17,17,17,0.06)] text-[#111111] tabular-nums whitespace-nowrap shrink-0">
            {formatCount(filteredRoles.length, "role", "roles")}
          </span>
        </div>

        {/* Sliding layoutId pill filters */}
        {departments.length > 1 && (
          <div
            role="group"
            aria-label="Filter roles by department"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-[#f4f4f5] border border-[rgba(17,17,17,0.05)]"
          >
            {departments.map((dept) => {
              const isActive = effectiveFilter === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setActiveFilter(dept)}
                  className={cn(
                    "relative px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer select-none max-w-full",
                    "transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]",
                    isActive ? "text-white" : "text-[#52525b] hover:text-[#111111]",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="role-filter-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.12 }
                          : { type: "spring", duration: 0.35, bounce: 0.12 }
                      }
                      className="absolute inset-0 rounded-xl bg-[#111111]"
                    />
                  )}
                  <span className="relative z-10 block truncate max-w-[200px]" title={dept}>
                    {dept}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Empty State */}
      {filteredRoles.length === 0 ? (
        <div className="rounded-3xl bg-[#ffffff] border border-[rgba(17,17,17,0.07)] p-10 text-center space-y-3 shadow-[0_16px_40px_-15px_rgba(17,17,17,0.05)]">
          <span className="w-11 h-11 rounded-full bg-[#f4f4f5] border border-[rgba(17,17,17,0.07)] flex items-center justify-center mx-auto">
            <Inbox className="w-5 h-5 text-[#52525b]" />
          </span>
          <h3 className="font-display text-lg font-bold tracking-[-0.025em] text-[#111111]">
            No Open Roles Matching Filter
          </h3>
          <p className="text-sm text-[#52525b] max-w-sm mx-auto">
            There are currently no published positions in this view. Reset filters or submit a general application.
          </p>
          {effectiveFilter !== "All" && (
            <button
              type="button"
              onClick={() => setActiveFilter("All")}
              className="inline-flex items-center px-4 py-2 rounded-full bg-[#111111] text-white text-xs font-medium cursor-pointer hover:bg-[#1f1f23] active:scale-[0.98] transition-[transform,background-color] duration-150"
            >
              Show all roles
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredRoles.map((role) => {
            const isSelected = role.title === selectedRoleTitle;
            return (
              <article
                key={role.id}
                className={cn(
                  "rounded-3xl bg-[#ffffff] border p-5 sm:p-6 transition-[border-color,box-shadow] duration-150",
                  "shadow-[0_14px_36px_-14px_rgba(17,17,17,0.05)]",
                  isSelected
                    ? "border-[#111111]/40 ring-1 ring-[#111111]/10"
                    : "border-[rgba(17,17,17,0.07)] hover:border-[rgba(17,17,17,0.18)]",
                )}
              >
                {/* Top row: 01-04 index + status + date */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-[#f4f4f5] border border-[rgba(17,17,17,0.07)] font-mono text-[11px] font-semibold text-[#111111] tabular-nums shrink-0">
                      {role.code}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-medium whitespace-nowrap shrink-0",
                        STATUS_STYLES[role.status],
                      )}
                    >
                      {role.status}
                    </span>
                  </div>

                  <span className="font-mono text-[11px] text-[#71717a] tabular-nums whitespace-nowrap shrink-0">
                    {formatDateStamp(role.postedAt)}
                  </span>
                </div>

                {/* Role Title & Optional Metadata */}
                <div className="space-y-2 mb-5">
                  <h3
                    dir="auto"
                    className="font-display text-lg sm:text-xl font-bold tracking-[-0.028em] leading-snug text-[#111111] [overflow-wrap:anywhere]"
                  >
                    {role.title}
                  </h3>

                  {(role.department || role.location || role.compensation) && (
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#52525b]">
                      {role.department && (
                        <span className="font-medium text-[#111111] [overflow-wrap:anywhere]">
                          {role.department}
                        </span>
                      )}
                      {role.location && (
                        <span className="inline-flex items-center gap-1 min-w-0 [overflow-wrap:anywhere]">
                          <MapPin className="w-3.5 h-3.5 text-[#71717a] shrink-0" />
                          <span>{role.location}</span>
                        </span>
                      )}
                      {role.compensation && (
                        <span className="font-mono text-[11px] text-[#111111] tabular-nums">
                          {role.compensation}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Bottom row: Hiring Lead + Stats + CTA */}
                <div className="pt-4 border-t border-[rgba(17,17,17,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Lead info (top-aligned if wrapping, min-w-0, shrink-0 avatar) */}
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <Avatar
                      src={role.lead.avatarUrl}
                      name={role.lead.name}
                      email={role.lead.email}
                      size="md"
                    />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p
                        dir="auto"
                        className="text-sm font-semibold text-[#111111] leading-snug [overflow-wrap:anywhere]"
                      >
                        {role.lead.name}
                      </p>
                      {role.lead.title && (
                        <p className="text-xs text-[#52525b] leading-snug [overflow-wrap:anywhere]">
                          {role.lead.title}
                        </p>
                      )}
                      <p className="font-mono text-[11px] text-[#71717a] leading-snug [overflow-wrap:anywhere]">
                        {role.lead.email}
                      </p>
                    </div>
                  </div>

                  {/* Metrics + Apply trigger */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <div className="flex items-center gap-3 font-mono text-[11px] text-[#52525b] tabular-nums whitespace-nowrap">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#71717a] shrink-0" />
                        {formatCount(role.applicantCount, "applicant", "applicants")}
                      </span>
                      <span className="text-[#d4d4d8]" aria-hidden="true">
                        /
                      </span>
                      <span>{formatCount(role.openSeats, "seat", "seats")}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectRole(role)}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-display font-semibold whitespace-nowrap shrink-0 cursor-pointer",
                        "transition-[transform,background-color] duration-150 active:scale-[0.97]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]",
                        isSelected
                          ? "bg-[#f4f4f5] text-[#111111] border border-[rgba(17,17,17,0.12)]"
                          : "bg-[#111111] text-white hover:bg-[#1f1f23]",
                      )}
                    >
                      <span>{isSelected ? "Selected" : "Apply"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

