import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import { TechIcon } from "@/components/portfolio/icons";
import { Arrow, Chips, Page, PageIntro, SectionHead } from "@/components/portfolio/primitives";
import { ProjectStatus } from "@/components/projects/project-card";
import { ProjectNav } from "@/components/projects/project-nav";
import { stackChips } from "@/components/projects/stack";
import { getProject, projects } from "@/lib/data/projects";
import { siteConfig } from "@/lib/site";
import { jsonLd } from "@/lib/utils";
import { openGraphImage } from "../../shared-metadata";

type Params = { params: Promise<{ slug: string }> };

// The project list is static, so anything outside it is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Project not found" };

  return {
    // The domain says more to a searcher than the role suffix the root
    // template would append, and costs fewer characters.
    title: { absolute: `${project.name} — ${project.domain} · ${siteConfig.shortName}` },
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      ...openGraphImage,
      type: "article",
      url: `${siteConfig.url}/projects/${project.slug}`,
      title: `${project.name} — ${project.domain}`,
      description: project.summary,
    },
  };
}

/**
 * A run-log line is "key ▸ value" (or a free-form line): the key takes the
 * readout's amber.
 */
function ReadoutLine({ line }: { line: string }) {
  const at = line.indexOf("▸");
  if (at === -1) return <span>{line}</span>;
  return (
    <span>
      <span className="pf-whois-key">{line.slice(0, at).trim()}</span> ▸ {line.slice(at + 1).trim()}
    </span>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${siteConfig.url}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.name,
        item: `${siteConfig.url}/projects/${project.slug}`,
      },
    ],
  };

  /**
   * The breadcrumb describes where the page sits; this describes what it is
   * about. Without it a case study is just prose to a crawler — the stack,
   * the year, the author and the repository are all on the page but only as
   * styled text.
   *
   * `SoftwareSourceCode` rather than the looser `CreativeWork`: every project
   * here is code with a public repository, and the narrower type is what
   * carries `programmingLanguage` and `codeRepository`.
   */
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.description,
    abstract: project.summary,
    url: `${siteConfig.url}/projects/${project.slug}`,
    codeRepository: project.github,
    programmingLanguage: project.stack,
    keywords: [project.domain, ...project.stack].join(", "),
    dateCreated: project.year,
    creativeWorkStatus: project.status,
    author: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  const facts = [
    { key: "Role", value: project.role },
    { key: "Domain", value: project.domain },
    { key: "Year", value: project.year },
  ];

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(projectJsonLd) }}
      />

      <Page>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 self-start text-[13px] text-faint no-underline hover:text-accent"
        >
          <ArrowLeftIcon size={13} aria-hidden="true" />
          All projects
        </Link>

        <PageIntro kicker={`${project.domain} · ${project.year}`} title={project.name} lede={project.summary}>
          <div className="mt-1">
            <ProjectStatus status={project.status} />
          </div>
        </PageIntro>

        <div className="pf-panel px-6 pt-4 pb-2">
          <span aria-hidden className="pf-hairline" />
          <dl className="flex flex-col [&>div:first-child]:border-t-0">
            {facts.map((fact) => (
              <div key={fact.key} className="pf-fact">
                <dt className="pf-fact-key">{fact.key}</dt>
                <dd className="pf-fact-value">{fact.value}</dd>
              </div>
            ))}
            <div className="pf-fact">
              <dt className="pf-fact-key">Source</dt>
              <dd className="pf-fact-value flex flex-wrap gap-x-4 gap-y-1">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="pf-link text-[13px]"
                >
                  GitHub repository <Arrow />
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="pf-link text-[13px]"
                  >
                    Live demo <Arrow />
                  </a>
                )}
              </dd>
            </div>
          </dl>
        </div>

        {project.image && (
          <div className="pf-card-media overflow-hidden rounded-2xl border border-line">
            <Image
              src={project.image}
              alt={`${project.name} screenshot`}
              fill
              sizes="(min-width: 860px) 760px, 100vw"
              className="pf-shot-img"
              priority
            />
          </div>
        )}

        <section className="pf-block mt-10">
          <SectionHead kicker="Overview" title="What it is" />
          <p className="text-[17px] leading-[1.65] text-neutral-300">{project.description}</p>
          <div className="pf-panel pf-whois max-w-none overflow-x-auto">
            <span className="text-neutral-500">
              <span className="text-green">$</span> {project.terminal.command}
            </span>
            {project.terminal.output.map((line) => (
              <ReadoutLine key={line} line={line} />
            ))}
          </div>
        </section>

        <section className="pf-block mt-10">
          <SectionHead kicker="Engineering notes" title="Decisions behind it" />
          <ol className="flex flex-col">
            {project.highlights.map((highlight, index) => (
              <li
                key={highlight.title}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-t border-line-soft py-6 first:border-t-0 first:pt-2"
              >
                <span aria-hidden className="pt-1 text-[13px] tracking-[0.12em] text-warm">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-[19px] tracking-[-0.01em]">{highlight.title}</h3>
                  <p className="text-[15px] leading-relaxed text-neutral-300">{highlight.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="pf-block mt-10">
          <SectionHead kicker="Stack" title="What it's built with" />
          <Chips items={stackChips(project.stack)} />
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-secondary self-start"
          >
            <TechIcon name="github" size={14} />
            View source <Arrow />
          </a>
        </section>

        <div className="mt-16">
          <ProjectNav slug={project.slug} />
        </div>
      </Page>
    </article>
  );
}
