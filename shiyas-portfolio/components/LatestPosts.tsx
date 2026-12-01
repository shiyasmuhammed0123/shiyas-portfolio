import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/blog";

export default function LatestPosts() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="wrap section latest-posts" id="blog">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="accent">07 /</span> FROM THE BLOG
          </p>
          <h2>
            Ideas worth
            <br />
            <span className="muted-heading">stealing.</span>
          </h2>
        </div>
        <p>
          Practical guides on SEO, AI search and Meta Ads for businesses in
          Kerala.{" "}
          <Link className="text-link" href="/blog">
            All articles ↗
          </Link>
        </p>
      </div>
      <ul className="link-cards post-grid">
        {posts.map((post) => (
          <li key={post.slug}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>
    </section>
  );
}
