import { safeJsonLd } from "@helios/seo";

/** FAQPage structured data for a visible FAQ list, so search and answer engines can read each answer. */
export function FaqSchema({ items }: { items: ReadonlyArray<{ question: string; answer: string }> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: safeJsonLd({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }),
      }}
    />
  );
}
