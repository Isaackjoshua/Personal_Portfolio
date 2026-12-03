import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  EnvelopeSimpleIcon,
} from "@phosphor-icons/react/ssr";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";
import {
  featuredProject,
  postTagOverrides,
  projects,
  roles,
  skillGroups,
  type Chip,
  type HomeProject,
} from "./content";
import { Certificates } from "./certificates";
import { GlowTracker } from "./glow-tracker";
import { PortfolioHeader } from "./header";
import { HeroScene } from "./hero-scene";
import { TechIcon } from "./icons";
import { InlineScript } from "./inline-script";
import { NeuralNet } from "./neural-net";
import { themeScript } from "./theme";
import "./portfolio.css";

const Arrow = () => <ArrowUpRightIcon size={14} aria-hidden="true" />;

function Kicker({ children }: { children: ReactNode }) {
  return (
    <span className="card-kicker pf-kicker">
      <span className="pf-metal-bar" />
      {children}
    </span>
  );
}

function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="pf-head">
      <Kicker>{kicker}</Kicker>
      <h2 className="pf-h2">{title}</h2>
    </div>
  );
}

function Chips({ items }: { items: Chip[] }) {
  return (
    <div className="pf-chips">
      {items.map((chip) => (
        <span key={chip.label} className="pf-chip">
          <TechIcon name={chip.icon} size={11} />
          {chip.label}
        </span>
      ))}
    </div>
  );
}

function Status({ status }: { status: HomeProject["status"] }) {
  return (
    <span className="pf-status">
      <span
        className={`pf-dot ${status === "In development" ? "pf-dot-warm" : "pf-dot-green"}`}
      />
      {status}
    </span>
  );
}

