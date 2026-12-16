"use client";

import { useState } from "react";
import { isLocal, stockUrl, type ImageSource } from "@/content/images";
import { cn } from "@/lib/utils";

/**
 * A photo that fades in when decoded and falls back to a coral wash if the
 * source fails, so a broken link never shows a broken-image icon.
 * Stock images get a responsive srcset from the Unsplash CDN.
 */
export function Photo({
  src,
  alt,
  width = 1200,
  height,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  className,
}: {
  src: ImageSource;
  alt: string;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const [state, setState] = useState<"loading" | "loaded" | "error">("loading");
  const local = isLocal(src);
  const url = local ? src : stockUrl(src, width, height);
  const srcSet = local
    ? undefined
    : [Math.round(width / 2), width, Math.min(width * 2, 2400)]
        .map((w) => `${stockUrl(src, w, height ? Math.round((height * w) / width) : undefined)} ${w}w`)
        .join(", ");

  return (
    <span className={cn("photo", `photo--${state}`, className)}>
      {state !== "error" && (
        // Plain img: stock photos are already resized by the Unsplash CDN.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          width={width}
          height={height ?? Math.round(width * 0.66)}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          onLoad={() => setState("loaded")}
          onError={() => setState("error")}
          ref={(el) => {
            // A cached image can finish before hydration attaches onLoad.
            if (el && el.complete && el.naturalWidth > 0 && state === "loading") setState("loaded");
          }}
        />
      )}
    </span>
  );
}
