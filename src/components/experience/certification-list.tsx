import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { certificates as previewable } from "@/components/portfolio/content";
import type { Certification } from "@/lib/data/experience";
import "./experience.css";

/**
 * Certifications that the home page's <Certificates /> grid (with its image
 * pop-up) does not carry. Matched on the hosted PDF or the name, so an entry
 * only shows here once — normally this returns nothing.
 */
export function certificationsWithoutPreview(items: Certification[]) {
  return items.filter(
    (item) =>
      !previewable.some(
        (cert) =>
          (item.document && cert.pdf === item.document) ||
          cert.title.toLowerCase().includes(item.name.toLowerCase()),
      ),
  );
}

/**
 * The same card as the certificate grid, minus the pop-up: the issuer's
 * verification page wins when there is one (it proves the credential), a
 * hosted copy is the fallback (it only shows it).
 */
export function CertificationList({ items }: { items: Certification[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="pf-certs">
      {items.map((item) => {
        const link = item.url
          ? { href: item.url, label: "Verify", sr: "verify with the issuer, opens in a new tab" }
          : item.document
            ? { href: item.document, label: "View", sr: "view the certificate, PDF, opens in a new tab" }
            : null;

        return (
          <li
            key={`${item.name}-${item.issuer}`}
            className="pf-panel pf-green-hover pf-cert xp-cert"
          >
            <span className="pf-hairline" aria-hidden />
            <span className="pf-eyebrow">{item.issuer}</span>
            <h4 className="pf-cert-title">
              {link ? (
                <a href={link.href} target="_blank" rel="noreferrer noopener">
                  {item.name}
                  <span className="sr-only"> ({link.sr})</span>
                </a>
              ) : (
                item.name
              )}
            </h4>
            <span className="pf-cert-foot">
              {item.issued}
              {item.expires ? ` — ${item.expires}` : ""}
              {link ? (
                <span aria-hidden>
                  {link.label} <ArrowUpRightIcon size={14} />
                </span>
              ) : (
                item.credentialId && <span>ID {item.credentialId}</span>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
