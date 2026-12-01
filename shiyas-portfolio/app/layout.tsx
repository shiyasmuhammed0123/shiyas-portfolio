import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { profile, siteUrl } from "@/lib/data";
import Analytics from "@/components/Analytics";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} | Digital Marketing Executive, SEO & GEO Specialist`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Muhammed Shiyas, digital marketer in Kerala. SEO, GEO, social media and performance marketing to help your brand get found and grow.",
  keywords: [
    "Digital Marketer in Kerala",
    "SEO Specialist",
    "GEO Expert",
    "Social Media Marketing",
    "AI Marketing",
    "Performance Marketing",
    "Personal Branding",
    "Content Strategy",
    "Generative Engine Optimization",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${profile.name} | Digital Marketing Executive, SEO & GEO Specialist`,
    description:
      "Performance-driven SEO, GEO, AI marketing, and social strategy that turns attention into measurable business growth.",
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | Digital Marketing Executive`,
    description:
      "SEO, GEO, and AI-powered marketing strategy that turns attention into measurable growth.",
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
    url: siteUrl,
    email: profile.email,
    image: `${siteUrl}${profile.photo}`,
    sameAs: [profile.linkedin, profile.instagram],
    address: {
      "@type": "PostalAddress",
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
    name: `${profile.name} — Digital Marketing`,
    url: siteUrl,
    areaServed: "Worldwide",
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
