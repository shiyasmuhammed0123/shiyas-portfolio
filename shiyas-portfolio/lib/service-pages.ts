// Content for the individual service pages at /services/[slug].
// Titles, headings and intros target Kerala searches (e.g. "SEO services in Kerala").

export type ServicePage = {
  slug: string;
  number: string;
  // Shown in the homepage list and as the short name in links.
  name: string;
  // <title> and search snippet. Keep metaTitle under ~60 characters.
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  included: { title: string; body: string }[];
  process: { step: string; body: string }[];
  forWho: string[];
  faqs: { q: string; a: string }[];
  relatedCases: string[];
  keywords: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "seo-services-kerala",
    number: "01",
    name: "SEO & AI search (GEO)",
    metaTitle: "SEO & GEO Services in Kerala",
    metaDescription:
      "SEO services in Kerala by Muhammed Shiyas, an SEO and GEO specialist in Kozhikode. Technical audits, local SEO and content that gets your business found on Google and in AI answers.",
    eyebrow: "SEO & GEO SERVICES · KERALA",
    h1: "SEO services in Kerala that get you found on Google and in AI answers.",
    intro:
      "When people in Kerala search for what you offer, on Google or by asking ChatGPT and Gemini, your business should be one of the answers. I'm an SEO and GEO specialist based in Kozhikode. I combine technical SEO, local SEO and focused content so the right customers find you, trust you and get in touch.",
    included: [
      {
        title: "Technical SEO audit",
        body: "A full health check of your website: indexing, speed, mobile usability, broken pages and structure, with a prioritised fix list.",
      },
      {
        title: "On-page optimisation",
        body: "Titles, headings, content and internal links rewritten around what your customers in Kerala actually search for.",
      },
      {
        title: "Local SEO & Google Business Profile",
        body: "Show up in Google Maps and \"near me\" searches in Kozhikode, Malappuram, Kochi and across Kerala.",
      },
      {
        title: "Keyword & content strategy",
        body: "Content clusters built around relevant search intent, so each page has a clear job and earns its ranking.",
      },
      {
        title: "GEO: AI search visibility",
        body: "Structured data, answer-ready content and consistent brand information so AI tools can understand and cite your business.",
      },
      {
        title: "Links & reporting",
        body: "Quality backlinks from relevant sites, plus clear monthly reporting from Google Search Console and GA4.",
      },
    ],
    process: [
      {
        step: "Audit",
        body: "Review your website, competitors in Kerala and current search visibility to find the real opportunities.",
      },
      {
        step: "Prioritise",
        body: "Agree a focused plan: the fixes and pages that will move rankings and enquiries first.",
      },
      {
        step: "Implement",
        body: "Technical fixes, on-page updates, local SEO and new content, delivered in clear monthly sprints.",
      },
      {
        step: "Measure & improve",
        body: "Track rankings, organic traffic and leads, then double down on what works.",
      },
    ],
    forWho: [
      "Local businesses in Kerala that want more calls, visits and enquiries from Google",
      "Institutes and course providers competing for students online",
      "Service businesses whose website isn't bringing in leads",
      "Brands that want to be mentioned in AI answers, not just search results",
    ],
    faqs: [
      {
        q: "How long does SEO take to work in Kerala?",
        a: "Technical and on-page fixes can show movement within a few weeks. Steady growth in rankings and organic traffic usually takes three to six months, depending on how competitive your market is and where your website starts.",
      },
      {
        q: "What's the difference between SEO and GEO?",
        a: "SEO helps you rank in Google's search results. GEO (Generative Engine Optimization) helps your business get mentioned and cited in AI answers from tools like ChatGPT, Google AI Overviews, Gemini and Perplexity. The two overlap, and I plan for both together.",
      },
      {
        q: "Do you set up and optimise Google Business Profile?",
        a: "Yes. For local businesses in Kerala, a well-optimised Google Business Profile is often the fastest way to get more calls and visits from Google Maps and \"near me\" searches.",
      },
      {
        q: "Do I need a new website before starting SEO?",
        a: "Usually not. Most websites can be improved in place. If your site has serious technical problems, I'll tell you upfront and can help plan a rebuild.",
      },
    ],
    relatedCases: ["seo-organic-growth"],
    keywords: [
      "SEO services in Kerala",
      "SEO expert Kerala",
      "SEO specialist Kozhikode",
      "local SEO Kerala",
      "GEO services",
    ],
  },
  {
    slug: "social-media-marketing-kerala",
    number: "02",
    name: "Social media & content",
    metaTitle: "Social Media Marketing in Kerala",
    metaDescription:
      "Social media marketing in Kerala by Muhammed Shiyas. Content strategy, reels, content calendars and community management that turn followers into enquiries.",
    eyebrow: "SOCIAL MEDIA MARKETING · KERALA",
    h1: "Social media marketing in Kerala that turns followers into customers.",
    intro:
      "Posting often isn't a strategy. I help brands in Kerala build a consistent social presence with platform-specific content, reels and a clear calendar, so people recognise you, engage with you and reach out when they're ready to buy.",
    included: [
      {
        title: "Social media strategy",
        body: "Clear goals, audience and content pillars for Instagram, Facebook and LinkedIn, built around your business.",
      },
      {
        title: "Content calendars",
        body: "Monthly plans aligned with your offers, seasonal campaigns and key dates in Kerala.",
      },
      {
        title: "Reels & short video",
        body: "Ideas, scripts and direction for reels that stop the scroll and show what makes you different.",
      },
      {
        title: "Creative direction",
        body: "Working with designers, photographers and creators to keep every post on-brand and high quality.",
      },
      {
        title: "Community management",
        body: "Replying to comments and messages, and building real conversations around your brand.",
      },
      {
        title: "Profile optimisation & reporting",
        body: "Bios, highlights and links set up to convert, with monthly insights on what's working.",
      },
    ],
    process: [
      {
        step: "Discover",
        body: "Understand your business, audience and competitors on social.",
      },
      {
        step: "Plan",
        body: "Set content pillars, formats and a monthly calendar.",
      },
      {
        step: "Create & publish",
        body: "Produce posts and reels, publish consistently and manage the community.",
      },
      {
        step: "Review",
        body: "Track reach, engagement and enquiries, and refine the plan each month.",
      },
    ],
    forWho: [
      "Brands in Kerala with an inconsistent or inactive social presence",
      "Institutes and academies that rely on Instagram to attract students",
      "Local businesses that want more enquiries from social media",
      "Founders building a personal brand",
    ],
    faqs: [
      {
        q: "Which platforms do you work on?",
        a: "Mainly Instagram and Facebook, plus LinkedIn for B2B brands and personal branding. I recommend platforms based on where your customers actually spend time.",
      },
      {
        q: "Do you create the content or just manage it?",
        a: "Both. I plan the strategy and calendar, write captions and reel ideas, and coordinate design and video with your team or trusted creators.",
      },
      {
        q: "Can social media bring leads, not just likes?",
        a: "Yes. With clear calls to action, optimised profiles and support from paid campaigns, social media can become a steady source of enquiries.",
      },
    ],
    relatedCases: ["social-media-lead-generation", "photography-academy-kerala"],
    keywords: [
      "social media marketing Kerala",
      "social media marketing Kozhikode",
      "Instagram marketing Kerala",
      "social media manager Kerala",
    ],
  },
  {
    slug: "performance-marketing-kerala",
    number: "03",
    name: "Performance marketing",
    metaTitle: "Meta Ads & Google Ads Expert in Kerala",
    metaDescription:
      "Performance marketing in Kerala by Muhammed Shiyas. Meta Ads and Google Ads campaigns focused on quality leads and a lower cost per lead, with clear reporting.",
    eyebrow: "PERFORMANCE MARKETING · KERALA",
    h1: "Meta Ads and Google Ads in Kerala, focused on quality leads.",
    intro:
      "Paid ads should bring in customers, not just clicks. I plan and manage Meta Ads and Google Ads campaigns for businesses in Kerala, with careful targeting, creative testing and tracking, so you know exactly what each enquiry costs and where it came from.",
    included: [
      {
        title: "Audience research",
        body: "Find the people most likely to buy, by location, interests and behaviour, across Kerala or beyond.",
      },
      {
        title: "Campaign setup & tracking",
        body: "Campaign structure, pixels and conversion tracking set up properly from day one.",
      },
      {
        title: "Creative testing",
        body: "A/B testing of images, reels and copy to find the ads that bring the best leads.",
      },
      {
        title: "Lead forms & landing pages",
        body: "Lead forms and landing pages designed to turn ad clicks into real enquiries.",
      },
      {
        title: "Budget optimisation",
        body: "Shift spend to what's working and cut what isn't, to bring down your cost per lead.",
      },
      {
        title: "Clear reporting",
        body: "Simple reports on leads, cost per lead and lead quality, not just impressions.",
      },
    ],
    process: [
      {
        step: "Research",
        body: "Understand your offer, customers, competitors and budget.",
      },
      {
        step: "Launch",
        body: "Set up tracking, audiences, creatives and campaigns.",
      },
      {
        step: "Test",
        body: "Run creative and audience tests to find what converts.",
      },
      {
        step: "Scale",
        body: "Put more budget behind the winners and keep improving cost per lead.",
      },
    ],
    forWho: [
      "Businesses in Kerala that want a steady flow of leads from ads",
      "Institutes running admission campaigns",
      "Brands spending on ads without clear results or tracking",
      "Launches and seasonal offers that need reach quickly",
    ],
    faqs: [
      {
        q: "What budget do I need for Meta Ads or Google Ads?",
        a: "It depends on your goals and market. Many local businesses in Kerala start with a modest daily budget for testing, then increase spend once we know which campaigns bring good leads.",
      },
      {
        q: "Should I run Meta Ads or Google Ads?",
        a: "Google Ads reaches people who are already searching for what you offer. Meta Ads (Facebook and Instagram) are great for creating demand and generating leads. Many businesses benefit from both, and I'll recommend a mix based on your goals.",
      },
      {
        q: "How do you measure success?",
        a: "By leads, cost per lead and lead quality, plus sales where we can track them. You'll get clear reports, not vanity metrics.",
      },
    ],
    relatedCases: ["social-media-lead-generation", "photography-academy-kerala"],
    keywords: [
      "Meta ads expert Kerala",
      "Google Ads expert Kerala",
      "performance marketing Kerala",
      "Facebook ads Kerala",
      "lead generation Kerala",
    ],
  },
  {
    slug: "digital-marketing-strategy-kerala",
    number: "04",
    name: "Brand & digital strategy",
    metaTitle: "Digital Strategy & Websites in Kerala",
    metaDescription:
      "Digital marketing strategy for businesses in Kerala by Muhammed Shiyas. Positioning, conversion-focused websites and landing pages, AI-assisted workflows and a clear growth roadmap.",
    eyebrow: "DIGITAL STRATEGY · KERALA",
    h1: "Digital marketing strategy and websites for growing brands in Kerala.",
    intro:
      "Many businesses in Kerala run ads, post on social and have a website, but none of it works together. I help you find a clear direction: how to position your brand, what your website needs to do, and which channels to focus on first.",
    included: [
      {
        title: "Digital audit",
        body: "A review of your website, search visibility, social media and ads, with clear next steps.",
      },
      {
        title: "Brand positioning",
        body: "Sharpen what you offer, who it's for and why people should choose you over competitors.",
      },
      {
        title: "Websites & landing pages",
        body: "Conversion-focused pages built quickly with no-code and AI-assisted tools, SEO-ready and mobile-first.",
      },
      {
        title: "AI-assisted marketing workflows",
        body: "Use AI tools to plan content, research faster and save hours every week.",
      },
      {
        title: "Growth roadmap",
        body: "A prioritised plan across SEO, social and paid channels, matched to your budget.",
      },
      {
        title: "Consulting",
        body: "Ongoing advice for founders and in-house teams who want a second pair of eyes.",
      },
    ],
    process: [
      {
        step: "Listen",
        body: "Understand your business, goals and what's been tried before.",
      },
      {
        step: "Audit",
        body: "Review your current digital presence and competitors.",
      },
      {
        step: "Plan",
        body: "Agree positioning, priorities and a roadmap.",
      },
      {
        step: "Build",
        body: "Launch the website, pages and campaigns, then measure and refine.",
      },
    ],
    forWho: [
      "New businesses in Kerala setting up their online presence",
      "Growing brands whose marketing feels scattered",
      "Businesses that need a website or landing page that brings in leads",
      "Founders building a personal brand",
    ],
    faqs: [
      {
        q: "Do you build websites?",
        a: "Yes. I build conversion-focused websites and landing pages with modern no-code and AI-assisted tools, with SEO, speed and mobile layouts handled from the start.",
      },
      {
        q: "What do I get from a strategy project?",
        a: "A clear audit of where you are, your positioning, and a prioritised roadmap of what to do across SEO, social and ads, matched to your budget.",
      },
      {
        q: "Can you help with personal branding?",
        a: "Yes. I help founders and professionals in Kerala build a consistent personal brand across LinkedIn, Instagram and a personal website.",
      },
    ],
    relatedCases: ["photography-academy-kerala"],
    keywords: [
      "digital marketing strategy Kerala",
      "website design Kerala",
      "digital marketing consultant Kerala",
      "personal branding Kerala",
    ],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}
