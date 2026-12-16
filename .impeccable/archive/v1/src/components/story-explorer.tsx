"use client";
import { useMemo, useState } from "react";
import type { Story } from "@helios/content-sdk";
import { Icon } from "@helios/ui";
import { StoryCard } from "./blocks";
export function StoryExplorer({ stories }: { stories: Story[] }) {
  const [industry, setIndustry] = useState("All stories");
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      stories.filter(
        (story) =>
          (industry === "All stories" || story.industry === industry) &&
          `${story.title} ${story.description} ${story.technologies.join(" ")}`
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
      ),
    [stories, industry, query],
  );
  return (
    <>
      <div className="story-filters">
        <div className="search-field">
          <Icon name="search" size={20} />
          <input
            aria-label="Search customer stories"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by challenge or technology"
          />
        </div>
        <label className="filter-select">
          Industry
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
          >
            {["All stories", ...new Set(stories.map((s) => s.industry))].map(
              (item) => (
                <option key={item}>{item}</option>
              ),
            )}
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
          <p>Try another technology or explore all our work.</p>
          <button
            className="button"
            onClick={() => {
              setIndustry("All stories");
              setQuery("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
