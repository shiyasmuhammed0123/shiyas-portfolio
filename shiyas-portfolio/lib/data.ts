// The site's public address. Used for canonical URLs, sitemap, robots and social previews.
export const siteUrl = "https://shiyas-portfolio.vercel.app";

export const profile = {
  name: "Muhammed Shiyas V P",
  title: "Digital Marketing Executive · SEO & GEO Specialist · Social Media Strategist",
  location: "Kerala, India",
  email: "shiyasmuhammed0123@gmail.com",
  whatsapp: "https://wa.me/message/QZAL2SWRDYCOE1",
  linkedin: "https://www.linkedin.com/in/mhdshiyas",
  instagram: "https://instagram.com/shiyasvp",
  availability: "Taking select freelance projects",
  photo: "/images/portrait.webp",
  heroPhoto: "/images/hero-portrait.jpg",
};

export const services = [
  {
    number: "01",
    slug: "seo-services-kerala",
    linkLabel: "SEO services in Kerala",
    title: "SEO & AI search",
    tags: "SEO · GEO · CONTENT",
    body: "Help the right people find your brand on Google and in AI answers. Technical audits, on-page optimisation, content architecture, and Generative Engine Optimization built around relevant searches.",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M8 10.5h5m-2.5-2.5v5"/></svg>`,
  },
  {
    number: "02",
    slug: "social-media-marketing-kerala",
    linkLabel: "Social media marketing in Kerala",
    title: "Social media & content",
    tags: "STRATEGY · CREATIVE · COMMUNITY",
    body: "Turn a scattered social presence into a consistent brand. Platform-specific content, editorial calendars, community management, and creative direction that give people a reason to engage.",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9h8m-8 3h5"/></svg>`,
  },
  {
    number: "03",
    slug: "performance-marketing-kerala",
    linkLabel: "Meta Ads & Google Ads in Kerala",
    title: "Performance marketing",
    tags: "META ADS · GOOGLE ADS",
    body: "Reach potential customers with focused paid campaigns. Audience research, creative testing, campaign optimisation, and clear reporting around lead quality and cost per lead.",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="m12 12 9-9m-5 0h5v5"/></svg>`,
  },
  {
    number: "04",
    slug: "digital-marketing-strategy-kerala",
    linkLabel: "Digital strategy & websites in Kerala",
    title: "Brand & digital strategy",
    tags: "POSITIONING · WEBSITES · CONSULTING",
    body: "Build a clearer direction for your business or personal brand. Positioning, conversion-focused website planning, AI-assisted marketing workflows, and a prioritised roadmap for growth.",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z"/></svg>`,
  },
];

export const projects = [
  {
    id: "case-search",
    slug: "seo-organic-growth",
    coverLabel: "01 / SEARCH MARKETING",
    coverTitle: "Be the brand\nthey discover.",
    coverBottom: "SEO & ORGANIC GROWTH",
    coverBottomRight: "VIEW PROJECT",
    coverImage: "/images/search-art.webp",
    title: "SEO & organic growth",
    tag: "SEO / CONTENT",
    description: "Building a stronger search presence through technical improvements and a focused content strategy.",
    challenge: "Low search visibility and limited organic traffic.",
    approach: "A full SEO audit, on-page improvements, quality backlinks, and content clusters around relevant search intent.",
    outcome: "Improved keyword rankings and organic traffic within three months.",
  },
  {
    id: "case-social",
    slug: "social-media-lead-generation",
    coverLabel: "02 / SOCIAL & PERFORMANCE",
    coverTitle: "Beyond\nthe scroll.",
    coverBottom: "META ADS · SOCIAL MEDIA",
    coverBottomRight: "VIEW PROJECT",
    coverImage: "/images/social-art.webp",
    title: "Social & lead generation",
    tag: "META ADS / CREATIVE",
    description: "Connecting platform-native content with targeted campaigns to grow reach and bring in enquiries.",
    challenge: "Low engagement and no consistent system for generating leads.",
    approach: "Content calendars, community management, targeted Facebook and Instagram campaigns, and A/B testing for creatives and landing pages.",
    outcome: "More consistent lead flow, reduced cost per lead, and stronger social engagement.",
  },
];

export const featuredProject = {
  id: "case-onyx",
  slug: "onyx-aqua-meta-ads",
  eyebrow: "E-COMMERCE / META ADS",
  title: "From boosted posts to\na 15x ROAS sales engine.",
  description: "Onyx Aqua, an online aquarium store, moved its Meta budget from Instagram boosts to catalogue sales campaigns.",
  challenge: "Ad budget spent on boosted posts that brought clicks, not sales.",
  approach: "Catalogue sales campaigns, retargeting and weekly creative testing on Meta.",
  outcome: "15.7x ROAS and 600+ purchases a week within six weeks.",
  stats: [
    { value: "15.7x", label: "RETURN ON AD SPEND" },
    { value: "₹14.9L", label: "REVENUE FROM META ADS" },
    { value: "2,393", label: "PURCHASES IN 6 WEEKS" },
  ],
};

export const academyProject = {
  id: "case-academy",
  slug: "photography-academy-kerala",
  eyebrow: "EDUCATION / BRAND & CONTENT MARKETING",
  title: "Putting a photography\nacademy in focus.",
  description: "A complete digital strategy spanning content, social media, and targeted advertising to reach prospective students.",
  challenge: "A photography academy needed to reach more prospective students online.",
  approach: "Combined content marketing, social media management, and targeted advertising around the academy's training and creative community.",
  outcome: "Increased brand visibility and student enquiries.",
};

