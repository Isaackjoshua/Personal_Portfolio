import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Base surface (.pf-panel). `interactive` adds the green-metal hover used on
 * the certificate and role cards.
 */
export function Card({
  children,
  className,
  interactive = false,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={cn(
        // The design's panel; interactive ones take the green-metal hover.
        "pf-panel",
        interactive && "group pf-green-hover",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Decorative corner ticks — the technical detail that reads as "terminal". */
export function CornerTicks({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("pointer-events-none", className)}>
      <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-accent/0 transition-colors duration-300 group-hover:border-accent/60" />
      <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-accent/0 transition-colors duration-300 group-hover:border-accent/60" />
      <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-accent/0 transition-colors duration-300 group-hover:border-accent/60" />
      <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-accent/0 transition-colors duration-300 group-hover:border-accent/60" />
    </span>
  );
}
