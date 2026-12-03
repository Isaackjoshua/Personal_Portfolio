export const siteConfig = {
  name: "Isaack Joshua Lukumay",
  shortName: "Isaack Joshua",
  monogram: "IJL",
  role: "Machine Learning & Backend Engineer",
  tagline: "I build AI systems that ship — not just score.",
  description:
    "Machine learning engineer and software developer based in Dar es Salaam, available for remote work worldwide and open to relocation. I build end-to-end AI systems — offline inference, agentic tooling, and the backends that carry them into production.",
  /**
   * Canonical origin. Feeds `metadataBase`, canonical links, Open Graph URLs,
   * sitemap.xml and robots.txt, so it must match the domain visitors actually
   * land on. The fallback is the production domain; override it per-environment
   * with NEXT_PUBLIC_SITE_URL (no trailing slash).
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://isaackjoshua.com",
  location: "Dar es Salaam, Tanzania",
  /**
   * Where he can work, as opposed to where he is. Recruiters scanning the site
   * need this as early as the hero, so it lives beside the location rather
   * than being buried in prose.
   */
  availability: {
    status: "Open to work",
    /** Tight spaces — pills, terminal lines, meta rows. */
    short: "Remote or relocating",
    /** Full sentence for prose and meta descriptions. */
    long: "Available for remote work worldwide and open to relocation.",
  },
  email: "isaackjoshua23@gmail.com",
  phone: "+255 761 638 781",
  phoneHref: "+255761638781",
  cv: {
    href: "/Isaack_Joshua_Lukumay_CV.pdf",
    filename: "Isaack_Joshua_Lukumay_CV.pdf",
  },
  socials: {
    github: "https://github.com/Isaackjoshua",
    linkedin: "https://linkedin.com/in/isaack-joshua",
    email: "mailto:isaackjoshua23@gmail.com",
  },
} as const;

export type NavItem = {
  href: string;
  label: string;
};

export const navItems: NavItem[] = [
  // The site is one page: every link is a section of the home page. Only the
  // blog and the project case studies open pages of their own.
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#stack", label: "Skills" },
  { href: "/#writing", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export const languages = [
  { name: "English", level: "Professional working proficiency" },
  { name: "Swahili", level: "Native" },
] as const;
