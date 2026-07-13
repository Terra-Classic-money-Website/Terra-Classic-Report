import fs from "node:fs";
import path from "node:path";

export const rootDir = process.cwd();
export const contentDir = path.join(rootDir, "content/docs");
export const generatedDir = path.join(rootDir, "src/docs/generated");

export function walkMarkdown(dir = contentDir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkMarkdown(fullPath);
    if (entry.isFile() && entry.name.endsWith(".md")) return [fullPath];
    return [];
  }).sort((a, b) => a.localeCompare(b));
}

export function stripJsonQuotes(value) {
  const trimmed = value.trim();
  if ((trimmed.startsWith("\"") && trimmed.endsWith("\"")) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    try {
      return JSON.parse(trimmed);
    } catch {
      return trimmed.slice(1, -1);
    }
  }
  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  if (/^-?\d+(?:\.\d+)?$/.test(trimmed)) return Number(trimmed);
  return trimmed;
}

export function parseMarkdownFile(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const frontmatterMatch = raw.match(/^---\n([\s\S]*?)\n---(?:\n+|$)/);
  if (!frontmatterMatch) return { raw, body: raw, metadata: {}, frontmatter: "" };
  const metadata = {};
  for (const line of frontmatterMatch[1].split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim();
    metadata[key] = stripJsonQuotes(value);
  }
  return {
    raw,
    body: raw.slice(frontmatterMatch[0].length),
    metadata,
    frontmatter: frontmatterMatch[1],
  };
}

export function normalizeSlugFromRelative(relativePath) {
  return relativePath.replace(/\.md$/, "");
}

export function pagePathFromSlug(slug) {
  return "/" + slug.replace(/^\/+|\/+$/g, "") + "/";
}

export function normalizeReportHref(href, fromSlug = "") {
  const trimmed = href.trim();
  if (!trimmed || trimmed.startsWith("#") || /^(https?:|mailto:|tel:)/i.test(trimmed)) return trimmed;
  if (trimmed === "/") return "/";
  const [pathPart, hashPart = ""] = trimmed.split("#");
  let normalized;
  if (pathPart.startsWith("/")) {
    normalized = pathPart;
  } else {
    normalized = "/" + path.posix.normalize(path.posix.join(fromSlug, pathPart));
  }
  normalized = normalized.replace(/\.md$/, "").replace(/^\/+/, "/");
  if (!normalized.endsWith("/")) normalized += "/";
  return normalized + (hashPart ? "#" + hashPart : "");
}

export function extractHeadings(body) {
  const headings = [];
  const seen = new Map();
  for (const line of body.split(/\r?\n/)) {
    const match = line.match(/^(#{2,6})\s+(.+)$/);
    if (!match) continue;
    const title = match[2]
      .replace(/#+$/, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_\x60]/g, "")
      .trim();
    const base = slugify(title);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    headings.push({
      depth: match[1].length,
      title,
      id: count === 0 ? base : base + "-" + (count + 1),
    });
  }
  return headings;
}

export function slugify(value) {
  return value
    .toLowerCase()
    .replace(/\x60([^\x60]+)\x60/g, "$1")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function normalizeParityTokens(value) {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function markdownParityText(markdown) {
  return normalizeParityTokens(markdown
    .replace(/^:::video[^\n]*:::$/gm, " ")
    .replace(/^\s*\[Source\]\([^)]+\)\s*$/gm, " ")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/^\s*\*Source:\s*\[([^\]]+)\]\([^)]+\)\*\s*$/gm, " $1 ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*$/gm, " ")
    .replace(/^\s*(?:\*\s*){3,}\s*$/gm, " ")
    .replace(/^\s*(?:[-+*]|\d+\.)\s+/gm, " ")
    .replace(/\\([!"#$%&'()*+,\-./:;<=>?@[\]^_`{|}~])/g, "$1"));
}
