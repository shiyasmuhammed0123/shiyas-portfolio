import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { profile, siteUrl, education, certifications, experience } from "@/lib/data";
import Analytics from "@/components/Analytics";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Digital Marketer in Kerala | SEO & GEO Expert | Muhammed Shiyas",
    template: `%s | ${profile.name}`,
  },
  description:
    "Muhammed Shiyas is a digital marketer in Kerala, based in Kozhikode. SEO and GEO, social media marketing, and Meta Ads and Google Ads that help businesses get found and grow.",
  keywords: [
    "Digital Marketer in Kerala",
    "Digital Marketing Expert Kerala",
    "Freelance Digital Marketer Kerala",
    "SEO Expert Kerala",
    "SEO Services in Kerala",
    "GEO Expert Kerala",
    "Social Media Marketing Kerala",
    "Meta Ads Expert Kerala",
    "Digital Marketer in Kozhikode",
    "Generative Engine Optimization",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Digital Marketer in Kerala | SEO & GEO Expert | Muhammed Shiyas",
    description:
      "SEO and GEO, social media and Meta Ads for businesses in Kerala. Turning attention into measurable growth.",
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketer in Kerala | Muhammed Shiyas",
    description:
      "SEO, GEO, social media and Meta Ads for businesses in Kerala.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#09090c",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Digital Marketing Executive",
    worksFor: { "@type": "Organization", name: experience[0].company },
    alumniOf: education.map((item) => ({
      "@type": "EducationalOrganization",
      name: item.school,
    })),
    hasCredential: certifications.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.name,
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: cert.issuer },
      url: cert.url,
    })),
    url: siteUrl,
    email: profile.email,
    image: `${siteUrl}${profile.photo}`,
    sameAs: [profile.linkedin, profile.instagram],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kozhikode",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    knowsAbout: [
      "SEO",
      "Generative Engine Optimization",
      "Social Media Marketing",
      "Performance Marketing",
      "AI Marketing",
      "Personal Branding",
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${profile.name}, Digital Marketer in Kerala`,
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kozhikode",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "State", name: "Kerala" },
      { "@type": "Country", name: "India" },
    ],
    provider: { "@type": "Person", name: profile.name },
    serviceType: [
      "SEO",
      "Generative Engine Optimization",
      "Social Media Marketing",
      "Performance Marketing",
      "Personal Branding",
    ],
  };

  return (
    <html lang="en" className={`${inter.className} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
