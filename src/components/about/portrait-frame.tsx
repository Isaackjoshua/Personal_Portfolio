/**
 * Headshot for the About page, in the design's photo window: radius 8 with a
 * 2px light-green ring (styles in ./about.css).
 *
 * The source file is `public/isaack.jpg` (1080×1296, exactly 4:5), so the
 * frame shows the whole photo with nothing cropped away. To replace it, drop a
 * new file at the same path — keep it portrait at 4:5, at least ~1000px wide.
 */

import Image from "next/image";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import "./about.css";

export function PortraitFrame({ className }: { className?: string }) {
  return (
    <figure className={cn("flex flex-col gap-4", className)}>
      <div className="about-portrait">
        <Image
          src="/isaack.jpg"
          alt={`${siteConfig.name}, ${siteConfig.role}`}
          fill
          sizes="(min-width: 1024px) 340px, (min-width: 640px) 380px, 90vw"
          priority
        />
      </div>

      <figcaption className="flex flex-col gap-0.5">
        <span className="text-[15px] font-medium text-fg">{siteConfig.name}</span>
        <span className="text-[13px] text-faint">
          {siteConfig.role} &middot; {siteConfig.location}
        </span>
      </figcaption>
    </figure>
  );
}
