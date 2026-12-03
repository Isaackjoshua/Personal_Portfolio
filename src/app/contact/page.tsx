import type { Metadata } from "next";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/ssr";
import { ContactDetails } from "@/components/contact/contact-details";
import { ContactForm } from "@/components/contact/contact-form";
import "@/components/contact/contact.css";
import { Kicker, Page } from "@/components/portfolio/primitives";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site";
import { openGraphImage } from "../shared-metadata";

const description =
  "Get in touch with Isaack Joshua Lukumay about machine learning, backend, desktop, or mobile work — or about anything else worth building.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    ...openGraphImage,
    type: "website",
    url: `${siteConfig.url}/contact`,
    title: "Contact",
    description,
  },
};

export default function ContactPage() {
  return (
    <Page wide>
      <div className="pf-contact-grid">
        <Reveal as="header" className="pf-contact-intro">
          <Kicker>06 — Contact</Kicker>
          <h1>{"Have a project in mind? Let’s talk."}</h1>
          <p className="pf-contact-lede">
            Open to engineering roles, contract work, and collaboration — on
            machine learning systems, backends, or anything that has to run
            somewhere real. I work remotely with teams in any timezone and I am
            open to relocating. Tell me what you are building and I will reply.
          </p>

          <div className="flex flex-wrap gap-2.5">
            <a
              className="btn btn-primary pf-contact-btn max-w-full"
              href={siteConfig.socials.email}
            >
              <EnvelopeSimpleIcon size={16} aria-hidden="true" />
              <span className="min-w-0 truncate">{siteConfig.email}</span>
            </a>
            <a
              className="btn btn-secondary pf-contact-btn"
              href={siteConfig.cv.href}
              download={siteConfig.cv.filename}
            >
              Download CV
            </a>
          </div>

          <div className="pf-contact-links">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noreferrer noopener"
            >
              GitHub ↗
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              LinkedIn ↗
            </a>
          </div>

          <div className="pf-panel pf-whois">
            <span className="text-neutral-500">
              <span className="text-green" aria-hidden>
                $
              </span>{" "}
              whois isaack --availability
            </span>
            <span>
              <span className="pf-whois-key">status</span> ▸{" "}
              <span className="text-green-hi">
                {siteConfig.availability.status.toLowerCase()}
              </span>
            </span>
            <span>
              <span className="pf-whois-key">based</span> ▸{" "}
              {siteConfig.location} · UTC+3
            </span>
            <span>
              <span className="pf-whois-key">remote</span> ▸ worldwide · open to
              relocation
            </span>
            <span>
              <span className="pf-whois-key">languages</span> ▸ English · Swahili
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="pf-contact-aside">
          <ContactForm />
          <ContactDetails />
        </Reveal>
      </div>
    </Page>
  );
}
