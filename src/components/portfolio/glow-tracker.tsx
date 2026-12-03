"use client";

import { useEffect } from "react";

/** Feeds the pointer position to every `[data-glow]` card as --mx / --my. */
export function GlowTracker() {
  useEffect(() => {
    const onMove = (ev: PointerEvent) =>
      document.querySelectorAll<HTMLElement>("[data-glow]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (ev.clientY < r.top - 200 || ev.clientY > r.bottom + 200) return;
        el.style.setProperty("--mx", ev.clientX - r.left + "px");
        el.style.setProperty("--my", ev.clientY - r.top + "px");
      });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
