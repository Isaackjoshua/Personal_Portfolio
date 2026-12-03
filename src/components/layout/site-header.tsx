"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ListIcon, MoonIcon, SunIcon, XIcon } from "@phosphor-icons/react/ssr";
import { siteConfig } from "@/lib/site";
import { THEME_KEY } from "@/components/portfolio/theme";

/**
 * The site's one header. On the home page the links jump to its sections and
 * follow the scroll; everywhere else they are the routes, marked by path.
 */
const links = [
  { section: "about", href: "/about", label: "About" },
  { section: "projects", href: "/projects", label: "Projects" },
  { section: "experience", href: "/experience", label: "Experience" },
  { section: "stack", href: "/skills", label: "Skills" },
  { section: "writing", href: "/blog", label: "Blog" },
  { section: "contact", href: "/contact", label: "Contact" },
];

function currentTheme(): "light" | "dark" {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function SiteHeader() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  // Close the menu on navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from the attribute the inline theme script set
    setTheme(currentTheme());
    const onActive = (event: Event) =>
      setActiveSection((event as CustomEvent<string | null>).detail);
    window.addEventListener("pf:active", onActive);
    return () => window.removeEventListener("pf:active", onActive);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1000) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const toggleTheme = () => {
    const next = currentTheme() === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
    setTheme(next);
  };

  const themeLabel = theme === "light" ? "Switch to dark mode" : "Switch to light mode";

  const items = links.map((link, i) => {
    const current = home
      ? activeSection === link.section
      : pathname === link.href || pathname.startsWith(link.href + "/");
    return {
      ...link,
      num: `0${i + 1}`,
      href: home ? `#${link.section}` : link.href,
      current,
    };
  });

  const renderLink = (item: (typeof items)[number]) => {
    const inner = (
      <>
        <span className="pf-nav-num">{item.num}</span>
        {item.label}
      </>
    );
    const props = {
      "aria-current": item.current ? (home ? ("true" as const) : ("page" as const)) : undefined,
      onClick: () => setOpen(false),
    };
    return home ? (
      <a key={item.href} href={item.href} {...props}>
        {inner}
      </a>
    ) : (
      <Link key={item.href} href={item.href} {...props}>
        {inner}
      </Link>
    );
  };

  return (
    <header className="pf-header" data-open={open || undefined}>
      <div className="pf-header-bar">
        <Link href={home ? "#top" : "/"} className="pf-brand">
          Isaack J. Lukumay
        </Link>
        <nav className="pf-nav" aria-label="Primary">
          {items.map(renderLink)}
        </nav>
        <button
          type="button"
          className="pf-theme"
          onClick={toggleTheme}
          aria-label={themeLabel}
          title={themeLabel}
        >
          <SunIcon className="pf-sun" size={16} aria-hidden="true" />
          <MoonIcon className="pf-moon" size={16} aria-hidden="true" />
        </button>
        <a className="btn pf-cv" href={siteConfig.cv.href}>
          Download CV
        </a>
        <button
          type="button"
          className="pf-theme pf-menu-btn"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="pf-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? (
            <XIcon size={16} aria-hidden="true" />
          ) : (
            <ListIcon size={16} aria-hidden="true" />
          )}
        </button>
      </div>
      <nav id="pf-mobile-nav" className="pf-mobile-nav" aria-label="Primary (mobile)" hidden={!open}>
        {items.map(renderLink)}
        <a className="btn pf-cv" href={siteConfig.cv.href}>
          Download CV
        </a>
      </nav>
    </header>
  );
}
