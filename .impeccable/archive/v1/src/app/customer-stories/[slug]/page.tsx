import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Arrow } from "@helios/ui";
import { safeJsonLd } from "@helios/seo";
import { Breadcrumbs, CallToAction, StoryCard } from "@/components/blocks";
import { content, stories } from "@/content/stories";
import { pageMetadata, siteUrl } from "@/lib/metadata";
export const dynamicParams = false;
export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const story = await content.getStory((await params).slug);
  return story
    ? pageMetadata(
        story.title,
        story.description,
        `/customer-stories/${story.slug}`,
      )
    : {};
}
export default async function Story({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const story = await content.getStory((await params).slug);
  if (!story) notFound();
  return (
    <>
      <article>
        <header className="story-header">
          <div className="container">
            <Breadcrumbs
              items={[
                { label: "Customer stories", href: "/customer-stories" },
                { label: story.industry },
              ]}
            />
            <h1>{story.title}</h1>
            <p className="lead">{story.description}</p>
            <div className="story-meta">
              <span>{story.industry}</span>
              <div className="tags">
                {story.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </header>
        {story.image && (
          <div className="container story-banner">
            <Image
              src={story.image}
              alt={story.imageAlt || story.title}
              fill
              sizes="(max-width: 760px) 100vw, 1280px"
              priority
            />
          </div>
        )}
        <div className="container story-body">
          <aside>
            <a href="#challenge">The challenge</a>
            <a href="#approach">Our approach</a>
            <a href="#outcome">What the project enabled</a>
            <Link href="/connect-with-us?intent=expert">
              Discuss a similar challenge
              <Arrow diagonal />
            </Link>
          </aside>
          <div>
            <section id="challenge">
              <h2>The challenge</h2>
              <p className="lead">{story.challenge}</p>
            </section>
            <section id="approach">
              <h2>Our approach</h2>
              {story.approach.map((text, index) => (
                <div className="approach-step" key={text}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{text}</p>
                </div>
              ))}
            </section>
            <section id="outcome">
              <h2>What the project enabled</h2>
              <ul className="check-list">
                {story.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </section>
            <p className="story-source">
              Adapted from Marici’s published project story. Client names and
              unverified performance figures are omitted.{" "}
              <a href={story.source}>
                View the original story
                <Arrow diagonal />
              </a>
            </p>
          </div>
        </div>
      </article>
      <section className="section surface">
        <div className="container">
          <div className="section-heading">
            <h2>Another perspective.</h2>
            <Link className="text-link" href="/customer-stories">
              All customer stories
              <Arrow diagonal />
            </Link>
          </div>
          <div className="featured-stories">
            {stories
              .filter((item) => item.slug !== story.slug)
              .slice(0, 2)
              .map((item) => (
                <StoryCard key={item.slug} story={item} featured />
              ))}
          </div>
        </div>
      </section>
      <CallToAction title="Your challenge. Our next conversation." />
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
              logo: {
                "@type": "ImageObject",
                url: `${siteUrl}/brand/marici-logo.png`,
              },
            },
            ...(story.image ? { image: `${siteUrl}${story.image}` } : {}),
          }),
        }}
      />
    </>
  );
}
