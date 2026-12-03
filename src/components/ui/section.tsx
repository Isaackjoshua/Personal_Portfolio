import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Section({
  children,
  className,
  id,
  width = "wide",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  width?: "wide" | "prose" | "full";
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 sm:py-28",
        width === "wide" && "container-wide",
        width === "prose" && "container-prose",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  /** Two-digit section index, e.g. "02". */
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <span
        className={cn(
          "card-kicker pf-kicker",
          align === "center" && "justify-center",
        )}
      >
        <span className="pf-metal-bar" aria-hidden />
        {index ? `${index} — ${eyebrow}` : eyebrow}
      </span>
      <h2 className="pf-h2 mt-2">{title}</h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-neutral-400">
          {description}
        </p>
      )}
    </Reveal>
  );
}

/**
 * Page-level header for the inner routes. Keeps every non-home page
 * opening on the same rhythm.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <header className="container-wide pt-32 pb-12 sm:pt-40 sm:pb-16">
      <Reveal className="pf-page-head">
        <span className="card-kicker pf-kicker">
          <span className="pf-metal-bar" aria-hidden />
          {eyebrow}
        </span>
        <h1>{title}</h1>
        {lead && <p className="pf-page-lede">{lead}</p>}
        {children && <div className="mt-4">{children}</div>}
      </Reveal>
    </header>
  );
}
