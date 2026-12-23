import { Faq } from "@helios/ui";
import { ButtonLink } from "@/components/ui/button";
import { SectionHead } from "@/components/ui/section-head";
import { PageHero } from "./page-hero";
import { FlexPanels } from "./flex-panels";
import { ProcessStepper } from "@/components/interactive/process-stepper";
import { CtaBand } from "@/components/interactive/cta-band";
import { StoryCard } from "@/components/cards/story-card";
import type { Capability } from "@/content/capabilities";
import { stories } from "@/content/stories";
import { FaqSchema } from "@/components/ui/faq-schema";

/** Shared layout for the AI, Microsoft and Python capability pages. */
export function CapabilityPage({ page }: { page: Capability }) {
  const related = page.stories.map((slug) => stories.find((story) => story.slug === slug)).filter((s) => s !== undefined);
  return (
    <>
      <PageHero crumbs={[{ label: page.name }]} title={page.title} lead={page.lead} image={page.image} imageAlt={page.imageAlt}>
        <ButtonLink href={`/connect-with-us?intent=expert&topic=${page.slug}`}>Discuss your project</ButtonLink>
      </PageHero>

      <section className="section section--tight">
        <div className="container statement">
          <h2>{page.intro}</h2>
          <div className="statement__body">
            <p className="lead">{page.body}</p>
            <ul className="chips" aria-label="Technologies">
              {page.tags.map((tag) => (
                <li className="chip chip--line" key={tag}>
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--mist" aria-labelledby="help-title">
        <div className="container">
          <SectionHead id="help-title" title="Where we can help." />
          <FlexPanels items={page.items.map((item) => ({ title: item.title, text: item.text, image: item.image }))} />
        </div>
      </section>

      <ProcessStepper
        title="The technology is part of the picture. The way we work matters too."
        aside={<p>Every engagement follows the same five steps, adjusted to your team.</p>}
      />

      <section className="section" aria-labelledby="related-title">
        <div className="container">
          <SectionHead id="related-title" title="More work from the team." />
          <div className="duo">
            {related.map((story) => (
              <StoryCard key={story.slug} story={story} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--mist" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div>
            <h2 id="faq-title">A little more context.</h2>
            <p className="muted">Questions we often hear before a project starts.</p>
          </div>
          <Faq items={page.faq} />
          <FaqSchema items={page.faq} />
        </div>
      </section>

      <CtaBand title="Bring us the system that needs to work better." />
    </>
  );
}
