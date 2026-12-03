import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Page, PageIntro } from "@/components/portfolio/primitives";

export const metadata: Metadata = {
  title: "404",
  description: "That page does not exist.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Page>
      <div className="flex min-h-[52dvh] flex-col justify-center gap-8">
        <PageIntro
          kicker="404 — Not found"
          title="Page not found"
          lede="That route does not exist. It may have moved, or it may never have been here. The home page and the project list are good places to pick the thread back up."
        />

        <div className="flex flex-wrap items-center gap-2.5">
          <ButtonLink href="/" variant="primary" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href="/projects" variant="secondary" size="lg">
            View projects
          </ButtonLink>
        </div>
      </div>
    </Page>
  );
}
