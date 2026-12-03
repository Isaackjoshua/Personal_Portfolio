import { skillGroups as iconGroups } from "@/components/portfolio/content";
import { TechIcon, type IconName } from "@/components/portfolio/icons";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { skillGroups } from "@/lib/data/skills";
import { cn } from "@/lib/utils";

/**
 * Icon for each skill, taken from the home page's Skills section so the two
 * pages always show the same mark beside the same tool. This page keeps its own
 * data (order, titles, one-line blurbs); only the icons are shared.
 */
const iconFor = new Map<string, IconName>(
  iconGroups.flatMap((group) => group.items.map((item) => [item.label, item.icon] as const)),
);

/**
 * The capability groups as the design's "04 Skills" rows: a 170px label beside
 * wrapping tags, an icon before every tag. The first three tags of the first
 * two groups are accented, the rest neutral — the same rhythm as the home page.
 */
export function SkillGrid() {
  return (
    <RevealGroup as="ul" stagger={0.05} className="pf-skills gap-0">
      {skillGroups.map((group, g) => (
        <RevealItem
          key={group.slug}
          as="li"
          className="pf-skill-row border-t border-line-soft py-6 max-sm:grid-cols-1 last:border-b"
        >
          <h2 className="pt-[3px] text-sm font-normal tracking-normal text-muted">
            {group.title}
          </h2>

          <div className="flex min-w-0 flex-col gap-3">
            <p className="text-sm leading-relaxed text-neutral-300">{group.blurb}</p>
            <div className="pf-chips">
              {group.skills.map((skill, i) => {
                const icon = iconFor.get(skill);
                return (
                  <span
                    key={skill}
                    className={cn(
                      "tag max-w-full whitespace-normal",
                      g < 2 && i < 3 ? "tag-accent" : "tag-neutral",
                    )}
                  >
                    {icon && <TechIcon name={icon} size={13} />}
                    {skill}
                  </span>
                );
              })}
            </div>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
