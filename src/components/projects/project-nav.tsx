import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { projects, type Project } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

function NavCard({ project, direction }: { project: Project; direction: "previous" | "next" }) {
  const next = direction === "next";
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "pf-panel pf-green-hover group flex h-full flex-col gap-2 p-6 no-underline",
        next && "sm:items-end sm:text-right",
      )}
    >
      <span aria-hidden className="pf-hairline" />
      <span className="flex items-center gap-1.5 text-[12px] text-faint">
        {!next && (
          <ArrowLeftIcon
            size={13}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-x-0.5"
          />
        )}
        {next ? "Next project" : "Previous project"}
        {next && (
          <ArrowRightIcon
            size={13}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
        )}
      </span>
      <span className="text-[19px] font-medium leading-tight tracking-[-0.01em] text-fg">
        {project.name}
      </span>
      <span className="card-kicker">{project.domain}</span>
    </Link>
  );
}

/**
 * Previous / next project at the foot of a case study. Wraps around the
 * array so neither end is a dead stop.
 */
export function ProjectNav({ slug }: { slug: string }) {
  const current = projects.findIndex((project) => project.slug === slug);

  if (current === -1 || projects.length < 2) {
    return null;
  }

  const previous = projects[(current - 1 + projects.length) % projects.length];
  const next = projects[(current + 1) % projects.length];

  return (
    <nav aria-label="More projects">
      <ul className="grid gap-4 sm:grid-cols-2">
        <li className="min-w-0">
          <NavCard project={previous} direction="previous" />
        </li>
        <li className="min-w-0">
          <NavCard project={next} direction="next" />
        </li>
      </ul>
    </nav>
  );
}
