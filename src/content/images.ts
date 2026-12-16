/**
 * Stand-in photography from Unsplash (hot-linked under the Unsplash licence) until
 * approved Marici team and project photos exist. Every id was checked to resolve
 * (HTTP 200) on 2026-12-16 and to show the subject its key names. No photo shows a
 * person presented as a named Marici employee or client. The Photo component falls
 * back to a coral wash if a link ever breaks.
 *
 * Original Marici project photos live in /public/images and are referenced directly.
 */
export const stockImages = {
  "team-laptops": "1522071820081-009f0129c71c",
  "devs-monitors": "1551434678-e076c223a692",
  "team-pairing": "1531482615713-2afd69097998",
  "team-talk": "1556761175-5973dc0f32e7",
  "sticky-notes": "1512758017271-d7b84c2113f1",
  workshop: "1552664730-d307ca884978",
  "server-rack": "1558494949-ef010cbdcc31",
  "code-dark": "1555066931-4365d14bab8c",
  "office-glass": "1497366811353-6870744d04b2",
  "dashboard-laptop": "1460925895917-afdab827c52f",
  "code-screen": "1461749280684-dccba630e2f6",
  "code-plant": "1587620962725-abab7fe55159",
  "mobile-ui": "1551650975-87deedd944c3",
  colleagues: "1527689368864-3a821dbccc34",
  discussion: "1517245386807-bb43f82c33c4",
  "focused-work": "1553877522-43269d4ea984",
  "glass-towers": "1486406146926-c627a92ad1ab",
  "office-floor": "1504384308090-c894fdcc538d",
  "laptop-typing": "1556155092-490a1ba16284",
  "desk-overhead": "1519389950473-47ba0277781c",
  "code-desk": "1517694712202-14dd9538aa97",
  "meeting-room": "1542744173-8e7e53415bb0",
  "team-table": "1521737604893-d14cc237f11d",
  "wall-clocks": "1661626753732-f9f5dfd1fc16",
  "earth-night": "1451187580459-43490279c0fa",
  "loft-office": "1559136555-9303baea8ebd",
  "video-call": "1766074903112-79661da9ab45",
  "phone-door": "1558002038-1055907df827",
  "truck-lot": "1492168732976-2676c584c675",
} as const;

export type StockImage = keyof typeof stockImages;

/** Unsplash CDN URL for a stock image at a given width (and optional crop height). */
export function stockUrl(key: StockImage, width: number, height?: number) {
  const params = new URLSearchParams({
    auto: "format",
    fit: "crop",
    w: String(width),
    q: "72",
  });
  if (height) params.set("h", String(height));
  return `https://images.unsplash.com/photo-${stockImages[key]}?${params}`;
}

/** An image is either a stock key or a local path under /public. */
export type ImageSource = StockImage | `/${string}`;

export function isLocal(src: ImageSource): src is `/${string}` {
  return src.startsWith("/");
}
