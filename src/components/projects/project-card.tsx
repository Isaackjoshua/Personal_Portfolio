import Image from "next/image";
import Link from "next/link";
import { Arrow, Chips, Status } from "@/components/portfolio/primitives";
import type { Project } from "@/lib/data/projects";
import { cn } from "@/lib/utils";
import { stackChips } from "./stack";

/** Green dot for live or shipped work, amber while it is still being built. */
export function ProjectStatus({ status }: { status: Project["status"] }) {
  return <Status tone={status === "In development" ? "warm" : "green"}>{status}</Status>;
}

function kicker(project: Project) {
  return `${project.domain} · ${project.year}`;
}

/** "Case study" and "GitHub" — the footer of every project card. */
function ProjectLinks({ project, className }: { project: Project; className?: string }) {
  return (
    <div className={cn("pf-link-row", className)}>
      <Link href={`/projects/${project.slug}`} className="pf-link">
        Case study<span className="sr-only"> for {project.name}</span> <Arrow />
      </Link>
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer noopener"
        className="pf-link"
      >
        GitHub<span className="sr-only"> repository for {project.name}</span> <Arrow />
      </a>
    </div>
  );
}

/**
 * The wide two-column glass card that leads the grid: copy, key/value facts,
 * chips and links on the left, the screenshot (or its gradient ground) on the
 * right.
 */
export function FeaturedProjectCard({
  project,
  number,
  facts,
}: {
  project: Project;
  number: string;
  facts: readonly { key: string; value: string }[];
}) {
  return (
    <article data-glow="1" className="pf-card pf-featured">
      <div className="pf-featured-body">
        <span aria-hidden className="pf-hairline" />
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="pf-pill">{number} · FEATURED</span>
          <ProjectStatus status={project.status} />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="card-kicker">{kicker(project)}</span>
          <h2 className="text-[32px] tracking-[-0.025em]">{project.name}</h2>
        </div>
        <p className="pf-featured-desc">{project.summary}</p>
        <dl className="flex flex-col">
          {facts.map((fact) => (
            <div key={fact.key} className="pf-fact">
              <dt className="pf-fact-key">{fact.key}</dt>
              <dd className="pf-fact-value">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <Chips items={stackChips(project.stack)} />
        <ProjectLinks project={project} />
      </div>
      <div className="pf-featured-shot">
        {project.image && (
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            fill
            sizes="(min-width: 1000px) 640px, 100vw"
            className="pf-shot-img"
          />
        )}
      </div>
    </article>
  );
}

/** A glass grid card: 16:9 media with the amber number pill, then the copy. */
export function ProjectCard({ project, number }: { project: Project; number: string }) {
  return (
    <article data-glow="1" className="pf-card h-full">
      <div className="pf-card-media">
        {project.image && (
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            fill
            sizes="(min-width: 1000px) 320px, (min-width: 640px) 50vw, 100vw"
            className="pf-shot-img"
          />
        )}
        <span className="pf-card-num">{number}</span>
      </div>
      <div className="pf-card-body">
        <div className="pf-card-meta">
          <span className="card-kicker">{kicker(project)}</span>
          <ProjectStatus status={project.status} />
        </div>
        <h2 className="text-[19px] tracking-[-0.01em]">{project.name}</h2>
        <p className="pf-card-desc">{project.summary}</p>
        <Chips items={stackChips(project.stack, 5)} />
        <ProjectLinks project={project} className="pf-card-links" />
      </div>
    </article>
  );
}
