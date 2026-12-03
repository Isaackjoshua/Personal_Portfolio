import { Chips, Status, type Chip } from "@/components/portfolio/primitives";
import type { IconName } from "@/components/portfolio/icons";
import type { Role } from "@/lib/data/experience";
import "./experience.css";

/**
 * Monochrome icons for the stack chips. Keyed on the labels used in
 * src/lib/data/experience.ts; a label with no entry renders as a plain chip.
 */
const stackIcons: Record<string, IconName> = {
  PyTorch: "pytorch",
  ONNX: "onnx",
  Flutter: "flutter",
  "Grad-CAM": "eye",
  "Transfer learning": "arrows-left-right",
  "Medical imaging": "image",
  FastAPI: "fastapi",
  React: "react",
  PostgreSQL: "postgresql",
  Supabase: "supabase",
  Vercel: "vercel",
  "Node.js": "nodedotjs",
  Prisma: "prisma",
  Twilio: "phone",
  Infobip: "chat-text",
};

const toChips = (stack: string[]): Chip[] =>
  stack.map((label) => ({ label, icon: stackIcons[label] }));

/**
 * Role cards, as on the home page's "03 Experience": a 150px column for the
 * period and status, the role itself beside it.
 */
export function Timeline({ roles }: { roles: Role[] }) {
  return (
    <ol className="xp-roles">
      {roles.map((role) => (
        <li
          key={`${role.title}-${role.period}`}
          className="pf-panel pf-green-hover pf-role xp-role"
        >
          <span className="pf-hairline" aria-hidden />
          <div className="pf-role-when">
            <span>{role.period}</span>
            {role.current && <Status>Current</Status>}
          </div>

          <div className="pf-role-body">
            <h3 className="xp-role-title">{role.title}</h3>
            <span className="pf-role-org">{role.organisation}</span>
            <span className="xp-role-meta">
              {role.subtitle} · {role.location}
            </span>

            <p className="xp-role-summary">{role.summary}</p>

            {role.highlights.length > 0 && (
              <ul aria-label={`Selected work, ${role.title}`}>
                {role.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}

            <Chips items={toChips(role.stack)} />
          </div>
        </li>
      ))}
    </ol>
  );
}
