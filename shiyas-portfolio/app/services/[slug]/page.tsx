import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import Breadcrumbs from "@/components/Breadcrumbs";
import { profile, siteUrl } from "@/lib/data";
import { servicePages, getServicePage } from "@/lib/service-pages";
import { getCaseStudy } from "@/lib/case-studies";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  const url = `/services/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${page.metaTitle} | ${profile.name}`,
      description: page.metaDescription,
      siteName: profile.name,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/opengraph-image"],
      title: page.metaTitle,
      description: page.metaDescription,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  const url = `${siteUrl}/services/${page.slug}`;
  const cases = page.relatedCases
    .map((caseSlug) => getCaseStudy(caseSlug))
    .filter((study) => study !== undefined);
  const otherServices = servicePages.filter((other) => other.slug !== page.slug);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.name,
    serviceType: page.name,
    description: page.metaDescription,
    url,
    provider: {
      "@type": "Person",
      name: profile.name,
      url: siteUrl,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kozhikode",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
    },
    areaServed: [
      { "@type": "State", name: "Kerala" },
      { "@type": "Country", name: "India" },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="wrap page-hero">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Services", href: "/#services" },
            { name: page.name, href: `/services/${page.slug}` },
          ]}
        />
        <p className="eyebrow">
          <span className="accent">{page.number} /</span> {page.eyebrow}
        </p>
        <h1 className="page-title">{page.h1}</h1>
        <p className="page-intro">{page.intro}</p>
        <div className="hero-actions">
          <a className="button" href="#contact">
            Get a free consultation <span aria-hidden="true">↗</span>
          </a>
          <a
            className="quiet-link"
            href={profile.whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="wrap section page-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WHAT&apos;S INCLUDED</p>
            <h2>
              Everything you need,
              <br />
              <span className="muted-heading">nothing you don&apos;t.</span>
            </h2>
          </div>
        </div>
        <ul className="feature-grid">
          {page.included.map((item, index) => (
            <li key={item.title}>
              <span className="feature-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section page-block page-split">
        <div>
          <p className="eyebrow">HOW I WORK</p>
          <h2>A clear process.</h2>
          <ol className="process-list">
            {page.process.map((item, index) => (
              <li key={item.step}>
                <span className="process-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{item.step}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="eyebrow">WHO IT&apos;S FOR</p>
          <h2>A good fit if you&apos;re&hellip;</h2>
          <ul className="check-list">
            {page.forWho.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {cases.length > 0 && (
        <section className="wrap section page-block">
          <p className="eyebrow">RELATED WORK</p>
          <h2>See it in action.</h2>
          <ul className="link-cards">
            {cases.map((study) => (
              <li key={study.slug}>
                <Link className="link-card" href={`/work/${study.slug}`}>
                  <span className="eyebrow">{study.eyebrow}</span>
                  <h3>{study.h1}</h3>
                  <p>{study.summary}</p>
                  <span className="link-card-cta">
                    Read the case study <span aria-hidden="true">↗</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="wrap section page-block faq">
        <p className="eyebrow">FAQ</p>
        <h2>Common questions.</h2>
        <div className="faq-list">
          {page.faqs.map((item, index) => (
            <details key={item.q} className="case faq-item">
              <summary>
                <h3 className="faq-q">
                  <span className="faq-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.q}
                </h3>
                <span aria-hidden="true">↗</span>
              </summary>
              <div>
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap section page-block">
        <p className="eyebrow">OTHER SERVICES</p>
        <ul className="service-links">
          {otherServices.map((other) => (
            <li key={other.slug}>
              <Link href={`/services/${other.slug}`}>
                <span className="service-links-num">{other.number}</span>
                {other.name}
                <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
