import type { MetadataRoute } from "next";
import { stories } from "@/content/stories";
import { insights } from '@/content/insights';
import { siteUrl } from "@/lib/metadata";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "remote-development",
    "about-marici",
    "the-helios-group",
    "customer-stories",
    "connect-with-us",
    "growth-engine",
    "devops-assessment",
    "ai-development",
    "microsoft-practice",
    "python-development-services",
    "privacy-policy",
    "cookie-policy",
    "terms",
    'insights',
    ...insights.map(article => `insights/${article.slug}`),
    ...stories.map((story) => `customer-stories/${story.slug}`),
  ].map((path) => ({
    url: `${siteUrl}/${path}`,
    changeFrequency: "monthly" as const,
    priority: !path ? 1 : path.startsWith("customer-stories/") ? 0.7 : 0.8,
  }));
}
