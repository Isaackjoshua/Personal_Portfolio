import { cn, formatDateStamp } from "@/lib/utils";

/** "YYYY.MM.DD · N min read · Author" in neutral-500. */
export function PostMeta({
  date,
  readingTime,
  author,
  className,
}: {
  date: string;
  readingTime: string;
  author?: string;
  className?: string;
}) {
  return (
    <p className={cn("text-[13px] text-neutral-500", className)}>
      <time dateTime={date}>{formatDateStamp(date)}</time>
      {" · "}
      {readingTime}
      {author && (
        <>
          {" · "}
          {author}
        </>
      )}
    </p>
  );
}
