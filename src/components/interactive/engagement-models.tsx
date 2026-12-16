"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { Arrow } from "@helios/ui";
import { models } from "@/content/site";
import { TextLink } from "@/components/ui/button";
import { TimeDial } from "@/components/sections/time-dial";

/** Engagement model tabs; the compact dial redraws the working pattern for the chosen model. */
export function EngagementModels() {
  const [selected, setSelected] = useState(0);
  const id = useId();

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let next = selected;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (selected + 1) % models.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (selected + models.length - 1) % models.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = models.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <div className="models">
      <div className="models__tabs" role="tablist" aria-label="Engagement models" aria-orientation="vertical">
        {models.map((model, index) => (
          <button
            key={model.name}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            className="model-tab"
            aria-selected={selected === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={onKeyDown}
          >
            <strong>{model.name}</strong>
            <span aria-hidden="true">{model.fit}</span>
            <Arrow />
          </button>
        ))}
      </div>
      {models.map((model, index) => (
        <div
          key={model.name}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          className="model-panel"
          hidden={selected !== index}
          tabIndex={0}
        >
          <div className="model-panel__copy">
            <h3>{model.name}</h3>
            <p>{model.description}</p>
            <p className="model-panel__fit">{model.note}</p>
            <TextLink href={`/connect-with-us?intent=expert&model=${encodeURIComponent(model.name)}`}>
              Discuss this model
            </TextLink>
          </div>
          {selected === index && <TimeDial model={index} compact showModels={false} />}
        </div>
      ))}
    </div>
  );
}
