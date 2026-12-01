import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Breadcrumbs from "@/components/Breadcrumbs";
import PostCard from "@/components/PostCard";
import { profile, siteUrl } from "@/lib/data";
import { getAllPosts } from "@/lib/blog";

const title = "Digital Marketing Blog, Kerala";
const description =
  "Practical guides on SEO, GEO (AI search), social media and Meta Ads for businesses in Kerala, by digital marketer Muhammed Shiyas.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    title: `${title} | ${profile.name}`,
    description,
    siteName: profile.name,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
};

export default function BlogIndex() {
  const posts = getAllPosts();

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: title,
    description,
    url: `${siteUrl}/blog`,
    author: { "@type": "Person", name: profile.name, url: siteUrl },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${siteUrl}/blog/${post.slug}`,
      datePublished: post.date,
    })),
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <section className="wrap page-hero">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
          ]}
        />
        <p className="eyebrow">
          <span className="accent">BLOG /</span> DIGITAL MARKETING IN KERALA
        </p>
        <h1 className="page-title">
          Notes on SEO, AI search and growth for Kerala businesses.
        </h1>
        <p className="page-intro">
          Practical guides from my day-to-day work in SEO, GEO, social media and
          Meta Ads. No fluff, just what I&apos;d tell you over a coffee in
          Kozhikode.
        </p>
      </section>

      <section className="wrap section page-block">
        <ul className="link-cards post-grid">
          {posts.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
