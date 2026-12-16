import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * 1.5px line drawings built from the ring in the Marici logo. `.draw` strokes draw in with scroll
 * (services) or draw once (process, with `once`). Decorative: always aria-hidden.
 */
export type Drawing =
  | "rings"
  | "rise"
  | "loop"
  | "grid"
  | "brackets"
  | "question"
  | "plan"
  | "onboard"
  | "build"
  | "improve"
  | "why"
  | "context"
  | "product"
  | "ownership"
  | "turnkey"
  | "infrastructure"
  | "specialists"
  | "shared";

function drawings(d: string): Record<Drawing, ReactNode> {
  return {
    rings: (
      <>
        <circle className={d} pathLength={1} cx="60" cy="60" r="44" />
        <circle className={cn(d, "accent")} pathLength={1} cx="60" cy="60" r="28" />
        <path className={cn(d, "blue")} pathLength={1} d="M60 16a44 44 0 0 1 44 44" />
        <circle className="accent" cx="60" cy="60" r="4" />
      </>
    ),
    rise: (
      <>
        <path className={d} pathLength={1} d="M14 100h92" />
        <path className={cn(d, "accent")} pathLength={1} d="M18 88c18-4 26-20 38-30s28-12 46-40" />
        <path className={d} pathLength={1} d="M86 18h16v16" />
        <circle className="accent" cx="56" cy="58" r="4" />
      </>
    ),
    loop: (
      <>
        <path className={d} pathLength={1} d="M60 60c-14-18-44-18-44 0s30 18 44 0 44-18 44 0-30 18-44 0Z" />
        <circle className={cn(d, "accent")} pathLength={1} cx="60" cy="60" r="8" />
        <path className={cn(d, "blue")} pathLength={1} d="M92 48l12 12-12 12" />
      </>
    ),
    grid: (
      <>
        <rect className={d} pathLength={1} x="16" y="16" width="38" height="38" rx="8" />
        <rect className={cn(d, "accent")} pathLength={1} x="66" y="16" width="38" height="38" rx="8" />
        <rect className={d} pathLength={1} x="16" y="66" width="38" height="38" rx="8" />
        <rect className={cn(d, "blue")} pathLength={1} x="66" y="66" width="38" height="38" rx="19" />
      </>
    ),
    brackets: (
      <>
        <path className={d} pathLength={1} d="M40 22 16 60l24 38" />
        <path className={d} pathLength={1} d="M80 22l24 38-24 38" />
        <path className={cn(d, "accent")} pathLength={1} d="M68 18 52 102" />
      </>
    ),
    question: (
      <>
        <circle className={d} pathLength={1} cx="60" cy="60" r="44" />
        <path className={cn(d, "accent")} pathLength={1} d="M46 48a14 14 0 1 1 20 12c-4 2-6 5-6 10v4" />
        <circle className="accent" cx="60" cy="86" r="3" />
      </>
    ),
    plan: (
      <>
        <rect className={d} pathLength={1} x="18" y="22" width="84" height="76" rx="10" />
        <path className={d} pathLength={1} d="M18 44h84M42 22v76" />
        <path className={cn(d, "accent")} pathLength={1} d="M56 62h30M56 78h20" />
      </>
    ),
    onboard: (
      <>
        <circle className={d} pathLength={1} cx="40" cy="60" r="24" />
        <circle className={cn(d, "accent")} pathLength={1} cx="80" cy="60" r="24" />
        <path className={cn(d, "blue")} pathLength={1} d="M14 100h92" />
      </>
    ),
    build: (
      <>
        <path className={d} pathLength={1} d="M20 96h80" />
        <rect className={d} pathLength={1} x="24" y="64" width="22" height="32" rx="4" />
        <rect className={cn(d, "accent")} pathLength={1} x="50" y="44" width="22" height="52" rx="4" />
        <rect className={d} pathLength={1} x="76" y="24" width="22" height="72" rx="4" />
      </>
    ),
    improve: (
      <>
        <path className={d} pathLength={1} d="M96 60a36 36 0 1 1-10.5-25.5" />
        <path className={cn(d, "accent")} pathLength={1} d="M88 18v18H70" />
        <circle className="accent" cx="60" cy="60" r="5" />
      </>
    ),
    why: (
      <>
        <circle className={d} pathLength={1} cx="52" cy="52" r="30" />
        <path className={cn(d, "accent")} pathLength={1} d="m74 74 30 30" />
      </>
    ),
    context: (
      <>
        <rect className={d} pathLength={1} x="16" y="26" width="64" height="44" rx="10" />
        <rect className={cn(d, "accent")} pathLength={1} x="40" y="54" width="64" height="44" rx="10" />
      </>
    ),
    product: (
      <>
        <path className={d} pathLength={1} d="M60 14 104 38v44L60 106 16 82V38Z" />
        <path className={cn(d, "accent")} pathLength={1} d="M16 38l44 24 44-24M60 62v44" />
      </>
    ),
    ownership: (
      <>
        <circle className={d} pathLength={1} cx="44" cy="60" r="28" />
        <circle className={cn(d, "accent")} pathLength={1} cx="76" cy="60" r="28" />
      </>
    ),
    turnkey: (
      <>
        <circle className={cn(d, "accent")} pathLength={1} cx="40" cy="60" r="20" />
        <path className={d} pathLength={1} d="M60 60h48M92 60v16M104 60v12" />
      </>
    ),
    infrastructure: (
      <>
        <rect className={d} pathLength={1} x="18" y="20" width="84" height="24" rx="6" />
        <rect className={d} pathLength={1} x="18" y="50" width="84" height="24" rx="6" />
        <rect className={cn(d, "accent")} pathLength={1} x="18" y="80" width="84" height="24" rx="6" />
      </>
    ),
    specialists: (
      <>
        <circle className={d} pathLength={1} cx="60" cy="40" r="18" />
        <path className={d} pathLength={1} d="M24 104c4-20 18-32 36-32s32 12 36 32" />
        <circle className={cn(d, "accent")} pathLength={1} cx="96" cy="30" r="10" />
      </>
    ),
    shared: (
      <>
        <circle className={d} pathLength={1} cx="60" cy="60" r="16" />
        <circle className={cn(d, "accent")} pathLength={1} cx="24" cy="30" r="10" />
        <circle className={cn(d, "accent")} pathLength={1} cx="96" cy="30" r="10" />
        <circle className={cn(d, "accent")} pathLength={1} cx="60" cy="102" r="10" />
        <path className={d} pathLength={1} d="M32 36l16 14M88 36 72 50M60 76v16" />
      </>
    ),
  };
}

export function LineArt({
  kind,
  mode = "loop",
  className,
}: {
  kind: Drawing;
  mode?: "loop" | "once" | "static";
  className?: string;
}) {
  const d = mode === "loop" ? "draw" : mode === "once" ? "draw-once" : "";
  return (
    <svg className={cn("line-art", className)} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      {drawings(d)[kind]}
    </svg>
  );
}
