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
  onOpen,
}: {
  /** The same item inside the phone menu. */
  menu?: boolean;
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
        onClick={() => {
          onOpen?.();
          setOpen(true);
        }}
      >
        <span className="nav-digest-dot" aria-hidden="true" />
        Monthly digest
      </button>
      {open && root
        ? createPortal(<MonthlyDigestStories onClose={close} />, root)
        : null}
    </>
  );
}
