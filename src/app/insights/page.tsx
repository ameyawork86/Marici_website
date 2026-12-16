import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { PageHero } from "@/components/sections/page-hero";
import { InsightExplorer } from "@/components/interactive/insight-explorer";
import { CtaBand } from "@/components/interactive/cta-band";
import { insightCovers } from "@/content/site";
import { insights, readingTime } from "@/content/insights";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Engineering insights",
  "Practical perspectives on remote engineering, thoughtful delivery, DevOps and product decisions.",
  "/insights",
);

export default function Insights() {
  const featured = insights[0];
  return (
    <>
      <PageHero
        crumbs={[{ label: "Insights" }]}
        title="Ideas worth building on."
        lead="Practical perspectives on engineering, people and the work between them."
      />
      <section className="section section--tight" aria-labelledby="featured-title">
        <div className="container">
          <h2 id="featured-title" className="visually-hidden">
            Featured
          </h2>
          <article className="feature-article">
            <div className="feature-article__media">
              <Photo src={insightCovers[featured.slug].src} alt="" width={1200} height={750} sizes="(max-width: 860px) 100vw, 55vw" priority />
            </div>
            <div className="feature-article__copy">
              <span className="chip chip--brand">{featured.topic}</span>
              <h3>
                <Link href={`/insights/${featured.slug}`}>{featured.title}</Link>
              </h3>
              <p>{featured.excerpt}</p>
              <p className="meta">
                <span>{readingTime(featured)} min read</span>
              </p>
            </div>
          </article>
        </div>
      </section>
      <section className="section section--mist" aria-labelledby="library-title">
        <div className="container">
          <h2 id="library-title" style={{ marginBottom: 32 }}>
            Explore the thinking.
          </h2>
          <InsightExplorer articles={insights} />
          <p className="editorial-note" style={{ marginTop: 40 }}>
            Original engineering articles prepared for editorial review. Company announcements will be added when available.
          </p>
        </div>
      </section>
      <CtaBand title="A good conversation can change the direction." />
    </>
  );
}
