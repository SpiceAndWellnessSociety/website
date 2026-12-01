import fs from "node:fs";
import path from "node:path";
import type { MDXContent } from "mdx/types";
import { slugify } from "./util";

export type ArticleMeta = {
  title: string;
  author: string;
  blurb: string;
  date: string;
};

const dir = path.join(process.cwd(), "content");

export const slugs = fs
  .readdirSync(dir)
  .filter((file) => file.endsWith(".mdx"))
  .map((file) => file.slice(0, -4));

export async function getArticle(slug: string) {
  const mod: { default: MDXContent; metadata: ArticleMeta } = await import(
    `@/content/${slug}.mdx`
  );
  return mod;
}

export function getText(slug: string) {
  return (
    fs
      .readFileSync(path.join(dir, `${slug}.mdx`), "utf-8")
      // drop import/export blocks, JSX, expressions, and markdown syntax so only prose is left
      .replace(/^(import|export) [\s\S]*?\n\s*\n/gm, "")
      .replace(/<[^>]*>|\{[^}]*\}/g, "")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/\[\^[^\]]*\]:?|[*#]/g, "")
      .replace(/\s+/g, " ")
      .trim()
  );
}

export function readTime(slug: string) {
  return Math.max(1, Math.round(getText(slug).split(" ").length / 200));
}

export async function getArticles() {
  const articles = await Promise.all(
    slugs.map(async (slug) => ({
      ...(await getArticle(slug)).metadata,
      slug,
      readTime: readTime(slug),
      headings: getHeadings(slug).map((h) => h.title).join(" "),
      body: getText(slug),
    })),
  );
  return articles.sort((a, b) => b.date.localeCompare(a.date));
}

export function getHeadings(slug: string) {
  const source = fs.readFileSync(path.join(dir, `${slug}.mdx`), "utf-8");
  return [...source.matchAll(/^(##{1,2}) (.+)$/gm)].map(([, hashes, title]) => ({
    level: hashes.length,
    title,
    id: slugify(title),
  }));
}
