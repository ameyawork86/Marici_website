import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Arrow } from "@helios/ui";
import { cn } from "@/lib/utils";

type Variant = "primary" | "dark" | "outline" | "light" | "outline-light";

type Common = {
  children: string;
  variant?: Variant;
  icon?: "arrow" | "diagonal" | "none";
  size?: "md" | "sm";
  className?: string;
  /** Primary actions get the magnetic pull; turn it off inside dense UI. */
  magnetic?: boolean;
};

/** The label rolls up to reveal a duplicate on hover (cuberto-style text roll). */
function Label({ text, icon }: { text: string; icon: Common["icon"] }) {
  return (
    <>
      <span className="button__label">
        <span className="button__roll">
          <span>{text}</span>
          <span className="button__clone" aria-hidden="true">
            {text}
          </span>
        </span>
      </span>
      {icon !== "none" && (
        <span className="button__icon" aria-hidden="true">
          <Arrow diagonal={icon === "diagonal"} />
        </span>
      )}
    </>
  );
}

function classes({ variant = "primary", size = "md", className }: Common) {
  return cn("button", `button--${variant}`, size === "sm" && "button--sm", className);
}

export function ButtonLink({
  href,
  external,
  ...props
}: Common & { href: string; external?: boolean }) {
  const { children, icon = "arrow", magnetic = props.variant === undefined || props.variant === "primary" } = props;
  const content = <Label text={children} icon={icon} />;
  const shared = {
    className: classes(props),
    "data-magnetic": magnetic ? "" : undefined,
  };
  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} {...shared}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} {...shared}>
      {content}
    </Link>
  );
}

export function Button({
  children,
  variant,
  icon = "arrow",
  size,
  className,
  magnetic = false,
  ...rest
}: Common & Omit<ComponentProps<"button">, "children" | "className">) {
  return (
    <button
      {...rest}
      className={classes({ children, variant, size, className })}
      data-magnetic={magnetic ? "" : undefined}
    >
      <Label text={children} icon={icon} />
    </button>
  );
}

/** Underlined text link with a trailing arrow that nudges on hover. */
export function TextLink({
  href,
  children,
  diagonal = true,
  className,
}: {
  href: string;
  children: ReactNode;
  diagonal?: boolean;
  className?: string;
}) {
  const inner = (
    <>
      <span>{children}</span>
      <Arrow diagonal={diagonal} />
    </>
  );
  if (href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cn("text-link", className)}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cn("text-link", className)}>
      {inner}
    </Link>
  );
}
