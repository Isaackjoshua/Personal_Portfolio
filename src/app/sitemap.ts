import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { projects } from "@/lib/data/projects";
import { siteConfig } from "@/lib/site";

type SitemapEntry = MetadataRoute.Sitemap[number];

const origin = siteConfig.url.replace(/\/+$/, "");

const url = (path: string) => `${origin}${path}`;

/** The pages besides home that stand on their own: the two indexes. */
const indexes = [
  { path: "/projects", changeFrequency: "monthly", priority: 0.9 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const now = new Date();

  /** Newest post date — used as the freshness signal for the blog index. */
  const blogUpdated =
    posts.length > 0
      ? new Date(
          posts
            .map((post) => post.updated ?? post.date)
            .reduce((latest, date) => (date > latest ? date : latest)),
        )
      : now;

  const home: SitemapEntry = {
    url: url("/"),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 1,
  };

  const sections: SitemapEntry[] = indexes.map((page) => ({
    url: url(page.path),
    lastModified: page.path === "/blog" ? blogUpdated : now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const projectRoutes: SitemapEntry[] = projects.map((project) => ({
    url: url(`/projects/${project.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: project.featured ? 0.8 : 0.7,
  }));

  const postRoutes: SitemapEntry[] = posts.map((post) => ({
    url: url(`/blog/${post.slug}`),
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  /**
   * Tag listings are deliberately absent. They are `noindex` (see
   * `blog/tag/[slug]/page.tsx`), and a sitemap is a request to index — listing
   * them would hand crawlers two contradicting instructions about the same URL.
   * The posts they link to are all here in their own right.
   */
  return [home, ...sections, ...projectRoutes, ...postRoutes];
}
