import { PageHero } from "@/components/sections/page-hero";
import { SectionHead } from "@/components/ui/section-head";
import { HoverList } from "@/components/interactive/hover-list";
import { CtaBand } from "@/components/interactive/cta-band";
import { groupBrands } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "The Helios Group",
  "Get to know the connected engineering businesses and distinct perspectives in the Helios ecosystem.",
  "/the-helios-group",
);

export default function Group() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "The Helios Group" }]}
        title="Distinct perspectives. Connected expertise."
        lead="A group of engineering businesses with different audiences and a shared interest in helping good ideas become useful software."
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
                Marici brings a remote-first perspective. Our sister brands connect that approach to regional experience, broader
                engineering practices and specialist products.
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
