import type { AnchorHTMLAttributes } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";

export type GlassmorphismCtaProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  label?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  avatarName?: string;
};

/**
 * Studio-minimal pill action CTA with optional safe Avatar fallback.
 */
export default function GlassmorphismCta({
  label = "Continue",
  avatarSrc,
  avatarAlt = "Member avatar",
  avatarName,
  className,
  href = "#",
  onClick,
  ...props
}: GlassmorphismCtaProps) {
  const showAvatar = Boolean(avatarSrc?.trim() || avatarName?.trim());

  return (
    <a
      href={href}
      onClick={(event) => {
        if (href === "#") event.preventDefault();
        onClick?.(event);
      }}
      className={cn(
        "group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#111111] text-white px-5 py-3 text-sm font-display font-semibold tracking-tight cursor-pointer select-none",
        "shadow-[0_10px_24px_-8px_rgba(17,17,17,0.35),inset_0_1px_0_rgba(255,255,255,0.14)]",
        "transition-[transform,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]",
        "hover:bg-[#1f1f23] active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ffffff]",
        className,
      )}
      {...props}
    >
      {showAvatar && (
        <Avatar
          src={avatarSrc}
          name={avatarName || avatarAlt}
          size="sm"
          className="border-white/15 bg-white/10 text-white"
        />
      )}
      <span className="whitespace-nowrap">{label}</span>
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/12 shrink-0 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <ArrowUpRight className="w-3.5 h-3.5 text-white" strokeWidth={2} />
      </span>
    </a>
  );
}
