"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";

type DisclosureProps = {
  className?: string;
  trigger: ReactNode;
  children: ReactNode;
  /** Adds the scroll-reveal entrance with this delay (ms). */
  revealDelay?: number;
};

/**
 * Accessible disclosure: a real <button> (aria-expanded) controlling a panel that
 * animates smoothly via grid-template-rows (0fr → 1fr).
 * - Mouse: opens on hover, click pins it open.
 * - Touch / keyboard: tap or Enter/Space toggles.
 */
export default function Disclosure({ className = "", trigger, children, revealDelay }: DisclosureProps) {
  const id = useId();
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const open = pinned || hovered;

  const revealProps =
    revealDelay === undefined
      ? {}
      : { "data-reveal": "", style: { "--d": `${revealDelay}ms` } as CSSProperties };

  return (
    <div
      className={`reveal-panel ${className}`.trim()}
      data-open={open}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      {...revealProps}
    >
      <button
        type="button"
        className="reveal-trigger"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          if (pinned) { setPinned(false); setHovered(false); }
          else setPinned(true);
        }}
      >
        {trigger}
      </button>
      <div className="reveal-body" id={id} inert={!open}>
        <div className="reveal-inner">{children}</div>
      </div>
    </div>
  );
}
