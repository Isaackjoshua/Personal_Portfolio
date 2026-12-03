import { cn } from "@/lib/utils";

/**
 * Static terminal chrome. Used instead of stock imagery to give a section
 * visual texture without pretending to be a live shell.
 */
export function TerminalWindow({
  title = "bash",
  command,
  output,
  className,
}: {
  title?: string;
  command: string;
  output: string[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "pf-panel text-[13px]",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-line-soft px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
        </span>
        <span className="ml-1 truncate text-[0.6875rem] tracking-wide text-faint">
          {title}
        </span>
      </div>

      <div className="overflow-x-auto px-4 py-4 leading-relaxed">
        <p className="flex gap-2 whitespace-pre">
          <span className="shrink-0 text-green" aria-hidden>
            $
          </span>
          <span className="text-neutral-500">{command}</span>
        </p>
        <div className="mt-2.5 space-y-1 whitespace-pre text-neutral-300">
          {output.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
