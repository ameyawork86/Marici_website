import { ButtonLink, TextLink } from "@/components/ui/button";
import { SectionHead } from "@/components/ui/section-head";
import { PageHero } from "@/components/sections/page-hero";
import { LineArt, type Drawing } from "@/components/sections/line-art";
import { HoverList } from "@/components/interactive/hover-list";
import { CtaBand } from "@/components/interactive/cta-band";
import { groupBrands } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About Marici, a Seattle software company",
  "Marici is a Seattle software company that runs dedicated engineering teams for US businesses. Part of the Helios Group, building software since 2006.",
  "/about-marici",
);

const principles: { title: string; text: string; drawing: Drawing }[] = [
  { title: "People who ask why", text: "The requirement matters. So does the reason behind it.", drawing: "why" },
  { title: "Communication with context", text: "Clear updates, written decisions and space for questions.", drawing: "context" },
  { title: "A product mindset", text: "Engineering decisions connected to what the business needs.", drawing: "product" },
  { title: "Shared ownership", text: "Agreed responsibilities, useful reviews and visible progress.", drawing: "ownership" },
];

export default function About() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About Marici" }]}
        title="About Marici"
        lead="Marici Technology Solutions is a software company in Seattle, Washington. We help US and Canadian companies grow with dedicated remote engineering teams, and we share the Helios Group's engineering center in India and its 200+ engineers and specialists."
        image="team-table"
        imageAlt="Colleagues working together around a shared table"
      >
        <ButtonLink href="/connect-with-us">Meet your next team</ButtonLink>
      </PageHero>

      <section className="section section--tight">
        <div className="container statement">
          <h2>The office isn’t the only place good work happens.</h2>
          <div className="statement__body">
            <p className="lead">Distance changes how we work. It doesn’t change how much we care about the result.</p>
            <p>
              Marici helps businesses build and work with remote engineering teams. Some engagements bring us into the same room.
              Others connect people across locations and time zones. In every case, the work starts with understanding each
              other.
            </p>
            <p>
              Our story spans applications for manufacturing, commerce, connected systems and cruise experiences. The common
              thread is a practical approach to people, process and technology.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--mist hangul" aria-labelledby="dna-title">
        <div className="container hangul__grid">
          <div className="hangul__glyphs" aria-hidden="true">
            <span lang="ko">한글</span>
            <small>Hangul</small>
          </div>
          <div className="hangul__copy">
            <h2 id="dna-title">Simplicity is part of our DNA.</h2>
            <p className="lead">
              Our brand story draws inspiration from Hangul: a writing system designed to make communication more accessible.
            </p>
            <p>
              That idea carries into our work. Clear intentions in code. Shared context in communication. Processes people can
              understand and use. We ask questions, write things down and make responsibilities visible.
            </p>
            <p className="small muted">Simple to understand. Easier to build on. That’s the idea behind our code, and the relationships we build.</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="expect-title">
        <div className="container">
          <SectionHead id="expect-title" title="What you can expect from us." />
          <div className="principles">
            {principles.map((item) => (
              <div className="principle" key={item.title}>
                <LineArt kind={item.drawing} mode="static" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--mist" aria-labelledby="group-title">
        <div className="container">
          <SectionHead
            id="group-title"
            title="Our perspective. A wider ecosystem."
            aside={
              <>
                <p>Marici is part of the Helios group of engineering businesses.</p>
                <TextLink href="/the-helios-group">Meet the Helios ecosystem</TextLink>
              </>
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
        </div>
      </section>

      <CtaBand title="The next good idea could be yours." />
    </>
  );
}
