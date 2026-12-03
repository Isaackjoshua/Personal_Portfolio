"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@phosphor-icons/react/ssr";
import { siteConfig } from "@/lib/site";
import { sections } from "./content";
import { THEME_KEY } from "./theme";

function currentTheme(): "light" | "dark" {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function PortfolioHeader() {
  const [active, setActive] = useState<string | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.theme !== "light" && root.dataset.theme !== "dark") {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(THEME_KEY);
      } catch {}
      root.dataset.theme =
        saved === "light" || saved === "dark"
          ? saved
          : matchMedia("(prefers-color-scheme: light)").matches
            ? "light"
            : "dark";
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from the DOM attribute the inline script set
    setTheme(currentTheme());

    const onActive = (event: Event) =>
      setActive((event as CustomEvent<string | null>).detail);
    window.addEventListener("pf:active", onActive);
    return () => window.removeEventListener("pf:active", onActive);
  }, []);

  const toggle = () => {
    const next = currentTheme() === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
    setTheme(next);
  };

  const label = theme === "light" ? "Switch to dark mode" : "Switch to light mode";

  return (
    <header className="pf-header">
      <a href="#top" className="pf-brand">
        Isaack J. Lukumay
      </a>
      <nav className="pf-nav" aria-label="Sections">
        {sections.map((section, i) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={active === section.id ? "true" : undefined}
          >
            <span className="pf-nav-num">0{i + 1}</span>
            {section.label}
          </a>
        ))}
      </nav>
      <button
        type="button"
        className="pf-theme"
        onClick={toggle}
        aria-label={label}
        title={label}
      >
        <SunIcon className="pf-sun" size={16} weight="regular" aria-hidden="true" />
        <MoonIcon className="pf-moon" size={16} weight="regular" aria-hidden="true" />
      </button>
      <a className="btn pf-cv" href={siteConfig.cv.href}>
        Download CV
      </a>
    </header>
  );
}
