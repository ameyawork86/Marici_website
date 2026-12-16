"use client";

import { useMemo, useState } from "react";
import { Icon } from "@helios/ui";
import type { Insight } from "@/content/insights";
import { InsightCard } from "@/components/cards/insight-card";
import { Button } from "@/components/ui/button";

const ALL = "All insights";
const topics = [ALL, "Remote engineering", "Cloud & DevOps", "Product strategy"];

/** Topic pills and search over the insight library. */
export function InsightExplorer({ articles }: { articles: Insight[] }) {
  const [topic, setTopic] = useState(ALL);
  const [query, setQuery] = useState("");
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter(
      (article) => (topic === ALL || article.topic === topic) && `${article.title} ${article.excerpt}`.toLowerCase().includes(q),
    );
  }, [articles, topic, query]);

  return (
    <>
      <div className="insight-toolbar">
        <div className="pill-group" role="group" aria-label="Filter insights by topic">
          {topics.map((item) => (
            <button
              key={item}
              type="button"
              className="pill-toggle"
              aria-pressed={topic === item}
              onClick={() => setTopic(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="search-field">
          <Icon name="search" size={18} />
          <input
            type="search"
            aria-label="Search insights"
            placeholder="Find a perspective"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>
      <p className="result-count" role="status">
        {shown.length} {shown.length === 1 ? "article" : "articles"}
      </p>
      {shown.length ? (
        <div className="card-grid">
          {shown.map((article) => (
            <InsightCard article={article} key={article.slug} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No articles match this search.</h2>
          <p>Try another subject or see every article.</p>
          <Button
            variant="dark"
            icon="none"
            onClick={() => {
              setTopic(ALL);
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
