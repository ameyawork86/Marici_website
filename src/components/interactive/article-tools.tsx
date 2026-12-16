"use client";

import { useEffect, useState } from "react";
import { Arrow } from "@helios/ui";

/** Reading progress bar plus a table of contents that marks the section in view. */
export function ArticleTools({ sections }: { sections: { id: string; title: string }[] }) {
  const [current, setCurrent] = useState(sections[0]?.id);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const bar = document.querySelector<HTMLElement>(".reading-progress");
    const body = document.querySelector<HTMLElement>(".reading-body");
    const onScroll = () => {
      if (!bar || !body) return;
      const rect = body.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const read = Math.min(1, Math.max(0, -rect.top / Math.max(1, total)));
      bar.style.setProperty("--read", read.toFixed(4));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setCurrent(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [sections]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("Link copied.");
    } catch {
      setStatus("Copy this page’s address from your browser to share it.");
    }
  }

  return (
    <>
      <nav aria-labelledby="toc-title">
        <h2 id="toc-title">On this page</h2>
        <ol className="toc">
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} aria-current={current === section.id ? "true" : undefined}>
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="share-row">
        <button type="button" className="text-link" onClick={copy}>
          Copy link
          <Arrow diagonal />
        </button>
        <span role="status">{status}</span>
      </div>
    </>
  );
}
