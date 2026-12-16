"use client";

import Link from "next/link";
import { useState } from "react";
import type { Story } from "@helios/content-sdk";
import { Arrow } from "@helios/ui";
import { Photo } from "@/components/ui/photo";
import { storyCovers } from "@/content/site";

/** Story titles on the left; hovering or focusing one wipes its image into the stage. */
export function StorySlideshow({ stories }: { stories: Story[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="slideshow">
      <ul className="slideshow__list">
        {stories.map((story, index) => (
          <li key={story.slug}>
            <Link
              href={`/customer-stories/${story.slug}`}
              className="slideshow__item"
              data-active={active === index}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <span className="slideshow__industry">{story.industry}</span>
              <span className="slideshow__title">{story.title}</span>
              <Arrow diagonal />
            </Link>
          </li>
        ))}
      </ul>
      <div className="slideshow__stage" aria-hidden="true">
        {stories.map((story, index) => {
          const cover = storyCovers[story.slug];
          return (
            <div className="slideshow__slide" data-active={active === index} key={story.slug}>
              {cover && <Photo src={cover.src} alt="" width={1000} height={1250} sizes="(max-width: 860px) 100vw, 45vw" />}
              <div className="slideshow__caption">
                {story.technologies.slice(0, 3).map((tech) => (
                  <span className="chip" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
