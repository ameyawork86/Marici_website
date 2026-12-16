import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Section heading with an optional supporting line or action aligned to its baseline. */
export function SectionHead({
  title,
  aside,
  className,
  id,
}: {
  title: ReactNode;
  aside?: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("section-head", className)}>
      <h2 id={id}>{title}</h2>
      {aside && <div className="section-head__aside">{aside}</div>}
    </div>
  );
}
