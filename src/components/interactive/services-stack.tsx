"use client";

import { createRef, useEffect, useMemo, useState, type RefObject } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { services, type Service } from "@/content/site";
import { Photo } from "@/components/ui/photo";
import { TextLink } from "@/components/ui/button";
import { LineArt } from "@/components/sections/line-art";

const linkLabels: Record<string, string> = {
  "remote-development": "Explore remote development",
  "ai-development": "Explore AI development",
  "growth-engine": "Explore Growth Engine",
  "devops-assessment": "Take the DevOps assessment",
  "microsoft-practice": "Explore the Microsoft practice",
  "python-development-services": "Explore Python & Django",
};

/**
 * Transition: as the next panel slides over, the current one tips back (bottom edge recedes),
 * shrinks and dims under an ink veil, as if filed into a deck. The arriving panel's photo
 * opens from a narrower frame and zooms out from a close-up, and its line card rises.
 * Everything is tied to scroll position; text never fades. Off for reduced motion; the
 * tip-back is desktop only because panels do not stack below 861px.
 */
function Panel({
  service,
  own,
  next,
  stacked,
}: {
  service: Service;
  own: RefObject<HTMLElement | null>;
  next: RefObject<HTMLElement | null> | null;
  stacked: boolean;
}) {
  const reduce = useReducedMotion();
  const { scrollYProgress: enter } = useScroll({ target: own, offset: ["start end", "start start"] });
  const { scrollYProgress: covered } = useScroll({ target: next ?? own, offset: ["start end", "start start"] });

  const cover = next && stacked && !reduce;
  const scale = useTransform(covered, [0, 1], [1, 0.92]);
  const rotateX = useTransform(covered, [0, 1], [0, -7]);
  const veil = useTransform(covered, [0.15, 1], [0, 0.32]);

  const reveal = !reduce;
  const clipPath = useTransform(enter, [0.1, 0.85], ["inset(12% 10% 12% 10% round 24px)", "inset(0% 0% 0% 0% round 16px)"]);
  const zoom = useTransform(enter, [0.1, 1], [1.22, 1]);
  const rise = useTransform(enter, [0.35, 0.95], [48, 0]);

  return (
    <motion.article
      ref={own}
      className="service-panel"
      style={cover ? { scale, rotateX } : undefined}
      aria-labelledby={`service-${service.slug}`}
    >
      <div className="service-panel__card">
        <div className="service-panel__copy">
          <h3 id={`service-${service.slug}`}>{service.title}</h3>
          <p className="service-panel__line">{service.line}</p>
          <p>{service.description}</p>
          <ul className="chips" aria-label={`${service.title} covers`}>
            {service.covers.map((item) => (
              <li className="chip" key={item}>
                {item}
              </li>
            ))}
          </ul>
          <TextLink href={`/${service.slug}`}>{linkLabels[service.slug] ?? `Explore ${service.title}`}</TextLink>
        </div>
        <motion.div className="service-panel__media" style={reveal ? { clipPath } : undefined}>
          <motion.div className="service-panel__zoom" style={reveal ? { scale: zoom } : undefined}>
            <Photo src={service.image} alt={service.imageAlt} width={1000} height={900} sizes="(max-width: 860px) 100vw, 45vw" />
          </motion.div>
          <motion.div className="line-card" style={reveal ? { y: rise } : undefined}>
            <LineArt kind={service.drawing} />
          </motion.div>
        </motion.div>
        {cover && <motion.div className="service-panel__veil" aria-hidden="true" style={{ opacity: veil }} />}
      </div>
    </motion.article>
  );
}

/** Sticky stack of service panels; each one is filed back into the deck as the next arrives. */
export function ServicesStack() {
  const refs = useMemo(() => services.map(() => createRef<HTMLElement>()), []);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 861px)");
    const update = () => setStacked(wide.matches);
    update();
    wide.addEventListener("change", update);
    return () => wide.removeEventListener("change", update);
  }, []);

  return (
    <div className="services-stack">
      {services.map((service, index) => (
        <Panel
          key={service.slug}
          service={service}
          own={refs[index]}
          next={refs[index + 1] ?? null}
          stacked={stacked}
        />
      ))}
    </div>
  );
}
