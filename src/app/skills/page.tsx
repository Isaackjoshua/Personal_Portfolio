import type { Metadata } from "next";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { Page, PageIntro } from "@/components/portfolio/primitives";
import { SkillGrid } from "@/components/skills/skill-grid";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { skillGroups } from "@/lib/data/skills";
import { languages } from "@/lib/site";
import { openGraphImage } from "../shared-metadata";

const description =
  "Machine learning, backend services, computer vision, data work and cross-platform delivery — the tools and techniques behind the projects, grouped by capability.";

export const metadata: Metadata = {
  title: "Skills",
  description,
  alternates: { canonical: "/skills" },
  openGraph: {
    ...openGraphImage,
    title: "Skills · Isaack Joshua",
    description,
  },
};

export default function SkillsPage() {
  const total = skillGroups.reduce((sum, group) => sum + group.skills.length, 0);

  return (
    <Page>
      <PageIntro
        kicker="04 — Skills"
        title="What I build with"
        lede="Grouped by capability, not flattened into one long list. Model training, the services that carry a model into production, and the desktop and mobile targets it ships to."
      >
        <ul className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-faint">
          <li>
            <span className="text-warm">{skillGroups.length}</span> groups
          </li>
          <li>
            <span className="text-warm">{total}</span> tools &amp; techniques
          </li>
          <li>Trained, served, shipped</li>
        </ul>
      </PageIntro>

      <SkillGrid />

      <Reveal>
        <div className="pf-panel flex flex-col gap-4 px-5 pt-6 pb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <span className="pf-hairline" aria-hidden />
          <p className="text-sm leading-relaxed text-neutral-300">
            Also works in{" "}
            {languages.map((language, index) => (
              <span key={language.name}>
                {index > 0 && ", "}
                <span className="text-fg">{language.name}</span>{" "}
                <span className="text-faint">({language.level.toLowerCase()})</span>
              </span>
            ))}
          </p>

          <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
            <ButtonLink href="/experience" variant="secondary" size="sm">
              Experience
              <ArrowRightIcon size={14} aria-hidden />
            </ButtonLink>
            <ButtonLink href="/projects" variant="secondary" size="sm">
              Projects
              <ArrowRightIcon size={14} aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </Page>
  );
}
