"use client";

import { useMemo, useState } from "react";
import type { Story } from "@helios/content-sdk";
import { Icon } from "@helios/ui";
import { StoryCard } from "@/components/cards/story-card";
import { Button } from "@/components/ui/button";

const ALL = "All stories";

/** Search and industry filter over customer stories, with a live result count. */
export function StoryExplorer({ stories }: { stories: Story[] }) {
  const [industry, setIndustry] = useState(ALL);
  const [query, setQuery] = useState("");
  const industries = useMemo(() => [ALL, ...new Set(stories.map((story) => story.industry))], [stories]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stories.filter(
      (story) =>
        (industry === ALL || story.industry === industry) &&
        `${story.title} ${story.description} ${story.industry} ${story.technologies.join(" ")}`.toLowerCase().includes(q),
    );
  }, [stories, industry, query]);

  return (
    <>
      <div className="filter-bar">
        <div className="search-field">
          <Icon name="search" size={20} />
          <input
            type="search"
            aria-label="Search customer stories"
            placeholder="Search by challenge or technology"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <label className="select-field">
          Industry
          <select value={industry} onChange={(event) => setIndustry(event.target.value)}>
            {industries.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="result-count" role="status">
        {filtered.length} {filtered.length === 1 ? "story" : "stories"}
        {query.trim() && ` for “${query.trim()}”`}
      </p>
      {filtered.length ? (
        <div className="story-grid">
          {filtered.map((story) => (
            <StoryCard key={story.slug} story={story} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No stories match those filters.</h2>
          <p>Try another technology or industry, or see every story.</p>
          <Button
            variant="dark"
            icon="none"
            onClick={() => {
              setIndustry(ALL);
              setQuery("");
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
    </>
  );
}
