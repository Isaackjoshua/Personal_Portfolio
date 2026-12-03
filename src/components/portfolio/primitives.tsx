import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { TechIcon, type IconName } from "./icons";

/**
 * Small building blocks of the design, shared by the home page and the inner
 * pages. Styling lives in src/app/design.css.
 */

export type Chip = { icon?: IconName; label: string };

export const Arrow = ({ size = 14 }: { size?: number }) => (
  <ArrowUpRightIcon size={size} aria-hidden="true" />
);

/** "0N — Label" kicker with the brushed-green bar. */
export function Kicker({ children }: { children: ReactNode }) {
  return (
    <span className="card-kicker pf-kicker">
      <span className="pf-metal-bar" />
      {children}
    </span>
  );
}

/** Kicker + 40px H2: the header every section opens with. */
export function SectionHead({
  kicker,
  title,
  as: H = "h2",
}: {
  kicker: string;
  title: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="pf-head">
      <Kicker>{kicker}</Kicker>
      <H className="pf-h2">{title}</H>
    </div>
  );
}

/** Kicker + large H1 + lede: the opening of an inner page. */
export function PageIntro({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string;
  title: string;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="pf-page-head">
      <Kicker>{kicker}</Kicker>
      <h1>{title}</h1>
      {lede && <p className="pf-page-lede">{lede}</p>}
      {children}
    </header>
  );
}

/** Pill chips with an optional monochrome icon (11px). */
export function Chips({ items }: { items: readonly (Chip | string)[] }) {
  return (
    <div className="pf-chips">
      {items.map((raw) => {
        const chip = typeof raw === "string" ? { label: raw } : raw;
        return (
          <span key={chip.label} className="pf-chip">
            {chip.icon && <TechIcon name={chip.icon} size={11} />}
            {chip.label}
          </span>
        );
      })}
    </div>
  );
}

/** Coloured status dot + label: green for live work, amber otherwise. */
export function Status({
  children,
  tone = "green",
}: {
  children: ReactNode;
  tone?: "green" | "warm";
}) {
  return (
    <span className="pf-status">
      <span className={`pf-dot ${tone === "warm" ? "pf-dot-warm" : "pf-dot-green"}`} />
      {children}
    </span>
  );
}

/**
 * Inner-page wrapper: header clearance, the 1320px frame's side padding, and a
 * left-aligned 760px column (or full frame width with `wide`).
 */
export function Page({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div className="pf-page">
      <div className={`pf-page-col ${wide ? "pf-page-wide" : ""}`}>{children}</div>
    </div>
  );
}
