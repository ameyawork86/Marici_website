"use client";

import { useState } from "react";
import { MotionToggle } from "./motion-toggle";

/** Horizontal loop of short phrases with a pause control. Duplicated list is aria-hidden. */
export function Marquee({ label, items }: { label: string; items: string[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="marquee" data-paused={paused}>
      <p className="marquee__label">{label}</p>
      <div className="marquee__viewport">
        <div className="marquee__track">
          <ul className="marquee__list">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <ul className="marquee__list" aria-hidden="true">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <MotionToggle paused={paused} onToggle={() => setPaused(!paused)} label="the industry list" />
    </div>
  );
}
