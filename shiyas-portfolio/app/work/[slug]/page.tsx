import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import Breadcrumbs from "@/components/Breadcrumbs";
import { profile, siteUrl } from "@/lib/data";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { getServicePage } from "@/lib/service-pages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const url = `/work/${study.slug}`;
  return {
    title: study.metaTitle,
    description: study.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${study.metaTitle} | ${profile.name}`,
      description: study.metaDescription,
      siteName: profile.name,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/opengraph-image"],
      title: study.metaTitle,
      description: study.metaDescription,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((item) => item.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const services = study.services
    .map((serviceSlug) => getServicePage(serviceSlug))
    .filter((page) => page !== undefined);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.h1,
    description: study.metaDescription,
    url: `${siteUrl}/work/${study.slug}`,
    author: { "@type": "Person", name: profile.name, url: siteUrl },
    ...(study.coverImage && { image: `${siteUrl}${study.coverImage}` }),
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <section className="wrap page-hero">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Work", href: "/#work" },
            { name: study.metaTitle, href: `/work/${study.slug}` },
          ]}
        />
        <p className="eyebrow accent">{study.eyebrow}</p>
        <h1 className="page-title">{study.h1}</h1>
        <p className="page-intro">{study.summary}</p>
        <dl className="case-facts">
          {study.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {study.coverImage && (
        <div className="wrap case-cover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={study.coverImage}
            alt=""
            width={1536}
            height={1024}
            fetchPriority="high"
          />
        </div>
      )}

      <article className="wrap section page-block case-body">
        <div className="case-section">
          <p className="eyebrow">01 / THE CHALLENGE</p>
          <p className="case-lead">{study.challenge}</p>
        </div>

        <div className="case-section">
          <p className="eyebrow">02 / THE APPROACH</p>
          <ol className="process-list">
            {study.approach.map((item, stepIndex) => (
              <li key={item.title}>
                <span className="process-num">
                  {String(stepIndex + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="process-title">{item.title}</h2>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="case-section">
          <p className="eyebrow">03 / THE OUTCOME</p>
          <p className="case-lead">{study.outcome}</p>
          {study.results.length > 0 && (
            <ul className="case-results">
              {study.results.map((result) => (
                <li key={result.label}>
                  <strong>{result.value}</strong>
                  <span>{result.label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {study.learnings && study.learnings.length > 0 && (
          <div className="case-section">
            <p className="eyebrow">KEY LEARNINGS</p>
            <ul className="case-learnings">
              {study.learnings.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong> {item.body}
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>

      <section className="wrap section page-block page-split">
        {services.length > 0 && (
          <div>
            <p className="eyebrow">SERVICES USED</p>
            <ul className="service-links">
              {services.map((page) => (
                <li key={page.slug}>
                  <Link href={`/services/${page.slug}`}>
                    <span className="service-links-num">{page.number}</span>
                    {page.name}
                    <span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        {next.slug !== study.slug && (
          <div>
            <p className="eyebrow">NEXT CASE STUDY</p>
            <Link className="link-card" href={`/work/${next.slug}`}>
              <span className="eyebrow">{next.eyebrow}</span>
              <h3>{next.h1}</h3>
              <span className="link-card-cta">
                Read it <span aria-hidden="true">↗</span>
              </span>
            </Link>
          </div>
        )}
      </section>
    </PageShell>
  );
}
