import Link from "next/link";
import { navItems, siteConfig } from "@/lib/site";

/** Footer for the inner pages. The home page ends on its own Contact footer. */
export function SiteFooter() {
  return (
    <footer className="pf-site-footer">
      <div className="pf-site-footer-top">
        <div className="pf-site-footer-brand">
          <Link href="/" className="pf-brand">
            {siteConfig.name}
          </Link>
          <p>{siteConfig.role} · {siteConfig.availability.short}</p>
        </div>
        <nav aria-label="Footer" className="pf-site-footer-nav">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="pf-site-footer-nav">
          <a href={siteConfig.socials.github}>GitHub ↗</a>
          <a href={siteConfig.socials.linkedin}>LinkedIn ↗</a>
          <a href={siteConfig.socials.email}>Email ↗</a>
        </div>
      </div>
      <div className="pf-footer">
        <span>© 2026 {siteConfig.name} · Dar es Salaam</span>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            className="pf-dot"
            style={{ background: "var(--green)", boxShadow: "0 0 6px var(--green)" }}
          />
          Every section lives on a neuron somewhere in the net.
        </span>
      </div>
    </footer>
  );
}