export const toolkit = [
  { abbr: "Ga", label: "Google Analytics" },
  { abbr: "Sc", label: "Search Console" },
  { abbr: "M", label: "Meta Ads" },
  { abbr: "G", label: "Google Ads" },
  { abbr: "Ps", label: "Photoshop" },
  { abbr: "Ai", label: "Illustrator" },
  { abbr: "</>", label: "No-code & AI web builds" },
  { abbr: "✳", label: "AI tools" },
];

export const experience = [
  {
    period: "NOV 2025 – PRESENT",
    current: true,
    role: "Digital Marketing Executive",
    company: "Legends Media Mastery",
    location: "Kozhikode",
    description:
      "Leading digital marketing for a photography and filmmaking academy: social media and reels, Meta Ads for student admissions, SEO, and performance reporting.",
    highlights: [
      "Meta Ads campaigns for quality leads, with budget and audience optimisation",
      "SEO strategy to grow website visibility and organic traffic",
      "Websites and landing pages built with no-code and AI-assisted tools",
    ],
  },
  {
    period: "AUG 2024 – JUL 2025",
    current: false,
    role: "Executive Assistant & Digital Marketing Specialist",
    company: "CyberWise Info Solutions",
    location: "Perinthalmanna",
    description:
      "Social media and LinkedIn marketing, content creation, and web design, alongside day-to-day operations and client communication.",
  },
  {
    period: "MAY 2024 – AUG 2024",
    current: false,
    role: "Digital Marketing Executive",
    company: "Securetag Auditing & Consultancy",
    location: "Perinthalmanna",
    description:
      "Ran digital marketing for a financial auditing and consultancy firm, including Google Ads and social media.",
  },
  {
    period: "JAN 2024 – APR 2024",
    current: false,
    role: "Digital Marketing Intern",
    company: "Etudemy",
    location: "Perinthalmanna",
    description:
      "First hands-on role: digital marketing campaigns and graphic design for an education brand.",
  },
];

export const education = [
  {
    period: "2025 – PRESENT",
    title: "Bachelor of Business Administration (BBA)",
    school: "Indira Gandhi National Open University (IGNOU)",
  },
  {
    period: "2023 – 2024",
    title: "Diploma in Digital Marketing & Branding",
    school: "Etudemy Digital Academy, Perinthalmanna",
  },
];

export const certifications = [
  {
    name: "Google Analytics Individual Qualification",
    issuer: "Google Skillshop",
    year: "2024",
    category: "ANALYTICS",
    url: "https://skillshop.exceedlms.com/student/award/aaDdef44fLqUgoev5iw5YwJY",
  },
  {
    name: "Google Ads Display Certification",
    issuer: "Google Skillshop",
    year: "2024",
    category: "PAID ADVERTISING",
    url: "https://skillshop.credential.net/da27c132-51e1-4d07-9842-8c94266114dc",
  },
  {
    name: "Google Ads Measurement Certification",
    issuer: "Google Skillshop",
    year: "2024",
    category: "MEASUREMENT",
    url: "https://skillshop.credential.net/40c7dbe8-bdd9-4801-8f86-26d37dede4a9",
  },
  {
    name: "Google Ads Essential Training",
    issuer: "LinkedIn Learning",
    year: "2025",
    category: "PAID ADVERTISING",
    url: "https://www.linkedin.com/learning/certificates/295b861dc745fae4b59bf7de9392ba7964f3a25277d03ce644a5d896d3482e6f/",
  },
  {
    name: "Social Media Marketing: Strategy and Optimization",
    issuer: "LinkedIn Learning",
    year: "2025",
    category: "SOCIAL MEDIA",
    url: "https://www.linkedin.com/learning/certificates/cbec617cc669ff8822922bd17b2804a89b2ba7aa1a0821eb0e8b70c0d885770b/",
  },
  {
    name: "Creator Course",
    issuer: "Instagram",
    year: "2024",
    category: "CONTENT",
    url: "https://www.bornoninstagram.com/student/award/xTRypWqX1uDe3dKYTcTs7Ea4",
  },
  {
    name: "Stand Out on Instagram",
    issuer: "Instagram",
    year: "2024",
    category: "SOCIAL MEDIA",
    url: "https://www.bornoninstagram.com/student/award/j9THXjFdnNz6koDnJjTTfZWu",
  },
];

export const faqs = [
  {
    q: "Who is Muhammed Shiyas?",
    a: "I'm a digital marketer based in Kerala, currently Digital Marketing Executive at Legends Media Mastery in Kozhikode (Calicut). I've worked in digital marketing since 2024 across education, IT and finance businesses, focusing on SEO, AI search (GEO), social media and Meta Ads.",
  },
  {
    q: "What digital marketing services do you offer?",
    a: "SEO and AI search optimisation, social media management and content, performance marketing on Meta Ads and Google Ads, and brand and website strategy, including landing pages built with no-code and AI-assisted tools.",
  },
  {
    q: "Do you work with businesses outside Kozhikode?",
    a: "Yes. I've worked with businesses in Kozhikode and Malappuram, and I'm happy to work with clients anywhere in Kerala, including Kochi and Thiruvananthapuram. I also take on remote projects for businesses across India and abroad.",
  },
  {
    q: "What is GEO, and why does it matter for my business?",
    a: "GEO (Generative Engine Optimization) is about getting your brand mentioned and cited in AI answers from tools like ChatGPT, Google AI Overviews, Gemini and Perplexity. More people now ask AI before they search, so being part of those answers is becoming as important as ranking on Google.",
  },
  {
    q: "How long does SEO take to show results?",
    a: "Technical fixes and on-page improvements can show movement within a few weeks. Steady growth in rankings and organic traffic usually takes three to six months, depending on your competition and where your website starts.",
  },
  {
    q: "Are you available for freelance projects?",
    a: "Yes, I take on a limited number of freelance projects alongside my current role. Share a few details through the form below or message me on WhatsApp and I'll reply within one working day.",
  },
];
