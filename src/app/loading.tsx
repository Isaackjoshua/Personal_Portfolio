/**
 * Route-level loading state: a quiet skeleton of an inner page's opening
 * (kicker, heading, lede) in design tokens, with the brushed-green bar pulsing.
 */
export default function Loading() {
  return (
    <div className="pf-page">
      <div className="pf-page-col" role="status">
        <span className="sr-only">Loading</span>
        <div aria-hidden className="flex flex-col gap-4 motion-safe:animate-pulse">
          <span className="flex items-center gap-2.5">
            <span className="pf-metal-bar" />
            <span className="h-2.5 w-28 rounded-full bg-line" />
          </span>
          <span className="h-11 w-full max-w-[34rem] rounded-lg bg-line sm:h-14" />
          <span className="mt-2 h-3 w-full max-w-[40rem] rounded-full bg-line-soft" />
          <span className="h-3 w-5/6 max-w-[34rem] rounded-full bg-line-soft" />
          <span className="h-3 w-2/3 max-w-[26rem] rounded-full bg-line-soft" />
        </div>
      </div>
    </div>
  );
}
