import Link from "next/link";
import type { Story } from "@helios/content-sdk";
import { Arrow } from "@helios/ui";
import { Photo } from "@/components/ui/photo";
import { storyCovers } from "@/content/site";

/** Customer story card: large image, industry badge, headline link covering the card. */
export function StoryCard({ story, headingLevel = 3 }: { story: Story; headingLevel?: 2 | 3 }) {
  const cover = storyCovers[story.slug] ?? { src: "team-laptops" as const, alt: "" };
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="story-card">
      <div className="story-card__media">
        <Photo src={cover.src} alt={cover.alt} width={1200} height={900} sizes="(max-width: 860px) 100vw, 50vw" />
        <span className="chip story-card__badge">{story.industry}</span>
        <span className="story-card__go" aria-hidden="true">
          <Arrow diagonal />
        </span>
      </div>
      <div className="story-card__body">
        <Heading className="story-card__title">
          <Link href={`/customer-stories/${story.slug}`}>{story.title}</Link>
        </Heading>
        <p>{story.description}</p>
        <ul className="chips" aria-label="Technologies">
          {story.technologies.slice(0, 4).map((tech) => (
            <li className="chip chip--line" key={tech}>
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
