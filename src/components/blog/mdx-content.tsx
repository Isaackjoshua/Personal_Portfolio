import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode, {
  type Options as PrettyCodeOptions,
} from "rehype-pretty-code";

const prettyCodeOptions: PrettyCodeOptions = {
  // Both themes are emitted as CSS variables (--shiki-dark / --shiki-light) on
  // every token; globals.css picks one from html[data-theme].
  theme: { dark: "github-dark-default", light: "github-light-default" },
  // globals.css owns the surface colour so code blocks match the site.
  keepBackground: false,
  // Block only — a bare string here would also highlight inline code, which
  // wraps every `snippet` in figure markup and breaks it out of the sentence.
  defaultLang: { block: "ts" },
};

/**
 * Callout used from MDX for asides. Everything referenced from a post must
 * exist in the `components` map below.
 */
function Callout({
  children,
  type = "note",
}: {
  children: ReactNode;
  type?: "note" | "warning";
}) {
  const warning = type === "warning";

  return (
    <aside className="not-prose pf-panel my-8 px-6 pt-6 pb-5 text-[15px] leading-relaxed text-neutral-300 [&>p+p]:mt-3">
      <span aria-hidden className="pf-hairline" />
      <p className="mb-2.5 flex items-center gap-2 text-xs text-neutral-500">
        <span
          aria-hidden
          className={`pf-dot ${warning ? "pf-dot-warm" : "pf-dot-green"}`}
        />
        {warning ? "Careful" : "Note"}
      </p>
      {children}
    </aside>
  );
}

function Anchor({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  const external = /^https?:/.test(href);

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
      {...props}
    />
  );
}

// Headings, rules and the rest are styled by .prose-terminal in globals.css.
const components = {
  a: Anchor,
  Callout,
};

export async function MdxContent({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{
        // Frontmatter is stripped in lib/blog.ts before it reaches here.
        parseFrontmatter: false,
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          // rehype-slug gives every heading an id for deep linking. An
          // autolink plugin on top of it would wrap headings in anchors, which
          // renders them as links and fights the type treatment.
          rehypePlugins: [rehypeSlug, [rehypePrettyCode, prettyCodeOptions]],
        },
      }}
    />
  );
}
