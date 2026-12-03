import type { Education } from "@/lib/data/experience";
import "./experience.css";

/**
 * Splits a note such as "First Class · CGPA 4.6 / 5.0" into the amber stat
 * tiles of the design: a numeric part becomes value + label ("4.6 / 5.0" /
 * "CGPA"), a plain one is the value with a descriptive label under it.
 */
function toStats(item: Education) {
  if (!item.note) return [];
  return item.note.split("·").map((raw) => {
    const part = raw.trim();
    const numeric = /^([A-Za-z][\w.-]*)\s+(\d.*)$/.exec(part);
    if (numeric) return { value: numeric[2], label: numeric[1] };
    return {
      value: part,
      label: /\(hons\)/i.test(item.qualification) ? "Honours" : "Award",
    };
  });
}

/** Degree cards: amber kicker, qualification, institution, amber stat tiles. */
export function EducationList({ items }: { items: Education[] }) {
  return (
    <ul className="xp-stack">
      {items.map((item) => {
        const stats = toStats(item);
        return (
          <li
            key={`${item.qualification}-${item.period}`}
            className="pf-panel pf-green-hover pf-degree"
          >
            <span className="pf-hairline" aria-hidden />
            <div className="flex flex-col gap-1.5">
              <span className="pf-eyebrow">Degree · {item.period}</span>
              <h3 className="xp-degree-title">{item.qualification}</h3>
              <span className="text-[13px] text-neutral-400">
                {item.institution}
                {item.location ? `, ${item.location}` : ""}
              </span>
            </div>
            {stats.length > 0 && (
              <div className="flex flex-wrap gap-2.5">
                {stats.map((stat) => (
                  <div key={stat.label} className="pf-stat">
                    <span>{stat.value}</span>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
