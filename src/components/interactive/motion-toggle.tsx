"use client";

/** Pause/play control for decorative looping motion (WCAG 2.2.2). */
export function MotionToggle({ paused, onToggle, label }: { paused: boolean; onToggle: () => void; label: string }) {
  return (
    <button
      type="button"
      className="motion-toggle"
      aria-label={paused ? `Play ${label}` : `Pause ${label}`}
      onClick={onToggle}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
        {paused ? <path d="M4 2.5v11L13 8z" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />}
      </svg>
    </button>
  );
}
