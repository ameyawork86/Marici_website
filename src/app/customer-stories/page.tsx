import { PageHero } from "@/components/sections/page-hero";
import { StoryExplorer } from "@/components/interactive/story-explorer";
import { CtaBand } from "@/components/interactive/cta-band";
import { content } from "@/content/stories";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Customer stories",
  "Explore Marici engineering projects across remote delivery, manufacturing, commerce, connected systems and mobility.",
  "/customer-stories",
);

export default async function CustomerStories() {
  const stories = await content.getStories();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Customer stories" }]}
        title="The work behind the words."
        lead="Different challenges. Different industries. A closer look at how we think, collaborate and build."
      />
      <section className="section section--tight" aria-label="All customer stories">
        <div className="container">
          <StoryExplorer stories={stories} />
        </div>
      </section>
      <CtaBand title="What challenge are you working on?" />
    </>
  );
}
