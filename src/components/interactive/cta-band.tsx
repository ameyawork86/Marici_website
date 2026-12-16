"use client";

import { useState } from "react";
import { conversationStarters } from "@/content/site";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { MotionToggle } from "./motion-toggle";

/** Closing call to action: a coral band with a vertical loop of things people bring to us. */
export function CtaBand({
  title = "Let’s make remote a little less remote.",
  text = "Bring the idea, the backlog or the problem that keeps slipping. We’ll help find the next step.",
  action = { label: "Start a conversation", href: "/connect-with-us" },
}: {
  title?: string;
  text?: string;
  action?: { label: string; href: string };
}) {
  const [paused, setPaused] = useState(false);
  return (
    <section className="cta-band" aria-labelledby="cta-band-title">
      <div className="container">
        <div className="cta-band__card">
          <div className="cta-band__copy">
            <h2 id="cta-band-title">{title}</h2>
            <p>{text}</p>
            <div className="button-row">
              <ButtonLink href={action.href} variant="dark">
                {action.label}
              </ButtonLink>
              <TextLink href="mailto:info@marici.io">info@marici.io</TextLink>
            </div>
          </div>
          <div className="cta-ticker" data-paused={paused}>
            <p className="visually-hidden">Things people bring to a first conversation:</p>
            <div className="cta-ticker__track">
              <ul>
                {conversationStarters.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul aria-hidden="true">
                {conversationStarters.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <MotionToggle paused={paused} onToggle={() => setPaused(!paused)} label="the conversation starters" />
        </div>
      </div>
    </section>
  );
}
