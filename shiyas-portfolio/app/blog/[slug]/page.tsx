import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import Breadcrumbs from "@/components/Breadcrumbs";
import PostCard from "@/components/PostCard";
import { profile, siteUrl } from "@/lib/data";
import { getAllPosts, getPost, formatDate } from "@/lib/blog";
import { getServicePage } from "@/lib/service-pages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: post.metaTitle,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url },
    authors: [{ name: profile.name, url: siteUrl }],
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      siteName: profile.name,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [profile.name],
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const service = post.service ? getServicePage(post.service) : undefined;
  const morePosts = getAllPosts()
    .filter((other) => other.slug !== post.slug)
    .slice(0, 2);

  const postSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: `${siteUrl}/blog/${post.slug}`,
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    keywords: post.keywords.join(", "),
    articleSection: post.category,
    image: `${siteUrl}/opengraph-image`,
    author: {
      "@type": "Person",
      name: profile.name,
      url: siteUrl,
      jobTitle: "Digital Marketing Executive",
    },
    publisher: { "@type": "Person", name: profile.name, url: siteUrl },
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(postSchema) }}
      />

      <article>
        <header className="wrap page-hero post-hero">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Blog", href: "/blog" },
              { name: post.metaTitle, href: `/blog/${post.slug}` },
            ]}
          />
          <p className="eyebrow accent">{post.category.toUpperCase()}</p>
          <h1 className="page-title">{post.title}</h1>
          <p className="page-intro">{post.description}</p>
          <p className="post-byline">
            By <Link href="/#about">{profile.name}</Link> ·{" "}
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.updated && (
              <>
                {" "}
                · Updated{" "}
                <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </>
            )}{" "}
            · {post.readingMinutes} min read
          </p>
        </header>

        <div className="wrap post-layout">
          {post.headings.length > 2 && (
            <nav className="post-toc" aria-label="In this article">
              <p className="eyebrow">IN THIS ARTICLE</p>
              <ol>
                {post.headings.map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`}>{heading.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
        </div>
      </article>

      <section className="wrap section page-block page-split">
        <div className="author-box">
          <p className="eyebrow">ABOUT THE AUTHOR</p>
          <h2>{profile.name}</h2>
          <p>
            Digital marketer in Kerala, currently Digital Marketing Executive at
            Legends Media Mastery in Kozhikode. I work across SEO, GEO, social
            media and Meta Ads, and write about what I learn along the way.
          </p>
          <a
            className="text-link"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            Connect on LinkedIn ↗
          </a>
        </div>
        {service && (
          <div>
            <p className="eyebrow">NEED A HAND?</p>
            <Link className="link-card" href={`/services/${service.slug}`}>
              <span className="eyebrow">{service.eyebrow}</span>
              <h3>{service.h1}</h3>
              <span className="link-card-cta">
                See the service <span aria-hidden="true">↗</span>
              </span>
            </Link>
          </div>
        )}
      </section>

      {morePosts.length > 0 && (
        <section className="wrap section page-block">
          <p className="eyebrow">MORE FROM THE BLOG</p>
          <ul className="link-cards post-grid">
            {morePosts.map((other) => (
              <li key={other.slug}>
                <PostCard post={other} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </PageShell>
  );
}
