import type { ReactNode } from "react";
import { PageHero } from "./page-hero";

/** Plain reading layout for legal notices. */
export function LegalPage({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <>
      <PageHero crumbs={[{ label: title }]} title={title} lead={lead} />
      <section className="section section--tight">
        <div className="container">
          <div className="legal">{children}</div>
        </div>
      </section>
    </>
  );
}
