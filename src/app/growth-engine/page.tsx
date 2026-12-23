import { ButtonLink } from "@/components/ui/button";
import { SectionHead } from "@/components/ui/section-head";
import { PageHero } from "@/components/sections/page-hero";
import { FlexPanels } from "@/components/sections/flex-panels";
import { ProcessStepper } from "@/components/interactive/process-stepper";
import { CtaBand } from "@/components/interactive/cta-band";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Startup MVP and enterprise development",
  "From MVP to enterprise scale. Marici helps US startups launch faster and helps enterprises modernize with dedicated teams, consulting and QA.",
  "/growth-engine",
);

export default function GrowthEngine() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Growth Engine" }]}
        title="A good idea deserves a way forward."
        lead="From an early-stage product to an established business, connect the people, processes and technology behind your next move."
        image="sticky-notes"
        imageAlt="Sticky notes on a wall during a planning workshop"
      >
        <ButtonLink href="/connect-with-us?intent=startup">Talk about your next step</ButtonLink>
      </PageHero>

      <section className="section section--tight" aria-labelledby="paths-title">
        <div className="container">
          <SectionHead
            id="paths-title"
            title="Two paths, one way of working."
            aside={<p>Whether you are testing an idea or making room for change, we start with the question behind it.</p>}
          />
          <FlexPanels
            items={[
              {
                id: "startup",
                title: "Start-up Launchpad",
                text: "Turn the question “could this work?” into something you can test. We explore the problem, shape a proof of concept and plan the engineering for a usable first product.",
                image: "workshop",
                imageAlt: "A team working through ideas around a table",
                more: (
                  <ul className="check-list">
                    <li>Mentoring and product discovery</li>
                    <li>Market and requirements research</li>
                    <li>Proof-of-concept engineering</li>
                    <li>Team scale-up and delivery planning</li>
                  </ul>
                ),
                href: "/connect-with-us?intent=startup",
                linkLabel: "Discuss your start-up",
              },
              {
                id: "enterprise",
                title: "Enterprise Enabler",
                text: "Keep the business moving while making room for what comes next. Modernization needs context: we help you understand existing systems and plan change around your business.",
                image: "office-floor",
                imageAlt: "An open office floor with people at their desks",
                more: (
                  <ul className="check-list">
                    <li>Technology consulting and advisory</li>
                    <li>Implementation and integration</li>
                    <li>Upgrades and migration planning</li>
                    <li>Quality engineering and dedicated teams</li>
                  </ul>
                ),
                href: "/connect-with-us?intent=expert",
                linkLabel: "Discuss your business",
              },
            ]}
          />
        </div>
      </section>

      <section className="section section--mist">
        <div className="container statement">
          <h2>Progress starts with understanding.</h2>
          <div className="statement__body">
            <p className="lead">A team, a tool or a new platform is useful when it answers the right question.</p>
            <p>
              We begin with your business context, test the riskiest assumptions and make the next engineering decision visible.
              The plan should be understandable to the people who depend on it.
            </p>
          </div>
        </div>
      </section>

      <ProcessStepper
        title="A shared path from idea to delivery."
        aside={<p>The same five steps, whether it is a first product or a tenth release.</p>}
      />

      <CtaBand title="What’s your next chapter?" />
    </>
  );
}
