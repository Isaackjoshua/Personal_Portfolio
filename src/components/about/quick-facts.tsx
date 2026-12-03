import type { ReactNode } from "react";
import { education, leadRole, roles } from "@/lib/data/experience";
import { languages, siteConfig } from "@/lib/site";
import { Status } from "@/components/portfolio/primitives";
import { cn } from "@/lib/utils";

/**
 * Every role with no end date. This used to be a single `.find()`, which was
 * safe only while exactly one role was current — an assumption nothing in the
 * data ever stated. There are now three, so the old code silently picked the
 * first and pinned it to a hardcoded "ETH Lab, MUHAS", producing a title from
 * one job beside the organisation of another.
 */
const currentRoles = roles.filter((role) => role.current);
const degree = education[0];

type Fact = {
  label: string;
  value: string;
  meta?: string;
};

/**
 * The "Currently" row of the quick-facts panel, which is a single
 * label/value/meta line in a narrow sidebar column.
 *
 * Leads with one role rather than listing all three. The panel is a scan-in-
 * two-seconds summary beside the portrait, and three wrapped organisation
 * names would turn the shortest row into the longest. Which role leads is
 * stated in the data (`lead`), not inferred from array order, and the count
 * of the others is carried in `meta` so nothing is hidden — a reader who
 * wants the full picture is told there is one and where to find it.
 */
function currentlyFact(): Fact {
  const alsoRunning = currentRoles.length - 1;

  return {
    label: "Currently",
    value: leadRole.title,
    meta: [
      leadRole.shortOrganisation ?? leadRole.organisation,
      leadRole.period,
      alsoRunning > 0 ? `+${alsoRunning} concurrent roles` : null,
    ]
      .filter(Boolean)
      .join(" · "),
  };
}

const facts: Fact[] = [
  {
    label: "Location",
    value: siteConfig.location,
    meta: "East Africa Time · UTC+3",
  },
  {
    label: "Available",
    value: siteConfig.availability.short,
    meta: "Remote worldwide · will relocate for the right role",
  },
  {
    label: "Focus",
    value: "ML/AI · Backend · Desktop · Mobile",
    meta: "Systems built for deployment, not demos",
  },
  currentlyFact(),
  {
    label: "Education",
    value: degree.qualification,
    meta: `${degree.institution} · ${degree.period}`,
  },
];

/** One label / value / meta row of the panel. */
function FactRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 py-3.5 xs:grid-cols-[6.5rem_minmax(0,1fr)] xs:gap-4">
      <dt className="text-xs text-faint xs:pt-px">{label}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}

/**
 * Quick facts as a design panel: green-metal hairline on top, ruled rows,
 * amber for the organisation behind the current role.
 */
export function QuickFacts({ className }: { className?: string }) {
  return (
    <section
      aria-labelledby="quick-facts-heading"
      className={cn("pf-panel px-5 pt-5 pb-2", className)}
    >
      <span className="pf-hairline" aria-hidden />
      <h2
        id="quick-facts-heading"
        className="flex items-center gap-2.5 text-xs font-normal tracking-[0.1em] text-accent uppercase"
      >
        <span className="pf-metal-bar" aria-hidden />
        Quick facts
      </h2>

      <dl className="mt-2 divide-y divide-line-soft">
        {facts.map((fact) => (
          <FactRow key={fact.label} label={fact.label}>
            {fact.label === "Available" ? (
              <Status>
                <span className="text-sm text-fg">{fact.value}</span>
              </Status>
            ) : (
              <span className="block text-sm leading-snug text-fg">{fact.value}</span>
            )}
            {fact.meta && (
              <span
                className={cn(
                  "mt-1 block text-xs leading-snug",
                  fact.label === "Currently" ? "text-warm" : "text-faint",
                )}
              >
                {fact.meta}
              </span>
            )}
          </FactRow>
        ))}

        <FactRow label="Languages">
          <span className="flex flex-col gap-1.5">
            {languages.map((language) => (
              <span key={language.name} className="block leading-snug">
                <span className="text-sm text-fg">{language.name}</span>
                <span className="ml-2 text-xs text-faint">{language.level}</span>
              </span>
            ))}
          </span>
        </FactRow>
      </dl>
    </section>
  );
}
