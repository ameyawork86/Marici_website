import Link from "next/link";
import { Arrow } from "@helios/ui";

export type HoverListItem = { title: string; text: string; href: string; external?: boolean };

/** Large rows that fill with coral on hover or keyboard focus. Each row is a normal link. */
export function HoverList({ items }: { items: HoverListItem[] }) {
  return (
    <ul className="hover-list">
      {items.map((item) => {
        const inner = (
          <>
            <span className="hover-list__title">{item.title}</span>
            <span className="hover-list__text">{item.text}</span>
            <span className="hover-list__go" aria-hidden="true">
              <Arrow diagonal />
            </span>
          </>
        );
        return (
          <li key={item.href}>
            {item.external ? (
              <a href={item.href} className="hover-list__row">
                {inner}
              </a>
            ) : (
              <Link href={item.href} className="hover-list__row">
                {inner}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
