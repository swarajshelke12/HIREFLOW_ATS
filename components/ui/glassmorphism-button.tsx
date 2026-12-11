import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type GlassmorphismButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Content inside the button (text, icons, spinner, etc.) */
  children: ReactNode;
  /** Visual variant: obsidian primary or studio subtle */
  variant?: "primary" | "secondary";
};

/**
 * Studio-minimal obsidian primary CTA button with tactile press feedback.
 */
export default function GlassmorphismButton({
  children,
  variant = "primary",
  className,
  disabled,
  ...props
}: GlassmorphismButtonProps) {
  return (
    <button
      disabled={disabled}
      className={cn(
        "relative inline-flex items-center justify-center w-full rounded-2xl px-6 py-3.5 font-display text-[15px] font-semibold tracking-tight select-none",
        "transition-[transform,background-color,box-shadow,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ffffff]",
        variant === "primary"
          ? "bg-[#111111] text-white shadow-[0_8px_20px_-6px_rgba(17,17,17,0.35),inset_0_1px_0_rgba(255,255,255,0.14)]"
          : "bg-[#f4f4f5] text-[#111111] border border-[rgba(17,17,17,0.08)]",
        !disabled && variant === "primary" && "cursor-pointer hover:bg-[#1f1f23] active:scale-[0.98]",
        !disabled && variant === "secondary" && "cursor-pointer hover:bg-[#e4e4e7]/70 active:scale-[0.98]",
        disabled && "opacity-55 cursor-not-allowed",
        className,
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2 whitespace-nowrap">
        {children}
      </span>
    </button>
  );
}
