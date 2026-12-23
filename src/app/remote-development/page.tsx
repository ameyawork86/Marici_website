import { Faq } from "@helios/ui";
import { FaqSchema } from "@/components/ui/faq-schema";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { SectionHead } from "@/components/ui/section-head";
import { PageHero } from "@/components/sections/page-hero";
import { LineArt, type Drawing } from "@/components/sections/line-art";
import { EngagementModels } from "@/components/interactive/engagement-models";
import { ProcessStepper } from "@/components/interactive/process-stepper";
import { CtaBand } from "@/components/interactive/cta-band";
import { StoryCard } from "@/components/cards/story-card";
import { remoteFaq } from "@/content/site";
import { stories } from "@/content/stories";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Offshore development center services",
  "Build a dedicated offshore development center with a US partner. Turnkey teams, infrastructure and DevOps for distributed work. Start in as little as 3 weeks.",
  "/remote-development",
);

const offers: { title: string; text: string; drawing: Drawing }[] = [
  { title: "Turnkey ODC", text: "A dedicated development environment, team structure and agreed delivery process.", drawing: "turnkey" },
  {
    title: "Infrastructure buildout",
    text: "An environment tailored to your engineering requirements, access controls and tooling.",
    drawing: "infrastructure",
  },
  {
    title: "Digital specialists",
    text: "Focused technical skills to complement your team or address a particular challenge.",
    drawing: "specialists",
  },
  {
    title: "Shared infrastructure",
    text: "Development infrastructure arranged around the capacity your existing team needs.",
    drawing: "shared",
  },
];

export default function RemoteDevelopment() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Remote development" }]}
        title={"Your ambition. Our people.\nOne team."}
        lead="Remote engineering built around your product, your processes and the way you want to grow."
        image="team-pairing"
        imageAlt="Two engineers reviewing code together at a desk"
      >
        <ButtonLink href="/connect-with-us?intent=expert">Find your engagement model</ButtonLink>
        <TextLink href="#models">Compare the models</TextLink>
      </PageHero>

      <section className="section section--tight">
        <div className="container statement">
          <h2>More than capacity. A real extension of your team.</h2>
          <div className="statement__body">
            <p className="lead">An offshore development center should bring people closer to the work.</p>
            <p>
              We agree how we’ll plan, communicate, review and deliver before we write the first line of code. Whether you need
              a fully distributed team or a hybrid model, your context shapes the engagement.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--mist" id="models" aria-labelledby="models-title">
        <div className="container">
          <SectionHead
            id="models-title"
            title="Four ways to work together."
            aside={<p>Choose a starting point. The dial shows how each model’s hours meet yours.</p>}
          />
          <EngagementModels />
        </div>
      </section>

      <section className="section" aria-labelledby="odc-title">
        <div className="container">
          <SectionHead id="odc-title" title="The foundations of a useful ODC." aside={<p>The people are only the beginning.</p>} />
          <div className="offer-grid">
            {offers.map((offer) => (
              <div className="offer" key={offer.title}>
                <LineArt kind={offer.drawing} mode="static" />
                <h3>{offer.title}</h3>
                <p>{offer.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--mist" aria-labelledby="agreement-title">
        <div className="container working-agreement">
          <div className="working-agreement__media">
            <Photo src="video-call" alt="A laptop showing a video meeting with several participants" width={1000} height={800} />
          </div>
          <div className="working-agreement__copy">
            <h2 id="agreement-title">Clear communication. Visible ownership.</h2>
            <p className="lead">Good remote work is designed, not left to chance.</p>
            <ul className="check-list">
              <li>Agreed overlap hours and written handovers.</li>
              <li>Shared backlog, review process and definition of done.</li>
              <li>Access controls, confidentiality and IP terms established up front.</li>
              <li>AI-assisted tools discussed and approved for the project.</li>
              <li>A working rhythm that changes when your needs do.</li>
            </ul>
          </div>
        </div>
      </section>

      <ProcessStepper
        title="Build the relationship. Then build the software."
        aside={<p>Five steps from the first call to a team that keeps improving.</p>}
      />

      <section className="section" aria-labelledby="practice-title">
        <div className="container">
          <SectionHead
            id="practice-title"
            title="Remote delivery, in practice."
            aside={<TextLink href="/customer-stories">See all stories</TextLink>}
          />
          <div className="duo">
            <StoryCard story={stories[0]} />
            <StoryCard story={stories[5]} />
          </div>
        </div>
      </section>

      <section className="section section--mist" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div>
            <h2 id="faq-title">Let’s clear a few things up.</h2>
            <p className="muted">Straight answers on ODCs, time zones, security and getting started.</p>
          </div>
          <Faq items={remoteFaq} />
          <FaqSchema items={remoteFaq} />
        </div>
      </section>

      <CtaBand title="Let’s find your way of working." />
    </>
  );
}
