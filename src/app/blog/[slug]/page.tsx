import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { MdxContent } from "@/components/blog/mdx-content";
import { PostMeta as PostMetaRow } from "@/components/blog/post-meta";
import { Chips, PageIntro } from "@/components/portfolio/primitives";
import "@/components/blog/blog.css";
import {
  getAdjacentPosts,
  getPost,
  getPostSlugs,
  type PostMeta,
} from "@/lib/blog";
import { siteConfig } from "@/lib/site";
import { jsonLd } from "@/lib/utils";
import { openGraphImage, twitterImage } from "../../shared-metadata";

type Params = { params: Promise<{ slug: string }> };

// Every post is known at build time, so an unlisted slug is a real 404
// rather than a page rendered on demand that answers 200.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs({ includeDrafts: true }).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return { title: "Post not found" };

  return {
    // Already descriptive and long. The role suffix from the root template
    // would only push these past the ~60 characters a result shows.
    title: { absolute: `${post.title} · ${siteConfig.shortName}` },
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      ...openGraphImage,
      type: "article",
      url: `${siteConfig.url}/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [siteConfig.name],
      tags: post.tags,
    },
    twitter: {
      ...twitterImage,
      title: post.title,
      description: post.description,
    },
  };
}

function AdjacentLink({
  post,
  direction,
}: {
  post: PostMeta;
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`pf-panel pf-green-hover pf-blog-adjacent ${
        isNext ? "sm:items-end sm:text-right" : ""
      }`}
    >
      <span className="pf-blog-adjacent-label">
        {!isNext && <ArrowLeftIcon size={13} aria-hidden="true" />}
        {isNext ? "Newer" : "Older"}
        {isNext && <ArrowRightIcon size={13} aria-hidden="true" />}
      </span>
      <span className="pf-blog-adjacent-title">{post.title}</span>
    </Link>
  );
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  const { previous, next } = getAdjacentPosts(post.slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    // Falls back to the publication date: a post that has never been revised
    // was, accurately, last modified when it was written.
    dateModified: post.updated ?? post.date,
    keywords: post.tags.join(", "),
    url: `${siteConfig.url}/blog/${post.slug}`,
    author: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <div className="pf-page">
      <article className="pf-article">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(articleJsonLd) }}
        />

        <div className="pf-article-head">
          <Link href="/blog" className="pf-blog-back">
            <ArrowLeftIcon size={14} aria-hidden="true" />
            All posts
          </Link>

          {post.draft && (
            <p className="pf-blog-draft">
              Draft — this post is unpublished and not listed on the blog.
            </p>
          )}

          <PageIntro kicker="05 — Blog" title={post.title} lede={post.description}>
            <div className="pf-article-meta">
              <PostMetaRow
                date={post.date}
                readingTime={post.readingTime}
                author={siteConfig.name}
              />
              <Chips items={post.tags} />
            </div>
          </PageIntro>
        </div>

        <div className="pf-article-body prose prose-terminal max-w-none">
          <MdxContent source={post.content} />
        </div>

        {(previous || next) && (
          <nav
            aria-label="More posts"
            className="pf-article-nav flex flex-col gap-4 border-t border-line-soft pt-10 sm:flex-row"
          >
            {previous && <AdjacentLink post={previous} direction="previous" />}
            {next && <AdjacentLink post={next} direction="next" />}
          </nav>
        )}
      </article>
    </div>
  );
}
