"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { models, yourDay, type Span } from "@/content/site";
import { cn } from "@/lib/utils";

const C = 280;
const R_RING = 262;
const R_DAY = 178;
const R_TEAM = 144;
const R_OVERLAP = 198;

type Segment = [number, number];

/** Split a span that wraps past midnight into segments inside [0, 24). */
function segments([start, end]: Span): Segment[] {
  return end > start ? [[start, end]] : [[start, 24], [0, end]];
}

function merge(list: Segment[]): Segment[] {
  const sorted = [...list].sort((a, b) => a[0] - b[0]);
  const out: Segment[] = [];
  for (const seg of sorted) {
    const last = out[out.length - 1];
    if (last && seg[0] <= last[1]) last[1] = Math.max(last[1], seg[1]);
    else out.push([...seg]);
  }
  return out;
}

function intersect(a: Segment[], b: Segment[]): Segment[] {
  const out: Segment[] = [];
  for (const [s1, e1] of a)
    for (const [s2, e2] of b) {
      const s = Math.max(s1, s2);
      const e = Math.min(e1, e2);
      if (e > s) out.push([s, e]);
    }
  return merge(out);
}

const total = (list: Segment[]) => list.reduce((sum, [s, e]) => sum + (e - s), 0);

export function formatHour(hour: number) {
  const h = ((hour % 24) + 24) % 24;
  const suffix = h < 12 ? "am" : "pm";
  const twelve = h % 12 === 0 ? 12 : h % 12;
  return `${twelve} ${suffix}`;
}

function point(radius: number, hour: number) {
  const angle = ((hour * 15 - 90) * Math.PI) / 180;
  // Rounded so server and browser trig agree during hydration.
  const round = (n: number) => Math.round(n * 100) / 100;
  return [round(C + radius * Math.cos(angle)), round(C + radius * Math.sin(angle))] as const;
}

/** One arc on a circle: pathLength 360 = 24 hours, rotated so midnight sits at the top. */
function Arc({ radius, span, className }: { radius: number; span?: Segment; className: string }) {
  const [start, end] = span ?? [0, 0];
  const length = (end - start) * 15;
  return (
    <circle
      className={cn("dial__arc", className)}
      cx={C}
      cy={C}
      r={radius}
      pathLength={360}
      style={{
        strokeDasharray: `${length} 360`,
        transform: `rotate(${start * 15 - 90}deg)`,
        opacity: length > 0 ? 1 : 0,
      }}
    />
  );
}

/**
 * The 24-hour dial: the visitor's working day (ink), when a Marici team works (blue) and the
 * overlap (coral), on the visitor's own clock. The patterns are illustrative and labelled so.
 */
