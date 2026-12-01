import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";

// Blog posts live as Markdown files in content/blog/. The file name (without .md)
// becomes the URL: content/blog/local-seo-checklist-kerala.md -> /blog/local-seo-checklist-kerala
//
// Each file starts with a front matter block:
// ---
// title: Full headline shown on the page
// metaTitle: Shorter title for Google (optional, keep under ~45 characters)
// description: One or two sentences for Google and the blog list
// date: 2026-12-01
// updated: 2026-12-15 (optional)
// category: SEO
// service: seo-services-kerala (optional, links the post to a service page)
// keywords: local SEO Kerala, Google Business Profile
// ---

const postsDir = join(process.cwd(), "content/blog");

export type PostMeta = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  service?: string;
  keywords: string[];
  readingMinutes: number;
};

export type Post = PostMeta & {
  html: string;
  headings: { id: string; text: string }[];
};

function parseFrontMatter(source: string) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error("Blog post is missing its --- front matter block");
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const index = line.indexOf(":");
    if (index === -1) continue;
    const key = line.slice(0, index).trim();
    const value = line
      .slice(index + 1)
      .trim()
      .replace(/^["'](.*)["']$/, "$1");
    if (key) data[key] = value;
  }
  return { data, body: match[2] };
}

function decodeEntities(text: string) {
  return text
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;|&#\d+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function readPost(slug: string): Post {
  const source = readFileSync(join(postsDir, `${slug}.md`), "utf8");
  const { data, body } = parseFrontMatter(source);
  for (const field of ["title", "description", "date", "category"]) {
    if (!data[field]) throw new Error(`Blog post "${slug}" is missing "${field}"`);
  }

  const headings: { id: string; text: string }[] = [];
  const html = (marked.parse(body, { async: false }) as string).replace(
    /<h2>([\s\S]*?)<\/h2>/g,
    (_, inner: string) => {
      const id = slugify(inner);
      headings.push({ id, text: decodeEntities(inner.replace(/<[^>]+>/g, "")) });
      return `<h2 id="${id}">${inner}</h2>`;
    }
  );
  const words = body.split(/\s+/).filter(Boolean).length;

  return {
    slug,
    title: data.title,
    metaTitle: data.metaTitle || data.title,
    description: data.description,
    date: data.date,
    updated: data.updated || undefined,
    category: data.category,
    service: data.service || undefined,
    keywords: (data.keywords || "")
      .split(",")
      .map((keyword) => keyword.trim())
      .filter(Boolean),
    readingMinutes: Math.max(1, Math.round(words / 200)),
    html,
    headings,
  };
}

// All posts, newest first.
export function getAllPosts(): PostMeta[] {
  return readdirSync(postsDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      // Drop the rendered body from list views.
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { html, headings, ...meta } = readPost(file.replace(/\.md$/, ""));
      return meta;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  const exists = readdirSync(postsDir).includes(`${slug}.md`);
  return exists ? readPost(slug) : undefined;
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
