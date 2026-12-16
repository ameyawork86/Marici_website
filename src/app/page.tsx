import Link from "next/link";
import { Faq } from "@helios/ui";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { SectionHead } from "@/components/ui/section-head";
import { SplitWords } from "@/components/sections/split-words";
import { TimeDial } from "@/components/sections/time-dial";
import { Marquee } from "@/components/interactive/marquee";
import { ServicesStack } from "@/components/interactive/services-stack";
import { StorySlideshow } from "@/components/interactive/story-slideshow";
import { EngagementModels } from "@/components/interactive/engagement-models";
import { ProcessStepper } from "@/components/interactive/process-stepper";
import { HoverList } from "@/components/interactive/hover-list";
import { CtaBand } from "@/components/interactive/cta-band";
import { InsightCard } from "@/components/cards/insight-card";
import { industries, insightCovers, remoteFaq } from "@/content/site";
import { stories } from "@/content/stories";
import { insights, readingTime } from "@/content/insights";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Remote engineering teams that work on your clock",
  "Dedicated remote engineering teams and offshore development centres, arranged around your working day, your backlog and your definition of done.",
);

const headline = "An engineering team that works on your clock.";

export default function Home() {
  const [featured, ...more] = insights;
  const featuredCover = insightCovers[featured.slug];
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <h1 aria-label={headline}>
              <SplitWords text={headline} />
            </h1>
            <p className="lead hero__rise" style={{ ["--d" as string]: "520ms" }}>
              Marici builds dedicated remote teams and offshore development centres that plan, review and ship inside your
              process, with working hours arranged around yours.
            </p>
            <div className="button-row hero__rise" style={{ ["--d" as string]: "620ms" }}>
              <ButtonLink href="/connect-with-us">Start a conversation</ButtonLink>
              <TextLink href="/customer-stories">See our work</TextLink>
            </div>
          </div>
          <TimeDial />
        </div>
      </section>

      <Marquee label="Stories from" items={industries} />

      <section className="section">
        <div className="container statement">
          <h2>The right team changes what’s possible.</h2>
          <div className="statement__body">
            <p className="lead">Great software starts with people who understand what you’re trying to do.</p>
            <p>
              We bring engineering expertise, product thinking and a collaborative way of working. Across locations and time
              zones, we become part of your team: same backlog, same reviews, same idea of done.
            </p>
            <TextLink href="/about-marici">Get to know Marici</TextLink>
          </div>
        </div>
      </section>

      <section className="section section--mist" id="what-we-do" aria-labelledby="services-title">
        <div className="container">
          <SectionHead
            id="services-title"
            title="From your next idea to your next release."
            aside={<p>Five ways to add engineering capacity, shape a product or fix the way it ships.</p>}
          />
          <ServicesStack />
        </div>
      </section>

      <section className="section" aria-labelledby="work-title">
        <div className="container">
          <SectionHead
            id="work-title"
            title="The work speaks for the way we think."
            aside={
              <>
                <p>Seven projects across industries, told without the marketing gloss.</p>
                <TextLink href="/customer-stories">All customer stories</TextLink>
              </>
            }
          />
          <StorySlideshow stories={stories} />
        </div>
      </section>

      <section className="section section--mist" aria-labelledby="models-title">
        <div className="container">
          <SectionHead
            id="models-title"
            title="One size never fits every ambition."
            aside={<p>Pick a starting point and watch how its hours meet yours. We shape the details together.</p>}
          />
          <EngagementModels />
        </div>
      </section>

      <ProcessStepper
        title="Clear thinking. Connected delivery."
        aside={<p>From the first conversation to a team that keeps getting better, the next step is always visible.</p>}
      />

      <section className="section" aria-labelledby="expertise-title">
        <div className="container">
          <SectionHead
            id="expertise-title"
            title="Deep expertise. A broader perspective."
            aside={<p>Focused practices, backed by the engineering businesses of the Helios group.</p>}
          />
          <HoverList
            items={[
              {
                title: "Microsoft practice",
                text: "Dynamics 365, Microsoft 365, SharePoint and .NET.",
                href: "/microsoft-practice",
              },
              {
                title: "Python & Django",
                text: "Applications, integrations and data workflows.",
                href: "/python-development-services",
              },
              {
                title: "DevOps & delivery",
                text: "A practical starting point for better releases.",
                href: "/devops-assessment",
              },
              {
                title: "The Helios Group",
                text: "Sister brands with regional and specialist depth.",
                href: "/the-helios-group",
              },
            ]}
          />
        </div>
      </section>

      <section className="section section--mist" aria-labelledby="insights-title">
        <div className="container">
          <SectionHead
            id="insights-title"
            title="A little perspective goes a long way."
            aside={<TextLink href="/insights">All insights</TextLink>}
          />
          <article className="feature-article">
            <div className="feature-article__media">
              <Photo src={featuredCover.src} alt="" width={1200} height={750} sizes="(max-width: 860px) 100vw, 55vw" />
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
          <div className="card-grid">
            {more.slice(0, 3).map((article) => (
              <InsightCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div>
            <h2 id="faq-title">Before the first conversation.</h2>
            <p className="muted">A few straight answers about working with a remote team.</p>
            <ButtonLink href="/connect-with-us?intent=expert" variant="outline">
              Ask us something else
            </ButtonLink>
          </div>
          <Faq items={remoteFaq.slice(0, 4)} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
