import Link from "next/link";
import Image from "next/image";
import { Arrow } from "@helios/ui";
import type { Story } from "@helios/content-sdk";
import { breadcrumbs, safeJsonLd } from "@helios/seo";
import { siteUrl } from "@/lib/metadata";

export function ButtonLink({
  href,
  children,
  secondary = false,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`button${secondary ? " button-secondary" : ""}${light ? " button-light" : ""}`}
    >
      {children}
      <Arrow />
    </Link>
  );
}
export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          {all.map((item, i) => (
            <li key={item.label}>
              {i > 0 && <span aria-hidden="true">/</span>}
              {item.href ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(
            breadcrumbs(
              all.map((item) => ({
                name: item.label,
                url: item.href ? `${siteUrl}${item.href}` : undefined,
              })),
            ),
          ),
        }}
      />
    </>
  );
}
export function PageHero({
  title,
  description,
  crumb,
  children,
}: {
  title: string;
  description: string;
  crumb: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <Breadcrumbs items={[{ label: crumb }]} />
        <div className="page-hero-grid">
          <div>
            <h1>{title}</h1>
            <p className="lead">{description}</p>
            {children && <div className="hero-actions">{children}</div>}
          </div>
          <div className="page-ring" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
export function StoryCard({
  story,
  featured = false,
}: {
  story: Story;
  featured?: boolean;
}) {
  return (
    <article className={`story-card${featured ? " story-featured" : ""}`}>
      <Link
        href={`/customer-stories/${story.slug}`}
        className="story-image"
        tabIndex={-1}
        aria-hidden="true"
      >
        {story.image ? (
          <Image
            src={story.image}
            alt=""
            fill
            sizes={
              featured
                ? "(max-width: 760px) 100vw, 50vw"
                : "(max-width: 760px) 100vw, 33vw"
            }
          />
        ) : (
          <div
            className={`story-art art-${story.industry === "Remote delivery" ? "remote" : story.industry === "Mobility" ? "mobility" : "code"}`}
          >
            <div className="art-ring" />
            <span>
              {story.industry === "Remote delivery"
                ? "Working as one."
                : story.industry === "Mobility"
                  ? "Always connected."
                  : story.industry === "Quality engineering"
                    ? "Quality, built in."
                    : "Connected by design."}
            </span>
          </div>
        )}
        <span className="image-link">
          <Arrow diagonal />
        </span>
      </Link>
      <div className="story-copy">
        <h3>
          <Link href={`/customer-stories/${story.slug}`}>{story.title}</Link>
        </h3>
        <span className="category">{story.industry}</span>
        <p>{story.description}</p>
        <div className="tags">
          {story.technologies.slice(0, 3).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
export function CallToAction({
  title = "Good things start with a conversation.",
  description = "Tell us what you’re building. We’ll work out how to get there together.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <ButtonLink href="/connect-with-us">
          Tell us about your project
        </ButtonLink>
      </div>
    </section>
  );
}
export function Process() {
  return (
    <ol className="process">
      <li>
        <span>01</span>
        <h3>Understand</h3>
        <p>
          Your product, your people, and what better delivery would look like.
        </p>
      </li>
      <li>
        <span>02</span>
        <h3>Shape</h3>
        <p>
          The right skills, engagement model and working rhythm for your team.
        </p>
      </li>
      <li>
        <span>03</span>
        <h3>Build together</h3>
        <p>
          Shared planning, visible progress and an agreed approach to quality.
        </p>
      </li>
      <li>
        <span>04</span>
        <h3>Keep improving</h3>
        <p>
          Review what works, resolve friction and adapt as your product grows.
        </p>
      </li>
    </ol>
  );
}
