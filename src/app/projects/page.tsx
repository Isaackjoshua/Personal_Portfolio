import type { Metadata } from "next";
import { featuredProject } from "@/components/portfolio/content";
import { GlowTracker } from "@/components/portfolio/glow-tracker";
import { TechIcon } from "@/components/portfolio/icons";
import { Arrow, Page, PageIntro } from "@/components/portfolio/primitives";
import { FeaturedProjectCard, ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/lib/data/projects";
import { siteConfig } from "@/lib/site";
import { openGraphImage } from "../shared-metadata";

const description =
  "Machine learning, backend, desktop, and mobile systems built by Isaack Joshua Lukumay — each one written up with the engineering decisions behind it.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    ...openGraphImage,
    type: "website",
    url: `${siteConfig.url}/projects`,
    title: "Projects",
    description,
  },
};

const pad = (n: number) => String(n).padStart(2, "0");

// The home page decides which project leads (and its key/value facts); this
// page follows it so the two never disagree. The rest keep their data order.
const featured = projects.find((project) => project.slug === featuredProject.slug) ?? projects[0];
const featuredFacts =
  featured.slug === featuredProject.slug
    ? featuredProject.facts
    : [
        { key: "Role", value: featured.role },
        { key: "Year", value: featured.year },
      ];
const rest = projects.filter((project) => project !== featured);

export default function ProjectsPage() {
  return (
    <Page wide>
      <GlowTracker />

      <PageIntro
        kicker="02 — Projects"
        title="Selected work"
        lede="Five systems across machine learning, backend, desktop, and mobile. Each one was built to run somewhere real — offline on an Android phone, on a Linux VPS behind nginx, or on a laptop with no network at all. The case studies cover the decisions that made that possible."
      >
        <dl className="mt-2 flex flex-wrap items-baseline gap-x-8 gap-y-2 text-[13px]">
          <div className="flex items-baseline gap-2">
            <dt className="text-faint">Count</dt>
            <dd className="text-warm">{pad(projects.length)}</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="text-faint">Domains</dt>
            <dd className="text-neutral-200">ML · Backend · Desktop · Mobile</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="text-faint">Source</dt>
            <dd>
              <a href={siteConfig.socials.github} target="_blank" rel="noreferrer noopener">
                github.com/Isaackjoshua
              </a>
            </dd>
          </div>
        </dl>
      </PageIntro>

      <FeaturedProjectCard project={featured} number="01" facts={featuredFacts} />

      <ul className="pf-grid">
        {rest.map((project, index) => (
          <li key={project.slug} className="min-w-0">
            <ProjectCard project={project} number={pad(index + 2)} />
          </li>
        ))}
      </ul>

      <div className="pf-panel flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between">
        <span aria-hidden className="pf-hairline" />
        <div className="flex flex-col gap-2">
          <h2 className="text-[19px] tracking-[-0.01em]">The source is on GitHub</h2>
          <p className="text-[14px] leading-relaxed text-neutral-300">
            Every project on this page links to its repository. Smaller experiments live there
            too.
          </p>
        </div>
        <a
          href={siteConfig.socials.github}
          target="_blank"
          rel="noreferrer noopener"
          className="btn btn-secondary shrink-0 self-start sm:self-auto"
        >
          <TechIcon name="github" size={14} />
          GitHub profile <Arrow />
        </a>
      </div>
    </Page>
  );
}
