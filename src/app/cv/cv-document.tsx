import { DownloadSimpleIcon } from "@phosphor-icons/react/ssr";
import { Kicker } from "@/components/portfolio/primitives";
import { buttonClasses } from "@/components/ui/button";
import { siteConfig, languages } from "@/lib/site";
import { certifications, education, roles } from "@/lib/data/experience";
import { skillGroups } from "@/lib/data/skills";
import { projects } from "@/lib/data/projects";
import { PrintButton } from "./print-button";

/**
 * Print stylesheet. Scoped to `.cv` so it cannot leak into the rest of the
 * site, plus a few rules that reach the layout chrome — the global header,
 * footer and skip link are outside this component's tree, so Tailwind's
 * `print:` variants cannot touch them.
 *
 * The paper is always black on white whatever the site theme: the design
 * tokens are re-pointed at print colours inside `.cv` (aliases such as
 * --color-fg resolve at :root, so they are re-pointed too), and the explicit
 * element rules below back that up.
 */
const printCss = `
@media print {
  @page { size: A4; margin: 14mm 15mm; }
  html, body, body.pf { background: #fff !important; color: #16181d !important; }
  body > header, body > footer, .pf-header, .pf-site-footer, .pf-skip,
  .cv-screen-only { display: none !important; }
  main { padding: 0 !important; }

  .cv-page { padding: 0 !important; }
  .cv {
    --color-bg: #fff;
    --color-surface: #fff;
    --color-text: #16181d;
    --color-fg: #16181d;
    --color-neutral-200: #24272d;
    --color-neutral-300: #24272d;
    --color-neutral-400: #3d424b;
    --color-neutral-500: #555b66;
    --color-muted: #3d424b;
    --color-faint: #555b66;
    --color-accent: #0b7a55;
    --color-accent-300: #0b7a55;
    --color-line: #dfe3e8;
    --color-line-soft: #e8ebef;
    max-width: none !important;
    padding: 0 !important;
    color: #16181d;
  }
  .cv h1, .cv h2, .cv h3, .cv dt, .cv strong { color: #0b0c0f !important; }
  .cv p, .cv li, .cv dd, .cv span { color: #24272d !important; }
  .cv a { color: #0b7a55 !important; text-decoration: none; }
  .cv .cv-accent { color: #0b7a55 !important; }
  .cv .cv-rule { border-color: #dfe3e8 !important; }
  .cv .cv-entry { break-inside: avoid; page-break-inside: avoid; }
  .cv h2 { break-after: avoid; page-break-after: avoid; }
  .cv .cv-panel {
    border: 0 !important;
    background: transparent !important;
    box-shadow: none !important;
    padding: 0 !important;
    overflow: visible !important;
  }
}
`;

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="cv-rule cv-accent mt-10 border-b border-line pb-2 text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
      {children}
    </h2>
  );
}

