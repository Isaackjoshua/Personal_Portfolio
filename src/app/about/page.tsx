import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, DownloadSimpleIcon } from "@phosphor-icons/react/ssr";
import { PortraitFrame } from "@/components/about/portrait-frame";
import { Principles } from "@/components/about/principles";
import { QuickFacts } from "@/components/about/quick-facts";
import { Page, PageIntro, SectionHead } from "@/components/portfolio/primitives";
import { ButtonLink, buttonClasses } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { languages, siteConfig } from "@/lib/site";
import { roles } from "@/lib/data/experience";
import { jsonLd } from "@/lib/utils";
import { openGraphImage } from "../shared-metadata";

const description =
  "ML engineer in Dar es Salaam, open to remote work and relocation. ML intern at the ETH Lab, MUHAS, building AI systems that run offline and in production.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    ...openGraphImage,
    title: `About — ${siteConfig.name}`,
    description,
    url: "/about",
    type: "profile",
  },
};

/**
 * The homepage carries a `Person`; this is the page that actually evidences it
 * — the role, the employer, the degree, the languages. `ProfilePage` is the
 * type search engines and answer engines expect for "this page is about a
 * person", and it names `mainEntity` so the two descriptions of the same human
 * are linked rather than competing.
 *
 * `@id` is the homepage Person's URL, which is how a crawler knows these are
 * one identity across two pages instead of two people who share a name.
 */
const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.email,
    sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dar es Salaam",
      addressCountry: "TZ",
    },
    knowsLanguage: languages.map((language) => language.name),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "St. Joseph University in Tanzania",
    },
    worksFor: roles
      .filter((role) => role.current)
      .map((role) => ({ "@type": "Organization", name: role.organisation })),
  },
};

const inlineLink =
  "font-medium underline decoration-accent/40 decoration-1 underline-offset-[3px] transition-colors duration-200 hover:decoration-accent";

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(profileJsonLd) }}
      />
      <Page wide>
        {/* 01 — the home page's About, expanded: the 760px prose column with
            the photo window and quick facts beside it. */}
        <div className="grid gap-14 lg:grid-cols-[minmax(0,760px)_minmax(0,340px)] lg:justify-between lg:gap-16">
          <div className="flex min-w-0 flex-col gap-10">
            <PageIntro
              kicker="01 — About"
              title="Engineering, end to end"
              lede="I work across models, backends, desktop and mobile — and I care most about the part everyone skips: getting the thing to run somewhere real, on the hardware that is actually available."
            />

            <Reveal className="flex flex-col gap-5 text-base leading-[1.7] text-neutral-300 sm:text-[17px]">
              <p>
                I build systems end to end. That means the model, the service
                that carries it, and the interface someone actually opens —
                PyTorch through to ONNX, an API in front of it, then a Flutter
                build on a phone or an Electron app on a desktop. Projects tend
                to break at the seams between those layers, so I made a point of
                being useful on both sides of every seam.
              </p>
              <p>
                What I optimise for is deployment, not the leaderboard. A model
                that needs a stable connection, a spare GPU and its author in
                the room has not really shipped. So the constraints go in first:
                run offline, fit the device, fail in a way a person can read,
                and stay simple enough for someone else to maintain.
              </p>
              <p>
                I am a BSc Computer Science graduate of St. Joseph University in
                Tanzania. The degree gave me the fundamentals. The rest came
                from building things that had to survive being used by someone
                who did not write them.
              </p>
              <p>
                Since March 2025 I have been a machine learning intern at the
                Emerging Technologies for Healthcare (ETH) Lab at Muhimbili
                University of Health and Allied Sciences, here in Dar es Salaam.
                Healthcare is an unforgiving place to learn deployment: clinics
                lose connectivity, a prediction has to be explainable to the
                clinician reading it, and data arrives from several institutions
                in several shapes. The{" "}
                <Link href="/experience" className={inlineLink}>
                  work there
                </Link>{" "}
                covers imaging classifiers, explainability, and the
                preprocessing pipelines underneath them.
              </p>
              <p>
                Outside the lab the problems look nothing like that, which is
                the point. My own{" "}
                <Link href="/projects" className={inlineLink}>
                  projects
                </Link>{" "}
                include a desktop tutor that runs on whichever model you bring
                it — hosted or local — and an agent that diagnoses a broken
                machine and knows exactly where to stop and hand over to a
                person. Different domains, same question every time: what
                happens to this once it leaves my machine?
              </p>
              <p>
                I work from Dar es Salaam, in English and Swahili. I work
                remotely with teams in any timezone, and I am open to
                relocating for the right role. The problems that interest me
                are the ones where the constraint is the interesting part —
                small hardware, no network, a decision that has to be
                defensible to whoever it lands on.
              </p>
            </Reveal>
          </div>

          <Reveal
            from="right"
            delay={0.08}
            className="flex w-full max-w-[380px] flex-col gap-8 lg:sticky lg:top-28 lg:max-w-none lg:self-start"
          >
            <PortraitFrame />
            <QuickFacts />
          </Reveal>
        </div>

        <Principles className="mt-20 sm:mt-28" />

        {/* 03 — the CV and contact hand-off. */}
        <Reveal className="mt-20 max-w-[760px] sm:mt-28">
          <section className="pf-panel flex flex-col gap-6 px-6 pt-9 pb-7 sm:px-9">
            <span className="pf-hairline" aria-hidden />
            <SectionHead kicker="The short version" title="Everything above, on one page" />
            <p className="text-[15px] leading-[1.65] text-neutral-300 sm:text-base">
              The CV covers the same ground in a single sheet — the degree,
              the internship, the stack. If you would rather just ask, the
              contact page reaches me directly.
            </p>
            <div className="flex flex-col gap-3 xs:flex-row xs:flex-wrap xs:items-center">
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
            <p className="text-xs break-all text-faint">
              PDF &middot; {siteConfig.cv.filename}
            </p>
          </section>
        </Reveal>
      </Page>
    </>
  );
}