function ProjectLinks({ project, className }: { project: HomeProject; className?: string }) {
  return (
    <div className={`pf-link-row ${className ?? ""}`}>
      <Link href={`/projects/${project.slug}`} className="pf-link">
        Case study <Arrow />
      </Link>
      <a href={project.github} className="pf-link">
        GitHub <Arrow />
      </a>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="pf-hero" data-screen-label="Hero">
      <HeroScene />
      <div className="pf-hero-copy">
        <span className="card-kicker" style={{ fontSize: 12 }}>
          {siteConfig.availability.status} · {siteConfig.availability.short}
        </span>
        <h1>{siteConfig.name}</h1>
        <p className="pf-hero-lede">
          I build AI systems that ship — not just score. The model, the backend that serves it,
          and the desktop or mobile app someone actually opens.
        </p>
        <div className="pf-hero-hint">
          <span className="pf-dot" style={{ background: "var(--color-accent)" }} />
          Throw the badge, click it to flip
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="pf-section" data-screen-label="01 About">
      <div className="pf-col">
        <SectionHead kicker="01 — About" title="Engineering, end to end" />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            fontSize: 17,
            lineHeight: 1.65,
            color: "var(--color-neutral-300)",
          }}
        >
          <p>
            I work across models, backends, desktop and mobile — PyTorch through to ONNX, an API
            in front of it, then a Flutter build on a phone or an Electron app on a desktop.
            Projects tend to break at the seams between those layers, so I make a point of being
            useful on both sides of every seam.
          </p>
          <p>
            I optimise for deployment, not the leaderboard. The constraints go in first: run
            offline, fit the device, fail in a way a person can read, and stay simple enough for
            someone else to maintain. Since March 2025 I&apos;ve been learning that the hard way
            at the ETH Lab, MUHAS — where clinics lose connectivity and every prediction has to
            be explainable to the clinician reading it.
          </p>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const f = featuredProject;
  return (
    <section id="projects" className="pf-section" data-screen-label="02 Projects">
      <GlowTracker />
      <div className="pf-col">
        <SectionHead kicker="02 — Projects" title="Systems built to run, not to demo" />
        <p className="pf-intro">
          Five systems across ML, backend, desktop and mobile — each built to run somewhere
          real: offline on an Android phone, on a Linux VPS behind nginx, or on a laptop with no
          network at all.
        </p>

        <article data-glow="1" className="pf-card pf-featured">
          <div className="pf-featured-body">
            <span className="pf-hairline" />
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
              <span className="pf-pill">{f.number} · FEATURED</span>
              <Status status={f.status} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span className="card-kicker">{f.kicker}</span>
              <h3>{f.name}</h3>
            </div>
            <p className="pf-featured-desc">{f.description}</p>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {f.facts.map((fact) => (
                <div key={fact.key} className="pf-fact">
                  <span className="pf-fact-key">{fact.key}</span>
                  <span className="pf-fact-value">{fact.value}</span>
                </div>
              ))}
            </div>
            <Chips items={f.chips} />
            <ProjectLinks project={f} />
          </div>
          <div className="pf-featured-shot">
            {f.image && (
              <Image
                src={f.image}
                alt={`${f.name} screenshot`}
                fill
                sizes="(min-width: 760px) 380px, 100vw"
                className="pf-shot-img"
              />
            )}
          </div>
        </article>

        <div className="pf-grid">
          {projects.map((project) => (
            <article key={project.slug} data-glow="1" className="pf-card">
              <div className="pf-card-media">
                {project.image && (
                  <Image
                    src={project.image}
                    alt={`${project.name} screenshot`}
                    fill
                    sizes="(min-width: 760px) 372px, 100vw"
                    className="pf-shot-img"
                  />
                )}
                <span className="pf-card-num">{project.number}</span>
              </div>
              <div className="pf-card-body">
                <div className="pf-card-meta">
                  <span className="card-kicker">{project.kicker}</span>
                  <Status status={project.status} />
                </div>
                <h4>{project.name}</h4>
                <p className="pf-card-desc">{project.description}</p>
                <Chips items={project.chips} />
                <ProjectLinks project={project} className="pf-card-links" />
              </div>
            </article>
          ))}
        </div>

        <a
          href={siteConfig.socials.github}
          className="btn btn-secondary"
          style={{ alignSelf: "flex-start" }}
        >
          More projects on GitHub <Arrow />
        </a>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="pf-section" data-screen-label="03 Experience">
      <div className="pf-col" style={{ gap: 44 }}>
        <SectionHead kicker="03 — Experience" title="Where the models ship" />

        {roles.map((role) => (
          <div key={role.title} className="pf-panel pf-green-hover pf-role">
            <span className="pf-hairline" />
            <div className="pf-role-when">
              <span>{role.period}</span>
              <span className="pf-status">
                <span className="pf-dot pf-dot-green" />
                Current
              </span>
            </div>
            <div className="pf-role-body">
              <h4>{role.title}</h4>
              <span className="pf-role-org">{role.org}</span>
              <ul>
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <Chips items={role.chips} />
            </div>
          </div>
        ))}

        <div id="certifications" className="pf-edu">
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span className="card-kicker">Education, certifications &amp; training</span>
            <h3>The formal track behind the work</h3>
          </div>
          <div className="pf-panel pf-green-hover pf-degree">
            <span className="pf-hairline" />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span className="pf-eyebrow">Degree · 2023 — 2026</span>
              <span style={{ fontSize: 19, fontWeight: 500, lineHeight: 1.25 }}>
                BSc (Hons) Computer Science
              </span>
              <span style={{ fontSize: 13, color: "var(--color-neutral-400)" }}>
                St. Joseph University in Tanzania
              </span>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <div className="pf-stat">
                <span>4.6 / 5.0</span>
                <span>CGPA</span>
              </div>
              <div className="pf-stat">
                <span>First Class</span>
                <span>Honours</span>
              </div>
            </div>
          </div>
          <Certificates />
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="stack" className="pf-section" data-screen-label="04 Skills">
      <div className="pf-col">
        <SectionHead kicker="04 — Skills" title="Trained, served, shipped" />
        <div className="pf-skills">
          {skillGroups.map((group, g) => (
            <div key={group.label} className="pf-skill-row">
              <span>{group.label}</span>
              <div className="pf-chips">
                {group.items.map((item, i) => (
                  <span
                    key={item.label}
                    className={`tag ${g < 2 && i < 3 ? "tag-accent" : "tag-neutral"}`}
                  >
                    <TechIcon name={item.icon} size={13} />
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Blog() {
  const posts = getAllPosts().slice(0, 3);
  return (
    <section id="writing" className="pf-section" data-screen-label="05 Blog">
      <div className="pf-col">
        <SectionHead kicker="05 — Blog" title="Notes from the build" />
        <div className="pf-posts">
          {posts.map((post, i) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="pf-post">
              <span className={`tag ${i === 0 ? "tag-accent" : "tag-neutral"}`}>
                {postTagOverrides[post.slug] ?? post.tags[0]}
              </span>
              <span className="pf-post-text">
                <span>{post.title}</span>
                <span>
                  {post.date.replaceAll("-", ".")} · {post.readingTime}
                </span>
              </span>
              <span className="pf-post-arrow">
                <Arrow />
              </span>
            </Link>
          ))}
        </div>
        <Link href="/blog" className="btn btn-secondary" style={{ alignSelf: "flex-start" }}>
          All posts <Arrow />
        </Link>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="pf-section pf-contact" data-screen-label="06 Contact">
      <div className="pf-col">
        <Kicker>06 — Contact</Kicker>
        <h2>Have something that needs to work in production?</h2>
        <p className="pf-contact-lede">
          I’m available for work — machine learning, backend, or the stretch between the two.
          Tell me the constraint you’re building against and I’ll tell you straight whether
          I’m the right person for it.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <a className="btn btn-primary pf-contact-btn" href={siteConfig.socials.email}>
            <EnvelopeSimpleIcon size={16} aria-hidden="true" />
            {siteConfig.email}
          </a>
          <a className="btn btn-secondary pf-contact-btn" href={siteConfig.cv.href}>
            Download CV
          </a>
        </div>
        <div className="pf-contact-links">
          <a href={siteConfig.socials.github}>GitHub ↗</a>
          <a href={siteConfig.socials.linkedin}>LinkedIn ↗</a>
          <a href={siteConfig.url}>isaackjoshua.com ↗</a>
        </div>
        <div className="pf-panel pf-whois">
          <span style={{ color: "var(--color-neutral-500)" }}>
            <span style={{ color: "var(--green)" }}>$</span> whois isaack --availability
          </span>
          <span>
            <span className="pf-whois-key">status</span> ▸{" "}
            <span style={{ color: "var(--green-hi)" }}>available for work</span>
          </span>
          <span>
            <span className="pf-whois-key">based</span> ▸ Dar es Salaam, Tanzania · UTC+3
          </span>
          <span>
            <span className="pf-whois-key">remote</span> ▸ worldwide · open to relocation
          </span>
          <span>
            <span className="pf-whois-key">languages</span> ▸ English · Swahili
          </span>
        </div>
      </div>
      <footer className="pf-footer">
        <span>© 2026 {siteConfig.name} · Dar es Salaam</span>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            className="pf-dot"
            style={{ background: "var(--green)", boxShadow: "0 0 6px var(--green)" }}
          />
          Every section lives on a neuron somewhere in the net.
        </span>
      </footer>
    </section>
  );
}

/** The home page: hero, six sections over a scroll-driven 3D neural network. */
export function Portfolio() {
  return (
    <div className="pf">
      <InlineScript html={themeScript} />
      <NeuralNet />
      <PortfolioHeader />
      <div className="pf-main">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Blog />
        <Contact />
      </div>
    </div>
  );
}
