import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { Assessment } from "@/components/interactive/assessment";
import { CtaBand } from "@/components/interactive/cta-band";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "DevOps assessment",
  "Take a short self-assessment of your build, release and operations workflow. No email needed.",
  "/devops-assessment",
);

export default function DevOps() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "DevOps assessment" }]}
        title="Less friction between code and customer."
        lead="Take a short look at your delivery habits. Five questions to help you decide where a deeper conversation could be useful."
      >
        <ButtonLink href="#assessment">Take the self-assessment</ButtonLink>
      </PageHero>

      <section className="section section--tight" id="assessment" aria-labelledby="assessment-title">
        <div className="container assessment-layout">
          <div>
            <h2 id="assessment-title">Where does delivery get difficult?</h2>
            <p>Think about the way your team works today. There are no right answers here, just a starting point.</p>
            <ul className="check-list">
              <li>Build and release workflows</li>
              <li>Observability and response</li>
              <li>Recovery and infrastructure</li>
              <li>Documentation and handovers</li>
            </ul>
          </div>
          <Assessment />
        </div>
      </section>

      <section className="section section--mist">
        <div className="container statement">
          <h2>A conversation grounded in your workflow.</h2>
          <div className="statement__body">
            <p className="lead">The questionnaire can suggest where to look. Your team provides the context.</p>
            <p>
              For a deeper review, we can discuss your current pipeline, operational responsibilities and the changes you’re
              considering. Scope, access and deliverables are agreed before any technical work begins.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Let’s talk about your delivery workflow."
        action={{ label: "Book a delivery conversation", href: "/connect-with-us?intent=expert&topic=devops" }}
      />
    </>
  );
}