export function CvDocument() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: printCss }} />

      <div className="pf-page cv-page">
        <div className="cv mx-0 max-w-[760px]">
          <div className="cv-screen-only mb-10 flex flex-col gap-4">
            <Kicker>Print view</Kicker>
            <p className="max-w-[640px] text-[15px] leading-relaxed text-neutral-300">
              This page mirrors the downloadable CV. Print it or choose “Save as
              PDF” in your browser’s print dialog (Ctrl/Cmd + P) to export a
              copy, or download the PDF directly.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.cv.href}
                download={siteConfig.cv.filename}
                className={buttonClasses()}
              >
                <DownloadSimpleIcon size={16} aria-hidden />
                Download the PDF
              </a>
              <PrintButton />
            </div>
          </div>

          <article className="cv-panel pf-panel p-6 sm:p-10">
            <span className="pf-hairline cv-screen-only" aria-hidden />

            <header className="cv-entry">
              <h1 className="text-[32px] leading-[1.05] tracking-[-0.025em] sm:text-[40px]">
                {siteConfig.name}
              </h1>
              <p className="cv-accent mt-2 text-[15px] text-accent-300">
                {siteConfig.role} &middot; Software Developer
              </p>
              <p className="mt-3 text-sm text-neutral-400">
                {siteConfig.location} &middot;{" "}
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{" "}
                &middot; {siteConfig.phone}
              </p>
              <p className="mt-1 text-sm text-neutral-400">
                <a href={siteConfig.socials.github}>github.com/Isaackjoshua</a>{" "}
                &middot;{" "}
                <a href={siteConfig.socials.linkedin}>
                  linkedin.com/in/isaack-joshua
                </a>
              </p>
            </header>

            <SectionTitle>Profile</SectionTitle>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-300">
              {
                "Machine learning engineer and software developer who builds end-to-end systems, not just models. Work spans ML/AI, backend engineering, cross-platform desktop applications and mobile, with a consistent focus on getting systems into real use — offline and on-device inference, explicit safety boundaries, and modular architecture that survives a second use case. Computer Science graduate of St. Joseph University in Tanzania and machine learning intern at the Emerging Technologies for Healthcare Lab, MUHAS."
              }
            </p>

            <SectionTitle>Experience</SectionTitle>
            {roles.map((role) => (
              <section key={role.title} className="cv-entry mt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-[17px]">{role.title}</h3>
                  <p className="text-[13px] text-neutral-400">{role.period}</p>
                </div>
                <p className="mt-0.5 text-[13px] text-neutral-500">
                  {role.subtitle}
                </p>
                <p className="cv-accent mt-1 text-sm text-accent-300">
                  {role.organisation} &mdash; {role.location}
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-[18px] marker:text-neutral-500">
                  {role.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-sm leading-relaxed text-neutral-300"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[13px] text-neutral-500">
                  {role.stack.join(" · ")}
                </p>
              </section>
            ))}

            <SectionTitle>Selected projects</SectionTitle>
            <div className="mt-4 space-y-4">
              {projects.map((project) => (
                <section key={project.slug} className="cv-entry">
                  <p className="text-sm leading-relaxed text-neutral-300">
                    <strong className="font-medium text-fg">{project.name}</strong>{" "}
                    &mdash; {project.summary}
                  </p>
                  <p className="mt-1 text-[13px] text-neutral-500">
                    {project.stack.join(" · ")}
                    {" | "}
                    <a href={project.github}>
                      {project.github.replace("https://", "")}
                    </a>
                  </p>
                </section>
              ))}
            </div>

            <SectionTitle>Technical skills</SectionTitle>
            <dl className="mt-4">
              {skillGroups.map((group) => (
                <div
                  key={group.slug}
                  className="cv-entry cv-rule flex flex-col gap-1 border-b border-line-soft py-2.5 last:border-b-0 sm:flex-row sm:gap-6"
                >
                  <dt className="w-44 shrink-0 text-[13px] font-medium text-fg">
                    {group.title}
                  </dt>
                  <dd className="text-sm text-neutral-300">
                    {group.skills.join(", ")}
                  </dd>
                </div>
              ))}
            </dl>

            <SectionTitle>Education</SectionTitle>
            <div className="mt-4 space-y-4">
              {education.map((entry) => (
                <section key={entry.qualification} className="cv-entry">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                    <h3 className="text-[17px]">{entry.qualification}</h3>
                    <p className="text-[13px] text-neutral-400">{entry.period}</p>
                  </div>
                  <p className="mt-0.5 text-sm text-neutral-300">
                    {entry.institution}
                    {entry.location ? `, ${entry.location}` : ""}
                    {entry.note ? ` — ${entry.note}` : ""}
                  </p>
                </section>
              ))}
            </div>

            {/*
              * Skipped entirely while the list is empty, so the printed CV never
              * carries a Certifications heading with nothing beneath it.
              */}
            {certifications.length > 0 && (
              <>
                <SectionTitle>Certifications</SectionTitle>
                <div className="mt-4 space-y-4">
                  {certifications.map((entry) => (
                    <section
                      key={`${entry.name}-${entry.issuer}`}
                      className="cv-entry"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                        <h3 className="text-[17px]">{entry.name}</h3>
                        <p className="text-[13px] text-neutral-400">
                          {entry.issued}
                          {entry.expires ? ` — ${entry.expires}` : ""}
                        </p>
                      </div>
                      <p className="mt-0.5 text-sm text-neutral-300">
                        {entry.issuer}
                        {entry.credentialId ? ` — ID ${entry.credentialId}` : ""}
                      </p>
                      {/*
                       * Printed as a readable URL rather than a link: on paper a
                       * hyperlink is invisible, and the whole point of the line
                       * is that someone can go and look the credential up. A
                       * hosted copy is a site-relative path, so it needs the
                       * host bolted on to be typeable from a printed page.
                       */}
                      {(entry.url ?? entry.document) && (
                        <p className="mt-0.5 text-[13px] text-neutral-500">
                          {(entry.url ?? `${siteConfig.url}${entry.document}`)
                            .replace(/^https?:\/\//, "")}
                        </p>
                      )}
                    </section>
                  ))}
                </div>
              </>
            )}

            <SectionTitle>Languages</SectionTitle>
            <dl className="mt-4">
              {languages.map((language) => (
                <div
                  key={language.name}
                  className="cv-entry cv-rule flex gap-6 border-b border-line-soft py-2.5 last:border-b-0"
                >
                  <dt className="w-44 shrink-0 text-[13px] font-medium text-fg">
                    {language.name}
                  </dt>
                  <dd className="text-sm text-neutral-300">{language.level}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </>
  );
}
