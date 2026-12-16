import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { Photo } from "@/components/ui/photo";
import type { ImageSource } from "@/content/images";
import { cn } from "@/lib/utils";
import { SplitWords } from "./split-words";

/** Inner-page hero: breadcrumbs, a rising headline, a lead and a slow coral gradient field. */
export function PageHero({
  crumbs,
  title,
  lead,
  children,
  image,
  imageAlt = "",
}: {
  crumbs: Crumb[];
  title: string;
  lead: string;
  children?: ReactNode;
  image?: ImageSource;
  imageAlt?: string;
}) {
  return (
    <section className={cn("page-hero", !image && "page-hero--solo")}>
      <div className="page-hero__field" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="container page-hero__grid">
        <div className="page-hero__copy">
          <Breadcrumbs items={crumbs} />
          <h1 aria-label={title.replace(/\n/g, " ")}>
            <SplitWords text={title} />
          </h1>
          <p className="lead hero__rise" style={{ ["--d" as string]: "350ms" }}>
            {lead}
          </p>
          {children && (
            <div className="button-row hero__rise" style={{ ["--d" as string]: "450ms" }}>
              {children}
            </div>
          )}
        </div>
        {image && (
          <div className="page-hero__media hero__rise" style={{ ["--d" as string]: "250ms" }}>
            <Photo src={image} alt={imageAlt} width={900} height={1100} sizes="(max-width: 860px) 100vw, 36vw" priority />
          </div>
        )}
      </div>
    </section>
  );
}
