import { PageHero, CallToAction } from "@/components/blocks";
import { StoryExplorer } from "@/components/story-explorer";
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
        crumb="Customer stories"
        title="The work behind the words."
        description="Different challenges. Different industries. A closer look at how we think, collaborate and build."
      />
      <section className="section stories-section">
        <div className="container">
          <StoryExplorer stories={stories} />
        </div>
      </section>
      <CallToAction title="What challenge are you working on?" />
    </>
  );
}
