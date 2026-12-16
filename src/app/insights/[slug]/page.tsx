import { notFound } from "next/navigation";
import { safeJsonLd } from "@helios/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Photo } from "@/components/ui/photo";
import { SectionHead } from "@/components/ui/section-head";
import { ArticleTools } from "@/components/interactive/article-tools";
import { CtaBand } from "@/components/interactive/cta-band";
import { InsightCard } from "@/components/cards/insight-card";
import { insightCovers } from "@/content/site";
import { insights, readingTime } from "@/content/insights";
import { pageMetadata, siteUrl } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  return article ? pageMetadata(article.title, article.excerpt, `/insights/${article.slug}`) : {};
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  if (!article) notFound();
  const cover = insightCovers[article.slug];
  const sections = article.sections.map((section, index) => ({ id: `section-${index + 1}`, title: section.title }));

  return (
    <>
      <div className="reading-progress" aria-hidden="true" />
      <article>
        <header className="article-hero">
          <div className="container article-hero__head">
            <Breadcrumbs items={[{ label: "Insights", href: "/insights" }, { label: article.topic }]} />
            <span className="chip chip--brand">{article.topic}</span>
            <h1>{article.title}</h1>
            <p className="lead">{article.excerpt}</p>
            <p className="meta">
              <span>{readingTime(article)} min read</span>
              <span>Editorial preview</span>
            </p>
          </div>
        </header>
        <div className="container">
          <div className="article-cover">
            <Photo src={cover.src} alt={cover.alt} width={1600} height={686} sizes="(max-width: 1400px) 100vw, 1320px" priority />
          </div>
        </div>
        <div className="section section--tight">
          <div className="container reading-layout">
            <aside className="reading-aside">
              <ArticleTools sections={sections} />
            </aside>
            <div className="reading-body prose">
              <div className="takeaways">
                <h2>A few things to take away</h2>
                <ul className="check-list">
                  {article.takeaways.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              {article.sections.map((section, index) => (
                <section id={`section-${index + 1}`} key={section.title}>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              ))}
              <p className="editorial-note">
                Original Marici editorial draft for review. This is a general engineering perspective, not a company announcement or
                a promise of project outcomes.
              </p>
            </div>
          </div>
        </div>
      </article>

      <section className="section section--mist" aria-labelledby="more-title">
        <div className="container">
          <SectionHead id="more-title" title="Keep the conversation going." />
          <div className="card-grid">
            {insights
              .filter((item) => item.slug !== slug)
              .slice(0, 3)
              .map((item) => (
                <InsightCard article={item} key={item.slug} />
              ))}
          </div>
        </div>
      </section>

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            mainEntityOfPage: `${siteUrl}/insights/${article.slug}`,
            publisher: { "@type": "Organization", name: "Marici" },
          }),
        }}
      />
    </>
  );
}
