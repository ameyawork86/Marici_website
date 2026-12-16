import { notFound } from "next/navigation";
import { Arrow } from "@helios/ui";
import { safeJsonLd } from "@helios/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { SectionHead } from "@/components/ui/section-head";
import { ArticleTools } from "@/components/interactive/article-tools";
import { CtaBand } from "@/components/interactive/cta-band";
import { StoryCard } from "@/components/cards/story-card";
import { storyCovers } from "@/content/site";
import { isLocal } from "@/content/images";
import { content, stories } from "@/content/stories";
import { pageMetadata, siteUrl } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const story = await content.getStory((await params).slug);
  return story ? pageMetadata(story.title, story.description, `/customer-stories/${story.slug}`) : {};
}

const sections = [
  { id: "challenge", title: "The challenge" },
  { id: "approach", title: "Our approach" },
  { id: "outcome", title: "What the project enabled" },
];

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const story = await content.getStory((await params).slug);
  if (!story) notFound();
  const cover = storyCovers[story.slug];
  const index = stories.findIndex((item) => item.slug === story.slug);
  const next = [stories[(index + 1) % stories.length], stories[(index + 2) % stories.length]];

  return (
    <>
      <article>
        <header className="story-hero">
          <div className="container story-hero__head">
            <Breadcrumbs items={[{ label: "Customer stories", href: "/customer-stories" }, { label: story.industry }]} />
            <span className="chip chip--brand">{story.industry}</span>
            <h1>{story.title}</h1>
            <p className="lead">{story.description}</p>
          </div>
        </header>
        {cover && (
          <div className="container">
            <div className="story-cover">
              <Photo src={cover.src} alt={cover.alt} width={1600} height={686} sizes="(max-width: 1400px) 100vw, 1320px" priority />
            </div>
            <dl className="story-facts">
              <div>
                <dt>Industry</dt>
                <dd>{story.industry}</dd>
              </div>
              <div>
                <dt>Technology</dt>
                <dd>{story.technologies.join(", ")}</dd>
              </div>
              <div>
                <dt>Engagement</dt>
                <dd>Remote engineering team</dd>
              </div>
            </dl>
          </div>
        )}
        <div className="section section--tight">
          <div className="container reading-layout">
            <aside className="reading-aside">
              <ArticleTools sections={sections} />
              <ButtonLink href="/connect-with-us?intent=expert" size="sm">
                Talk to an expert
              </ButtonLink>
            </aside>
            <div className="reading-body">
              <section id="challenge">
                <h2>The challenge</h2>
                <p className="lead">{story.challenge}</p>
              </section>
              <section id="approach">
                <h2>Our approach</h2>
                <ol className="steps">
                  {story.approach.map((text) => (
                    <li key={text}>
                      <p>{text}</p>
                    </li>
                  ))}
                </ol>
              </section>
              <section id="outcome">
                <h2>What the project enabled</h2>
                <ul className="check-list">
                  {story.outcomes.map((outcome) => (
                    <li key={outcome}>{outcome}</li>
                  ))}
                </ul>
              </section>
              <p className="source-note">
                Adapted from Marici’s published project story. Client names and unverified performance figures are omitted.{" "}
                <a href={story.source}>
                  View the original story <Arrow diagonal className="inline-arrow" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </article>

      <section className="section section--mist" aria-labelledby="more-title">
        <div className="container">
          <SectionHead id="more-title" title="Another perspective." aside={<TextLink href="/customer-stories">All customer stories</TextLink>} />
          <div className="duo">
            {next.map((item) => (
              <StoryCard key={item.slug} story={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Your challenge. Our next conversation." />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: story.title,
            description: story.description,
            mainEntityOfPage: `${siteUrl}/customer-stories/${story.slug}`,
            author: { "@type": "Organization", name: "Marici" },
            publisher: {
              "@type": "Organization",
              name: "Marici",
              logo: { "@type": "ImageObject", url: `${siteUrl}/brand/marici-logo.png` },
            },
            ...(cover && isLocal(cover.src) ? { image: `${siteUrl}${cover.src}` } : {}),
          }),
        }}
      />
    </>
  );
}
