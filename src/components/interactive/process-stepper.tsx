"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { processSteps } from "@/content/site";
import { LineArt } from "@/components/sections/line-art";
import { scrollToTarget } from "@/components/layout/site-behaviour";

/**
 * Five steps on charcoal. On wide screens the section pins and scrolling advances the steps;
 * the steps are also tabs, so click and arrow keys work everywhere. A ruler track fills in
 * coral and a liquid pill slides to the active step; each step's line drawing draws itself.
 * While a click or arrow key scrolls the page to its step, scroll updates are ignored so the
 * passing steps do not flicker or override the choice.
 */
export function ProcessStepper({ title, aside }: { title: ReactNode; aside?: ReactNode }) {
  const id = useId();
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [scrollMode, setScrollMode] = useState(false);
  const lock = useRef<{ index: number; until: number } | null>(null);
  const count = processSteps.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 961px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setScrollMode(wide.matches && !reduce.matches);
    update();
    wide.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (!scrollMode) return;
    const next = Math.min(count - 1, Math.max(0, Math.floor(value * count * 0.999)));
    if (lock.current) {
      if (next !== lock.current.index && Date.now() < lock.current.until) return;
      lock.current = null;
    }
    setActive((current) => (current === next ? current : next));
  });

  function select(index: number, focus = false) {
    setActive(index);
    if (focus) document.getElementById(`${id}-tab-${index}`)?.focus();
    const section = ref.current;
    if (scrollMode && section) {
      lock.current = { index, until: Date.now() + 1600 };
      const top = section.getBoundingClientRect().top + window.scrollY;
      const travel = section.offsetHeight - window.innerHeight;
      scrollToTarget(top + ((index + 0.5) / count) * travel);
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let next = active;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = Math.min(count - 1, active + 1);
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = Math.max(0, active - 1);
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;
    event.preventDefault();
    select(next, true);
  }

  const step = processSteps[active];

  return (
    <section
      ref={ref}
      className="process"
      data-scroll={scrollMode}
      style={{ ["--steps" as string]: count }}
      aria-labelledby={`${id}-title`}
    >
      <div className="process__sticky">
        <div className="container">
          <div className="section-head">
            <h2 id={`${id}-title`}>{title}</h2>
            {aside && <div className="section-head__aside">{aside}</div>}
          </div>
          <div className="process__track">
            <div className="process__tabs" role="tablist" aria-label="How an engagement runs">
              {processSteps.map((item, index) => (
                <button
                  key={item.title}
                  id={`${id}-tab-${index}`}
                  type="button"
                  role="tab"
                  className="process__tab"
                  aria-selected={active === index}
                  aria-controls={`${id}-panel`}
                  tabIndex={active === index ? 0 : -1}
                  onClick={() => select(index)}
                  onKeyDown={onKeyDown}
                >
                  {active === index && (
                    <motion.span
                      layoutId={`${id}-pill`}
                      className="process__pill"
                      transition={{ type: "spring", stiffness: 300, damping: 32 }}
                    />
                  )}
                  <span className="process__tab-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  {item.title}
                </button>
              ))}
            </div>
            <div className="process__ruler" aria-hidden="true" />
            <div
              className="process__fill"
              aria-hidden="true"
              style={{ ["--progress" as string]: (active + 1) / count }}
            />
          </div>
          <div
            className="process__panel"
            role="tabpanel"
            id={`${id}-panel`}
            aria-labelledby={`${id}-tab-${active}`}
          >
            <div className="process__copy process__swap" key={step.title}>
              <h3>{step.heading}</h3>
              <p>{step.text}</p>
              <span className="chip chip--dark">{step.detail}</span>
            </div>
            <div className="process__art" key={`art-${step.title}`}>
              <LineArt kind={step.drawing} mode="once" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
