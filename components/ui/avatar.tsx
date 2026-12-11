"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/format";

export interface AvatarProps {
  src?: string | null;
  name?: string | null;
  email?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AvatarProps["size"]>, string> = {
  sm: "w-7 h-7 text-[11px]",
  md: "w-9 h-9 text-xs",
  lg: "w-11 h-11 text-sm",
};

/**
 * Studio avatar with automatic broken-image fallback to grapheme-safe initials.
 */
export function Avatar({ src, name, email, size = "md", className }: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const trimmedSrc = (src ?? "").trim();
  const showImage = Boolean(trimmedSrc) && failedSrc !== trimmedSrc;
  const initials = getInitials(name, email);

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full overflow-hidden select-none",
        "bg-[#f4f4f5] text-[#111111] border border-[rgba(17,17,17,0.08)] font-display font-semibold tracking-tight",
        SIZE_CLASSES[size],
        className,
      )}
      aria-label={name ? `${name} avatar` : "Member avatar"}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={trimmedSrc}
          alt={name ? `${name}` : "Avatar"}
          onError={() => setFailedSrc(trimmedSrc)}
          className="w-full h-full object-cover"
        />
      ) : (
        <span aria-hidden="true" className="leading-none">
          {initials}
        </span>
      )}
    </span>
  );
}

