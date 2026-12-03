import type { Metadata } from "next";
import { ArrowRightIcon, DownloadSimpleIcon } from "@phosphor-icons/react/ssr";
import {
  CertificationList,
  certificationsWithoutPreview,
} from "@/components/experience/certification-list";
import { EducationList } from "@/components/experience/education-list";
import { Timeline } from "@/components/experience/timeline";
import { Certificates } from "@/components/portfolio/certificates";
import { Page, PageIntro, SectionHead } from "@/components/portfolio/primitives";
import { ButtonLink, buttonClasses } from "@/components/ui/button";
import {
  certifications,
  education,
  leadRole,
  roles,
} from "@/lib/data/experience";
import { siteConfig } from "@/lib/site";
import { openGraphImage } from "../shared-metadata";

const description =
  "Machine learning work at the Emerging Technologies for Healthcare Lab, MUHAS, and the Computer Science degree running alongside it — roles, dates, tools, and what shipped.";

export const metadata: Metadata = {
  title: "Experience",
  description,
  alternates: { canonical: "/experience" },
  openGraph: {
    ...openGraphImage,
    title: `Experience · ${siteConfig.shortName}`,
    description,
  },
};

export default function ExperiencePage() {
  const withoutPreview = certificationsWithoutPreview(certifications);

  return (
    <Page>
      <PageIntro
        kicker="03 — Experience"
        title="Experience"
        lede="Applied machine learning inside a health-research lab in Dar es Salaam, alongside a Computer Science degree. Dates, tools, and the work itself."
      >
        {leadRole && (
          <dl className="xp-facts">
            <div>
              <dt>Role</dt>
              <dd>{leadRole.title}</dd>
            </div>
            <div>
              <dt>Period</dt>
              <dd>{leadRole.period}</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{siteConfig.location}</dd>
            </div>
            <div>
              <dt>Available</dt>
              <dd>{siteConfig.availability.short}</dd>
            </div>
          </dl>
        )}
      </PageIntro>

      <section id="roles" className="xp-section pf-block">
        <div className="flex flex-col gap-3">
          <SectionHead kicker="Roles" title="Where the models ship" />
          <p className="xp-section-lede">
            Model work measured against deployment constraints: offline
            devices, explainability requirements, and datasets assembled across
            institutions.
          </p>
        </div>
        <Timeline roles={roles} />
      </section>

      <section id="education" className="xp-section pf-block">
        <SectionHead
          kicker="Education, certifications & training"
          title="The formal track behind the work"
        />
        <EducationList items={education} />

        {/*
          * Rendered only when there is something to list, so an empty
          * certifications array never leaves a heading above blank space.
          */}
        {certifications.length > 0 && (
          <div id="certifications" className="flex scroll-mt-28 flex-col gap-4 pt-6">
            <div className="flex flex-col gap-1.5">
              <h3 className="pf-h3">Certifications</h3>
              <p className="text-[15px] leading-relaxed text-neutral-300">
                Credentials earned alongside the degree and the lab work. Select
                one to preview the certificate.
              </p>
            </div>
            <Certificates />
            <CertificationList items={withoutPreview} />
          </div>
        )}
      </section>

      <section className="xp-section">
        <div className="pf-panel flex flex-col gap-8 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-10">
          <span className="pf-hairline" aria-hidden />
          <div className="flex max-w-md flex-col gap-3">
            <span className="card-kicker pf-kicker">
              <span className="pf-metal-bar" aria-hidden />
              CV
            </span>
            <h2 className="text-[28px] tracking-[-0.02em] sm:text-[32px]">
              The full record, on one page
            </h2>
            <p className="text-[15px] leading-relaxed text-neutral-300">
              Every role, project, and tool in PDF form. Or skip the document
              and start a conversation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.cv.href}
              download={siteConfig.cv.filename}
              className={buttonClasses({ size: "lg" })}
            >
              <DownloadSimpleIcon size={16} aria-hidden />
              Download CV
            </a>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Get in touch
              <ArrowRightIcon size={16} aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </section>
    </Page>
  );
}