export function TimeDial({
  model: controlled,
  compact = false,
  showModels = true,
}: {
  model?: number;
  compact?: boolean;
  showModels?: boolean;
}) {
  const id = useId();
  const [own, setOwn] = useState(0);
  const selected = controlled ?? own;
  const model = models[selected];
  const [now, setNow] = useState<{ hours: number; label: string; zone: string } | null>(null);

  useEffect(() => {
    const update = () => {
      const date = new Date();
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
      setNow({
        hours: date.getHours() + date.getMinutes() / 60,
        label: date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
        zone: zone.split("/").pop()?.replace(/_/g, " ") ?? "",
      });
    };
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const { team, overlap, overlapHours, coverage } = useMemo(() => {
    const day = segments(yourDay);
    const teamSegs = merge(model.team.flatMap(segments));
    const both = intersect(day, teamSegs);
    return {
      team: model.team.flatMap(segments),
      overlap: both,
      overlapHours: total(both),
      coverage: total(merge([...day, ...teamSegs])),
    };
  }, [model]);

  const describe = `Illustrative pattern for ${model.name}. Your working day runs ${formatHour(yourDay[0])} to ${formatHour(
    yourDay[1],
  )}. The Marici team works ${model.team
    .map(([s, e]) => `${formatHour(s)} to ${formatHour(e)}`)
    .join(" and ")}, overlapping your day for ${overlapHours} hours and covering ${coverage} of 24 hours.`;

  return (
    <div className={cn("dial", compact && "dial--compact")}>
      <div className="dial__figure">
        <svg viewBox="0 0 560 560" role="img" aria-labelledby={`${id}-desc`}>
          <circle className="dial__ring" cx={C} cy={C} r={R_RING} />
          {Array.from({ length: 24 }, (_, hour) => {
            const major = hour % 6 === 0;
            const [x1, y1] = point(major ? 232 : 240, hour);
            const [x2, y2] = point(248, hour);
            return (
              <line
                key={hour}
                className={cn("dial__tick", major && "dial__tick--major")}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
              />
            );
          })}
          {[0, 6, 12, 18].map((hour) => {
            // In the compact dial the side labels hug the ticks (anchored inward) so they clear them.
            const side = compact && hour % 12 === 6;
            const [x, y] = point(side ? 226 : 210, hour);
            const anchor = side ? (hour === 6 ? "end" : "start") : "middle";
            return (
              <text key={hour} className="dial__hour" x={x} y={y} textAnchor={anchor} dominantBaseline="middle">
                {hour === 0 ? "Midnight" : hour === 12 ? "Noon" : formatHour(hour)}
              </text>
            );
          })}
          <circle className="dial__track" cx={C} cy={C} r={R_DAY} />
          <circle className="dial__track" cx={C} cy={C} r={R_TEAM} />
          <Arc radius={R_DAY} span={segments(yourDay)[0]} className="dial__arc--day" />
          <Arc radius={R_TEAM} span={team[0]} className="dial__arc--team" />
          <Arc radius={R_TEAM} span={team[1]} className="dial__arc--team" />
          <Arc radius={R_TEAM} span={team[2]} className="dial__arc--team" />
          <Arc radius={R_OVERLAP} span={overlap[0]} className="dial__arc--overlap" />
          <Arc radius={R_OVERLAP} span={overlap[1]} className="dial__arc--overlap" />
          {now && (
            <g className="dial__hand" style={{ transform: `rotate(${now.hours * 15}deg)` }}>
              <line x1={C} y1={C - 116} x2={C} y2={C - 200} />
              <circle cx={C} cy={C - 200} r={9} />
            </g>
          )}
        </svg>
        <div className="dial__center" aria-hidden="true">
          <span className="dial__center-label">{compact ? "Overlap" : "Overlap with your day"}</span>
          <span className="dial__center-value">
            {overlapHours}
            <small>h</small>
          </span>
          <span className="dial__center-label">
            {coverage} of 24 h covered
          </span>
          {now && !compact && <span className="dial__now">Your time {now.label}</span>}
        </div>
      </div>

      <ul className="dial__legend" aria-hidden="true">
        <li>
          <i style={{ ["--swatch" as string]: "var(--color-ink)" }} />
          Your day, {formatHour(yourDay[0])} to {formatHour(yourDay[1])}
        </li>
        <li>
          <i style={{ ["--swatch" as string]: "var(--color-accent)" }} />
          Marici team
        </li>
        <li>
          <i style={{ ["--swatch" as string]: "var(--color-brand)" }} />
          Overlap
        </li>
      </ul>

      {showModels && (
        <div className="pill-group dial__models" role="group" aria-label="Engagement model">
          {models.map((item, index) => (
            <button
              key={item.name}
              type="button"
              className="pill-toggle"
              aria-pressed={selected === index}
              onClick={() => setOwn(index)}
            >
              {item.short}
            </button>
          ))}
        </div>
      )}

      <p id={`${id}-desc`} className="visually-hidden">
        {describe}
      </p>
      <p className="dial__note" aria-live="polite">
        {showModels && <>{model.note} </>}
        Illustrative pattern{now?.zone ? `, shown in your local time (${now.zone})` : ", shown in your local time"}.
      </p>
    </div>
  );
}
