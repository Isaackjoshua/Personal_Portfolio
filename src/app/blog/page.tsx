import type { Metadata } from "next";
import { PostList } from "@/components/blog/post-list";
import { TagFilter } from "@/components/blog/tag-filter";
import { Page, PageIntro } from "@/components/portfolio/primitives";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";
import { openGraphImage } from "../shared-metadata";

const description =
  "Notes on machine learning engineering, deployment, and the parts of a system that decide whether a model ever reaches anyone.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    ...openGraphImage,
    type: "website",
    url: `${siteConfig.url}/blog`,
    title: "Blog",
    description,
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <Page>
      <PageIntro
        kicker="05 — Blog"
        title="Writing"
        lede="Notes on the engineering around machine learning — export paths, deployment constraints, agent architecture, and the decisions that get made long before the model does anything useful."
      />

      <TagFilter />

      {posts.length === 0 ? (
        <div className="pf-panel p-8">
          <span aria-hidden className="pf-hairline" />
          <p className="text-[15px] text-neutral-300">
            Nothing published yet. The first post is being written.
          </p>
        </div>
      ) : (
        <PostList posts={posts} />
      )}
    </Page>
  );
}
