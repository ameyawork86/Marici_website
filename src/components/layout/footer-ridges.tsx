"use client";

import { useEffect, useRef } from "react";

const LAYERS = [
  { color: "rgba(255, 84, 51, 0.16)", base: 0.18, amp: 0.13, freq: 1.6, speed: 0.12, phase: 0.4 },
  { color: "rgba(255, 84, 51, 0.3)", base: 0.36, amp: 0.11, freq: 2.3, speed: 0.17, phase: 2.1 },
  { color: "rgba(255, 84, 51, 0.55)", base: 0.55, amp: 0.09, freq: 1.9, speed: 0.22, phase: 4.2 },
  { color: "#ff5433", base: 0.74, amp: 0.07, freq: 2.8, speed: 0.28, phase: 1.3 },
];

/**
 * Ridges that rise in coral tints as the footer scrolls into view (meadow-rise idea).
 * Decorative only: the canvas is aria-hidden, static for reduced motion, and only animates
 * while on screen.
 */
export function FooterRidges() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let visible = false;
    let raf = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const progress = () => {
      if (reduce) return 1;
      const rect = canvas.getBoundingClientRect();
      // 0 when the band's top meets the bottom of the viewport, 1 when it is fully in view.
      const p = (window.innerHeight - rect.top) / rect.height;
      return Math.min(1, Math.max(0, p));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const p = progress();
      const eased = 1 - Math.pow(1 - p, 3);
      LAYERS.forEach((layer, index) => {
        const lift = (1 - eased) * height * (0.9 - index * 0.12);
        const base = height * layer.base + lift;
        ctx.beginPath();
        ctx.moveTo(0, height);
        const steps = Math.max(24, Math.round(width / 24));
        for (let s = 0; s <= steps; s++) {
          const x = (s / steps) * width;
          const u = s / steps;
          const t = reduce ? 0 : time / 1000;
          const y =
            base +
            Math.sin(u * Math.PI * layer.freq + layer.phase + t * layer.speed) * height * layer.amp +
            Math.sin(u * Math.PI * layer.freq * 2.7 + layer.phase * 1.7 - t * layer.speed * 0.6) * height * layer.amp * 0.35;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = layer.color;
        ctx.fill();
      });
    };

    const loop = (time: number) => {
      draw(time);
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    };

    resize();
    draw(0);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    observer.observe(canvas);
    const onResize = () => {
      resize();
      draw(performance.now());
    };
    window.addEventListener("resize", onResize);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="footer-ridges" aria-hidden="true" />;
}
