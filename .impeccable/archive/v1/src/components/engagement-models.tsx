"use client";
import { useId, useState } from "react";
import { models } from "@/content/site";
import { Arrow } from "@helios/ui";
import Link from "next/link";
export function EngagementModels() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  return (
    <div className="model-selector">
      <div role="tablist" aria-label="Engagement models" className="model-tabs">
        {models.map((model, index) => (
          <button
            key={model.name}
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={selected === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(e) => {
              let next = selected;
              if (e.key === "ArrowRight" || e.key === "ArrowDown")
                next = (selected + 1) % models.length;
              else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
                next = (selected + models.length - 1) % models.length;
              else if (e.key === "Home") next = 0;
              else if (e.key === "End") next = models.length - 1;
              else return;
              e.preventDefault();
              setSelected(next);
              document.getElementById(`${id}-tab-${next}`)?.focus();
            }}
          >
            {model.name}
            <Arrow />
          </button>
        ))}
      </div>
      {models.map((model, index) => (
        <div
          className="model-panel"
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          key={model.name}
          hidden={selected !== index}
          tabIndex={0}
        >
          <div className={`model-diagram diagram-${index}`} aria-hidden="true">
            <span>Your team</span>
            <i />
            <span>Marici</span>
          </div>
          <h3>{model.name}</h3>
          <p>{model.description}</p>
          <p className="model-fit">{model.fit}</p>
          <Link
            className="text-link"
            href={`/connect-with-us?intent=expert&model=${encodeURIComponent(model.name)}`}
          >
            Discuss this model
            <Arrow />
          </Link>
        </div>
      ))}
    </div>
  );
}
