// Blog articles live as Markdown files in /content/blog and are edited through the admin panel (/admin).
// The file name is the article's URL slug.
import { Marked } from "marked";
import DOMPurify from "dompurify";
import { parse as parseYaml } from "yaml";

export const categories = ["All", "IVF & IUI", "Male Fertility", "Women's Health", "Guides"];

export const slugify = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const plainText = (md) => md.replace(/[*_`[\]]/g, "").replace(/\(.*?\)/g, "");

const LIGHTBULB =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>';

const markdown = new Marked({
  gfm: true,
  renderer: {
    heading({ tokens, depth, text }) {
      const inner = this.parser.parseInline(tokens);
      const id = depth === 2 ? ` id="${slugify(plainText(text))}"` : "";
      return `<h${depth}${id}>${inner}</h${depth}>\n`;
    },
    // Quotes are shown as highlighted "Good to know" boxes.
    blockquote({ tokens }) {
      return `<aside class="callout">${LIGHTBULB}<div>${this.parser.parse(tokens)}</div></aside>\n`;
    },
  },
});

function parseFile(path, raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const data = match ? parseYaml(match[1]) ?? {} : {};
  const body = (match ? match[2] : raw).trim();
  const slug = path.split("/").pop().replace(/\.md$/, "");

  const date =
    data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? "").slice(0, 10);

  const headings = markdown
    .lexer(body)
    .filter((t) => t.type === "heading" && t.depth === 2)
    .map((t) => plainText(t.text));

  return {
    slug,
    title: data.title ?? slug,
    date,
    category: categories.includes(data.category) ? data.category : "Guides",
    excerpt: data.excerpt ?? "",
    featured: Boolean(data.featured),
    cover: data.cover || null,
    author: data.author || "Hope IVF Care Team",
    reviewer: data.reviewer || null,
    draft: Boolean(data.draft),
    headings,
    html: DOMPurify.sanitize(markdown.parse(body)),
    words: body.split(/\s+/).length,
  };
}

const files = import.meta.glob("../../content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const posts = Object.entries(files)
  .map(([path, raw]) => parseFile(path, raw))
  .filter((p) => !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug) => posts.find((p) => p.slug === slug);

export const readingTime = (post) => Math.max(2, Math.round(post.words / 200));

export const formatDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
