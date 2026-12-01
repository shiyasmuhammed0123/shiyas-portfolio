import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/blog";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link className="link-card post-card" href={`/blog/${post.slug}`}>
      <span className="post-meta">
        <span className="eyebrow">{post.category.toUpperCase()}</span>
        <span>
          <time dateTime={post.date}>{formatDate(post.date)}</time> ·{" "}
          {post.readingMinutes} min read
        </span>
      </span>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
      <span className="link-card-cta">
        Read article <span aria-hidden="true">↗</span>
      </span>
    </Link>
  );
}
