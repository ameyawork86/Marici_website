import { PageHero } from "@/components/sections/page-hero";
import { SectionHead } from "@/components/ui/section-head";
import { HoverList } from "@/components/interactive/hover-list";
import { CtaBand } from "@/components/interactive/cta-band";
import { groupBrands } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "The Helios Group: software companies in US, EU, India",
  "Marici is part of the Helios Group: five software companies in the US, India, the Netherlands, Finland and Switzerland, building software since 2006.",
  "/the-helios-group",
);

export default function Group() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "The Helios Group" }]}
        title="The Helios Group"
        lead="Founded in 2006, the Helios Group has five software companies on three continents. They share one engineering center in Vadodara, India, and one way of working: a local lead for every client and a team the client chooses."
        image="earth-night"
        imageAlt="City lights across the Earth seen from orbit"
      />
      <section className="section section--tight" aria-labelledby="brands-title">
        <div className="container">
          <SectionHead
            id="brands-title"
            title="Meet the wider ecosystem."
            aside={
              <p>
                Marici serves the United States and Canada from Seattle. The group also runs RaDelta, an accelerator and investment
                arm, and SOL BI, a generative AI product for business intelligence.
              </p>
            }
          />
          <HoverList
            items={groupBrands.map((brand) => ({
              title: brand.name,
              text: brand.description,
              href: brand.url,
              external: true,
            }))}
          />
          <p className="group-note">Each brand’s website opens on its own domain.</p>
        </div>
      </section>
      <CtaBand title="Not sure where to begin?" text="Tell us what you need. We’ll help find the right conversation across the group." />
    </>
  );
}
