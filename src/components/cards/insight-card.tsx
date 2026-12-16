import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { insightCovers } from "@/content/site";
import { type Insight, readingTime } from "@/content/insights";

/** Article tile: cover, topic, title link covering the card, excerpt and reading time. */
export function InsightCard({ article }: { article: Insight }) {
  const cover = insightCovers[article.slug];
  return (
    <article className="insight-card">
      <div className="insight-card__media">
        <Photo src={cover?.src ?? "code-desk"} alt="" width={800} height={500} sizes="(max-width: 640px) 100vw, 33vw" />
      </div>
      <div className="insight-card__body">
        <span className="chip chip--brand insight-card__topic">{article.topic}</span>
        <h3>
          <Link href={`/insights/${article.slug}`}>{article.title}</Link>
        </h3>
        <p>{article.excerpt}</p>
        <p className="meta">
          <span>{readingTime(article)} min read</span>
        </p>
      </div>
    </article>
  );
}
