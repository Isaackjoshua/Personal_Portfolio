import Link from "next/link";
import { Arrow } from "@/components/portfolio/primitives";
import { postTagOverrides } from "@/components/portfolio/content";
import type { PostMeta } from "@/lib/blog";
import { formatDateStamp } from "@/lib/utils";
import "./blog.css";

/**
 * The home page's "05 Blog" rows: tag | title, summary and meta | arrow. The
 * first row carries the accent tag.
 */
export function PostList({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="pf-posts">
      {posts.map((post, i) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="pf-post pf-blog-row">
            <span className={`tag ${i === 0 ? "tag-accent" : "tag-neutral"}`}>
              {postTagOverrides[post.slug] ?? post.tags[0]}
            </span>
            <div className="pf-blog-row-text">
              <h2 className="pf-blog-row-title">{post.title}</h2>
              <span className="pf-blog-row-desc">{post.description}</span>
              <span className="pf-blog-row-meta">
                <time dateTime={post.date}>{formatDateStamp(post.date)}</time>
                {" · "}
                {post.readingTime}
              </span>
            </div>
            <span className="pf-post-arrow">
              <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
