"use client";

import { useEffect, useRef, useState } from "react";
import { Markup } from "./Markup";
import { MonthlyDigestStories } from "./MonthlyDigestStories";
import { initNovemberHome } from "./behaviors";

/**
 * The November homepage. The markup is static; behaviours.ts attaches the interactive parts
 * after mount and undoes them on unmount. `className` carries the font variables from the page.
 */
export function NovemberHome({
  className = "",
  initialDigestOpen = false,
}: {
  className?: string;
  initialDigestOpen?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [digestOpen, setDigestOpen] = useState(initialDigestOpen);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    return initNovemberHome(root);
  }, []);

  useEffect(() => {
    if (initialDigestOpen) return;
    const params = new URLSearchParams(window.location.search);
    const hasDigestParam = params.has("digest") && params.get("digest") !== "0";
    const hasDigestHash = window.location.hash === "#digest";
    if (!hasDigestParam && !hasDigestHash) return;

    const id = requestAnimationFrame(() => setDigestOpen(true));
    return () => cancelAnimationFrame(id);
  }, [initialDigestOpen]);

  return (
    <>
      <div ref={ref} className={`tt26 ${className}`.trim()} inert={digestOpen}>
        <Markup digestOpen={digestOpen} onOpenDigest={() => setDigestOpen(true)} />
      </div>
      {digestOpen && (
        <MonthlyDigestStories
          className={className}
          onClose={() => setDigestOpen(false)}
        />
      )}
    </>
  );
}
