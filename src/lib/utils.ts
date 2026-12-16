/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Exponential ease-out used by every scripted motion on the site. */
export const EASE = [0.16, 1, 0.3, 1] as const;
