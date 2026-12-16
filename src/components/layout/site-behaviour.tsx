"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { cancelFrame, frame } from "motion/react";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Site-wide behaviour mounted once in the layout:
 * - Lenis smooth scrolling (off for reduced motion and touch-first devices)
 * - same-page anchor links scroll once, with the header offset applied
 * - magnetic pull on any element marked data-magnetic (fine pointers only)
 */
export function SiteBehaviour() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      prevent: (node) => node.closest?.("[data-lenis-prevent]") != null,
    });
    window.__lenis = lenis;
    // Lenis runs in Motion's update step so scroll-linked styles read a settled position.
    const loop = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.update(loop, true);

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const anchor = (event.target as HTMLElement).closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!anchor) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      scrollToTarget(target);
      history.replaceState(history.state, "", url.hash);
      target.setAttribute("tabindex", target.getAttribute("tabindex") ?? "-1");
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);

    // Magnetic pull: the element drifts up to 30% of the pointer offset, then springs back via CSS.
    let current: HTMLElement | null = null;
    const onMove = (event: PointerEvent) => {
      const el = (event.target as HTMLElement).closest?.<HTMLElement>("[data-magnetic]") ?? null;
      if (current && current !== el) release(current);
      current = el;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);
      el.style.setProperty("--mx", `${(x * 0.3).toFixed(1)}px`);
      el.style.setProperty("--my", `${(y * 0.4).toFixed(1)}px`);
    };
    const release = (el: HTMLElement) => {
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
    };
    const onLeave = () => {
      if (current) release(current);
      current = null;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelFrame(loop);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // A new route starts at the top (Lenis otherwise keeps its own position).
  useEffect(() => {
    if (window.location.hash) return;
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}

/** Scroll to a pixel position or element, using Lenis when it runs. The header offset is applied once. */
export function scrollToTarget(target: number | HTMLElement, offset = -104) {
  const top =
    typeof target === "number" ? target : Math.max(0, target.getBoundingClientRect().top + window.scrollY + offset);
  if (window.__lenis) window.__lenis.scrollTo(top);
  else
    window.scrollTo({
      top,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
}

/** Stop or restart Lenis (used while overlays are open). */
export function setScrollLocked(locked: boolean) {
  if (window.__lenis) {
    if (locked) window.__lenis.stop();
    else window.__lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
