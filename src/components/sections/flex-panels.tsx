import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "@helios/ui";
import { Photo } from "@/components/ui/photo";
import type { ImageSource } from "@/content/images";

export type FlexPanelItem = {
  title: string;
  text: string;
  image: ImageSource;
  imageAlt?: string;
  more?: ReactNode;
  href?: string;
  linkLabel?: string;
  id?: string;
};

/** A row of photo panels; the hovered or focused one widens and reveals its detail. */
export function FlexPanels({ items, headingLevel = 3 }: { items: FlexPanelItem[]; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="flex-panels">
      {items.map((item) => (
        <article className="flex-panel" key={item.title} id={item.id}>
          <Photo src={item.image} alt={item.imageAlt ?? ""} width={900} height={1000} sizes="(max-width: 960px) 100vw, 40vw" />
          <div className="flex-panel__body">
            <Heading>{item.title}</Heading>
            <p>{item.text}</p>
            {(item.more || item.href) && (
              <div className="flex-panel__more">
                <div className="on-dark">
                  {item.more}
                  {item.href && (
                    <Link className="text-link" href={item.href} style={{ marginTop: 16 }}>
                      {item.linkLabel ?? "Learn more"}
                      <Arrow diagonal />
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
