import type { ReactNode } from "react";
import {
  EnvelopeSimpleIcon,
  MapPinIcon,
  PhoneIcon,
} from "@phosphor-icons/react/ssr";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type Detail = {
  label: string;
  value: string;
  href?: string;
  icon: ReactNode;
};

const details: Detail[] = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: <EnvelopeSimpleIcon size={16} aria-hidden="true" />,
  },
  {
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phoneHref}`,
    icon: <PhoneIcon size={16} aria-hidden="true" />,
  },
  {
    label: "Location",
    value: `${siteConfig.location} · EAT (UTC+3)`,
    icon: <MapPinIcon size={16} aria-hidden="true" />,
  },
];

/** "Direct" panel: email, phone and location, plus the response-time note. */
export function ContactDetails({ className }: { className?: string }) {
  return (
    <section
      aria-labelledby="contact-direct"
      className={cn("pf-panel p-5 sm:p-6", className)}
    >
      <span className="pf-hairline" aria-hidden />
      <h2 id="contact-direct" className="pf-form-title">
        Direct
      </h2>

      <ul className="mt-3">
        {details.map(({ label, value, href, icon }) => (
          <li key={label} className="pf-direct-row">
            <span className="pf-direct-icon">{icon}</span>
            <span className="min-w-0">
              <span className="pf-direct-label">{label}</span>
              {href ? (
                <a href={href} className="pf-direct-value">
                  {value}
                </a>
              ) : (
                <span className="pf-direct-value">{value}</span>
              )}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-sm leading-relaxed text-neutral-400">
        Messages land in my inbox directly. I read everything and reply to
        anything with a real question in it — usually within a couple of days.
      </p>
    </section>
  );
}
