// Content for the case study pages at /work/[slug].
// Add real figures to `results` (e.g. { value: "+140%", label: "organic traffic in 3 months" }).
// The Results block only appears on a page once it has at least one entry.

export type CaseStudy = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  summary: string;
  coverImage?: string;
  facts: { label: string; value: string }[];
  challenge: string;
  approach: { title: string; body: string }[];
  outcome: string;
  results: { value: string; label: string }[];
  services: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "seo-organic-growth",
    metaTitle: "SEO Case Study: Organic Growth",
    metaDescription:
      "How a full SEO audit, on-page improvements, quality backlinks and content clusters improved keyword rankings and organic traffic within three months.",
    eyebrow: "CASE STUDY · SEO / CONTENT",
    h1: "SEO & organic growth: becoming the brand people discover.",
    summary:
      "Building a stronger search presence through technical improvements and a focused content strategy.",
    coverImage: "/images/search-art.webp",
    facts: [
      { label: "Services", value: "SEO audit, on-page SEO, link building, content" },
      { label: "Channel", value: "Google organic search" },
      { label: "Timeline", value: "3 months" },
    ],
    challenge:
      "The business had low search visibility and limited organic traffic. Potential customers searching for its services weren't finding it, so it depended on referrals and paid channels for new enquiries.",
    approach: [
      {
        title: "Full SEO audit",
        body: "Reviewed the website's technical health, indexing, page speed, structure and existing rankings to find what was holding it back.",
      },
      {
        title: "On-page improvements",
        body: "Rewrote titles, headings and page content around the searches that matter, and improved internal linking so key pages get the attention they deserve.",
      },
      {
        title: "Content clusters",
        body: "Planned groups of related content around relevant search intent, so the site covers topics in depth instead of chasing single keywords.",
      },
      {
        title: "Quality backlinks",
        body: "Earned links from relevant, trustworthy websites to build authority, rather than buying low-quality links.",
      },
    ],
    outcome:
      "Keyword rankings and organic traffic improved within three months, giving the business a growing source of enquiries that doesn't stop when the ad budget does.",
    results: [],
    services: ["seo-services-kerala"],
  },
  {
    slug: "social-media-lead-generation",
    metaTitle: "Meta Ads Lead Generation Case Study",
    metaDescription:
      "How content calendars, community management, targeted Facebook and Instagram campaigns and A/B testing created a more consistent lead flow at a lower cost per lead.",
    eyebrow: "CASE STUDY · META ADS / CREATIVE",
    h1: "Social & lead generation: beyond the scroll.",
    summary:
      "Connecting platform-native content with targeted campaigns to grow reach and bring in enquiries.",
    coverImage: "/images/social-art.webp",
    facts: [
      { label: "Services", value: "Social media strategy, content, Meta Ads" },
      { label: "Channels", value: "Instagram, Facebook" },
      { label: "Focus", value: "Lead generation" },
    ],
    challenge:
      "Engagement was low and there was no consistent system for generating leads. Posts went out irregularly, and paid campaigns weren't connected to the content strategy.",
    approach: [
      {
        title: "Content calendars",
        body: "Built monthly content calendars with clear pillars, so the brand posted consistently and every post had a purpose.",
      },
      {
        title: "Community management",
        body: "Replied to comments and messages promptly to turn passive followers into real conversations.",
      },
      {
        title: "Targeted Facebook & Instagram campaigns",
        body: "Launched Meta Ads campaigns aimed at the most relevant audiences, connected to the organic content people were already engaging with.",
      },
      {
        title: "A/B testing",
        body: "Tested creatives and landing pages against each other to find the combinations that brought in the best leads for the budget.",
      },
    ],
    outcome:
      "A more consistent lead flow, a reduced cost per lead, and stronger engagement across social channels.",
    results: [],
    services: ["social-media-marketing-kerala", "performance-marketing-kerala"],
  },
  {
    slug: "photography-academy-kerala",
    metaTitle: "Photography Academy Marketing in Kerala",
    metaDescription:
      "Case study: content, reels, SEO and Meta Ads that increased brand visibility and student enquiries for a photography and filmmaking academy in Kozhikode, Kerala.",
    eyebrow: "CASE STUDY · EDUCATION / BRAND & CONTENT",
    h1: "Putting a photography academy in Kerala in focus.",
    summary:
      "A complete digital strategy spanning content, social media, SEO and targeted advertising to reach prospective students.",
    facts: [
      { label: "Industry", value: "Education: photography & filmmaking" },
      { label: "Location", value: "Kozhikode, Kerala" },
      { label: "Services", value: "Social media, reels, Meta Ads, SEO, website" },
    ],
    challenge:
      "A photography and filmmaking academy in Kerala needed to reach more prospective students online and turn interest in its courses into admissions.",
    approach: [
      {
        title: "Social media & reels",
        body: "Managed the academy's social accounts with engaging posts, reels and promotional campaigns that showcase its courses, students and creative community.",
      },
      {
        title: "Meta Ads for admissions",
        body: "Ran Meta Ads campaigns for student admissions, optimising budgets, audience targeting and performance to generate quality leads.",
      },
      {
        title: "SEO & website",
        body: "Improved the website's visibility and organic traffic with SEO, and built landing pages with no-code and AI-assisted tools to capture enquiries.",
      },
      {
        title: "Content calendar & creative team",
        body: "Planned content calendars around admission cycles and seasonal campaigns, working closely with designers, photographers and content creators.",
      },
    ],
    outcome:
      "Increased brand visibility and more student enquiries, supported by regular performance reports with actionable insights.",
    results: [],
    services: [
      "social-media-marketing-kerala",
      "performance-marketing-kerala",
      "seo-services-kerala",
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
