"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MonthlyDigestStories } from "./MonthlyDigest";

/**
 * The "Monthly digest" item in the menu. It opens the short story-style
 * recap of the month as a phone-shaped overlay, drawn into the page's own
 * wrapper so the site's styles reach it.
 */
export function DigestNav({
  menu = false,
  index = 0,
  onOpen,
}: {
  /** The same item inside the phone menu. */
  menu?: boolean;
  /** Its place in the phone menu, so it arrives after the items above it. */
  index?: number;
  onOpen?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [root, setRoot] = useState<Element | null>(null);

  useEffect(() => {
    setRoot(document.querySelector(".tt-v2page"));
  }, []);

  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        type="button"
        className={menu ? "nav-digest nav-digest--menu" : "nav-digest"}
        aria-haspopup="dialog"
        style={menu ? ({ "--i": index } as React.CSSProperties) : undefined}
        onClick={() => {
          onOpen?.();
          setOpen(true);
        }}
      >
        <svg
          className="nav-digest-icon"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          aria-hidden="true"
          focusable="false"
        >
          {/* The popper: a cone with a lit mouth. */}
          <g className="nd-cone">
            <path
              d="M3.4 20.6 8.2 8.4q.7-1.3 1.8-.2l5.7 5.7q1 1.1-.2 1.8z"
              fill="#f26a2e"
              stroke="#f26a2e"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <ellipse
              cx="12.9"
              cy="11.1"
              rx="1.2"
              ry="4.1"
              transform="rotate(-45 12.9 11.1)"
              fill="#b03f12"
            />
            <circle cx="7" cy="16" r="0.9" fill="#fff" />
          </g>
          {/* Streamers and confetti burst out, then settle. */}
          <path
            className="nd-bit nd-s1"
            d="M12 5.2c1.6.3 2.4-1.2 1.6-2.4"
            fill="none"
            stroke="#5b7cf0"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            className="nd-bit nd-s2"
            d="M15.4 8.6c1.8-1 3.2-.4 3.8 1.2"
            fill="none"
            stroke="#f26a2e"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle
            className="nd-bit nd-c1"
            cx="18.6"
            cy="4.6"
            r="1.2"
            fill="#5b7cf0"
          />
          <circle
            className="nd-bit nd-c2"
            cx="21"
            cy="12.2"
            r="1"
            fill="#f26a2e"
          />
          <circle
            className="nd-bit nd-c3"
            cx="7.4"
            cy="3.6"
            r="1"
            fill="#d8688f"
          />
          <circle
            className="nd-bit nd-c4"
            cx="19.4"
            cy="17.6"
            r="1.1"
            fill="#5b7cf0"
          />
          <circle
            className="nd-bit nd-c5"
            cx="14.4"
            cy="19.8"
            r="0.9"
            fill="#f26a2e"
          />
        </svg>
        Monthly digest
      </button>
      {open && root
        ? createPortal(<MonthlyDigestStories onClose={close} />, root)
        : null}
    </>
  );
}
