"use client";

import { usePathname } from "next/navigation";

/**
 * The home page draws its own fixed header and footer (see
 * components/portfolio), so the site-wide ones step aside there.
 */
export function HideOnHome({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? null : children;
}
