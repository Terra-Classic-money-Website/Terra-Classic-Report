import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {
  contentDir,
  extractHeadings,
  markdownParityText,
  normalizeReportHref,
  normalizeSlugFromRelative,
  pagePathFromSlug,
  parseMarkdownFile,
  walkMarkdown,
} from "./report-utils.mjs";

const root = process.cwd();
const manifestPath = path.join(root, "content/report-import-manifest.json");
const altRegistryPath = path.join(root, "content/report-image-alt-text.json");
const sourceFixturePath = path.join(root, "tests/fixtures/featurebase-source-contract.json");
const requiredFields = [
  "title", "description", "status", "reviewed", "section", "sectionOrder", "articleOrder",
  "sourceUrl", "featurebaseArticleId", "sourceCreatedAt", "sourceUpdatedAt", "importedAt",
  "sourceBodySha256", "contentSha256", "tocDepth",
];
const errors = [];

function sha256(value) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function error(message) {
  errors.push(message);
}

if (!fs.existsSync(manifestPath)) error("content/report-import-manifest.json is missing.");
if (!fs.existsSync(altRegistryPath)) error("content/report-image-alt-text.json is missing.");
if (!fs.existsSync(sourceFixturePath)) error("tests/fixtures/featurebase-source-contract.json is missing.");

const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : null;
const altRegistry = fs.existsSync(altRegistryPath) ? JSON.parse(fs.readFileSync(altRegistryPath, "utf8")) : null;
const sourceFixture = fs.existsSync(sourceFixturePath) ? JSON.parse(fs.readFileSync(sourceFixturePath, "utf8")) : null;
const markdownFiles = walkMarkdown();
const slugs = new Map();
const routes = new Map();
const ids = new Map();
const orders = new Map();
const parsedPages = [];
let imagePlacements = 0;
let videoPlacements = 0;
let tableCount = 0;
let horizontalRuleCount = 0;
let generatedLinkPlacements = 0;

if (markdownFiles.length !== 49) error("Expected 49 markdown pages including the overview, found " + markdownFiles.length + ".");

for (const filePath of markdownFiles) {
  const relativePath = path.relative(contentDir, filePath).replaceAll(path.sep, "/");
  const slug = normalizeSlugFromRelative(relativePath);
  const parsed = parseMarkdownFile(filePath);
  const body = parsed.body;
  const route = slug === "start" ? "/" : pagePathFromSlug(slug);
  parsedPages.push({ filePath, relativePath, slug, route, parsed });

  if (slugs.has(slug)) error(relativePath + ": duplicate slug also used by " + slugs.get(slug) + ".");
  slugs.set(slug, relativePath);
  if (routes.has(route)) error(relativePath + ": duplicate route also used by " + routes.get(route) + ".");
  routes.set(route, relativePath);

  for (const field of requiredFields) {
    if (parsed.metadata[field] === undefined || parsed.metadata[field] === "") {
      error(relativePath + ": missing required frontmatter field " + field + ".");
    }
  }
  if (parsed.metadata.status !== "reviewed" || parsed.metadata.reviewed !== true) {
    error(relativePath + ": every imported report page must be reviewed.");
  }
  if (!String(parsed.metadata.description ?? "").trim() || String(parsed.metadata.description).length > 240) {
    error(relativePath + ": description must contain 1 to 240 characters.");
  }
  if (sha256(body) !== parsed.metadata.contentSha256) {
    error(relativePath + ": contentSha256 does not match the markdown body.");
  }
  if (/^#\s+/m.test(body)) error(relativePath + ": body must not contain an h1.");
  if (/<\/?[a-z][^>]*>/i.test(body)) error(relativePath + ": body contains raw HTML.");
  if (/featurebase-attachments\.com|X-Amz-|data-featurebase|video-token/i.test(body)) {
    error(relativePath + ": body contains a temporary or internal Featurebase attachment reference.");
  }
  if (/Report figure from /.test(body)) error(relativePath + ": body contains fallback image alt text.");

  const featurebaseId = String(parsed.metadata.featurebaseArticleId ?? "");
  if (ids.has(featurebaseId)) error(relativePath + ": duplicate Featurebase ID also used by " + ids.get(featurebaseId) + ".");
  ids.set(featurebaseId, relativePath);
  const order = Number(parsed.metadata.sectionOrder) + ":" + Number(parsed.metadata.articleOrder);
  if (orders.has(order)) error(relativePath + ": duplicate report order also used by " + orders.get(order) + ".");
  orders.set(order, relativePath);

  const headings = extractHeadings(body);
  const headingIds = new Set();
  for (const heading of headings) {
    if (!heading.id) error(relativePath + ": heading does not produce a stable anchor.");
    if (headingIds.has(heading.id)) error(relativePath + ": duplicate resolved heading anchor " + heading.id + ".");
    headingIds.add(heading.id);
  }

  const images = [...body.matchAll(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]+")?\)/g)];
  imagePlacements += images.length;
  for (const [, alt, href] of images) {
    if (!alt.trim()) error(relativePath + ": image " + href + " has empty alt text.");
    if (!href.startsWith("/assets/report/images/")) error(relativePath + ": image is not a local report asset: " + href + ".");
    const imagePath = path.join(root, "public", href.replace(/^\/+/, ""));
    if (!fs.existsSync(imagePath)) error(relativePath + ": image file is missing: " + href + ".");
  }

  const videos = [...body.matchAll(/^:::video src="([^"]+)" poster="([^"]+)" title="([^"]+)" :::$/gm)];
  videoPlacements += videos.length;
  for (const [, src, poster, title] of videos) {
    if (!title.trim()) error(relativePath + ": video title is empty.");
    if (!src.startsWith("/assets/report/videos/")) error(relativePath + ": video source is not local: " + src + ".");
    if (!poster.startsWith("/assets/report/video-posters/")) error(relativePath + ": video poster is not local: " + poster + ".");
    if (!fs.existsSync(path.join(root, "public", src.replace(/^\/+/, "")))) error(relativePath + ": video file is missing: " + src + ".");
    if (!fs.existsSync(path.join(root, "public", poster.replace(/^\/+/, "")))) error(relativePath + ": poster file is missing: " + poster + ".");
  }

  tableCount += body.split(/\r?\n/).filter((line) => {
    const trimmed = line.trim();
    if (!trimmed.startsWith("|") || !trimmed.endsWith("|")) return false;
    const cells = trimmed.slice(1, -1).split("|").map((cell) => cell.trim());
    return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
  }).length;
  horizontalRuleCount += body.split(/\r?\n/).filter((line) => /^(?:\*\s*){3}$|^_{3,}$|^-{3,}$/.test(line.trim())).length;
}

for (const { relativePath, slug, parsed } of parsedPages) {
  const body = parsed.body;
  const links = [...body.matchAll(/(?<!!)\[[^\]]+\]\(([^)\s]+)(?:\s+"[^"]+")?\)/g)];
  if (slug !== "start") generatedLinkPlacements += links.length;
  for (const [, href] of links) {
    if (/^(mailto:|tel:|#)/i.test(href)) continue;
    if (/^https?:/i.test(href)) {
      try {
        new URL(href);
      } catch {
        error(relativePath + ": invalid external URL " + href + ".");
      }
      continue;
    }
    if (href.startsWith("/assets/")) continue;
    const normalized = normalizeReportHref(href, slug);
    const targetPath = normalized.split("#")[0];
    if (!routes.has(targetPath)) error(relativePath + ": broken internal link " + href + " -> " + normalized + ".");
  }
}

if (manifest) {
  if (manifest.helpCenterId !== "vpvxg4bpqjhjc0ie") error("Manifest help-center ID is incorrect.");
  const expectedCounts = {
    sections: 13,
    articles: 48,
    imagePlacements: 40,
    imageBinaries: 34,
    videoPlacements: 14,
    videoBinaries: 14,
    sourceLinkPlacements: 39,
    generatedLinkPlacements: 75,
    sourceTables: 22,
    generatedTables: 22,
    sourceHorizontalRules: 500,
    generatedHorizontalRules: 500,
  };
  for (const [field, expected] of Object.entries(expectedCounts)) {
    if (manifest.counts?.[field] !== expected) error("Manifest " + field + " must be " + expected + ".");
  }
  if (manifest.sections?.length !== 13) error("Manifest must contain 13 sections.");
  if (manifest.articles?.length !== 48) error("Manifest must contain 48 article records.");
  if (manifest.links?.placements?.length !== 39) error("Manifest must contain 39 source link placement records.");
  if (!Array.isArray(manifest.sourceAnomalies) || manifest.sourceAnomalies.length !== 3) {
    error("Manifest must retain the three audited source anomaly records.");
  }

  const manifestById = new Map(manifest.articles.map((article) => [article.featurebaseArticleId, article]));
  for (const page of parsedPages.filter((item) => item.slug !== "start")) {
    const id = String(page.parsed.metadata.featurebaseArticleId);
    const record = manifestById.get(id);
    if (!record) {
      error(page.relativePath + ": missing article record in import manifest.");
      continue;
    }
    if (record.route !== page.route) error(page.relativePath + ": route differs from import manifest.");
    if (record.title !== page.parsed.metadata.title) error(page.relativePath + ": title differs from import manifest.");
    if (record.sourceBodySha256 !== page.parsed.metadata.sourceBodySha256) error(page.relativePath + ": source body hash differs from manifest.");
    if (record.contentSha256 !== page.parsed.metadata.contentSha256) error(page.relativePath + ": content hash differs from manifest.");
    const parityText = markdownParityText(page.parsed.body);
    if (record.textParitySha256 !== sha256(parityText)) error(page.relativePath + ": visible-text parity hash differs from manifest.");
    if (record.textParityWords !== parityText.split(/\s+/).filter(Boolean).length) error(page.relativePath + ": visible-text parity word count differs from manifest.");
  }

  const pageById = new Map(parsedPages.map((page) => [String(page.parsed.metadata.featurebaseArticleId), page]));
  const requiredLinkCounts = new Map();
  for (const placement of manifest.links?.placements ?? []) {
    const key = placement.articleId + "\n" + placement.href;
    requiredLinkCounts.set(key, (requiredLinkCounts.get(key) ?? 0) + 1);
  }
  for (const [key, expected] of requiredLinkCounts) {
    const [articleId, href] = key.split("\n");
    const page = pageById.get(articleId);
    if (!page) {
      error("Source link refers to unknown Featurebase article " + articleId + ".");
      continue;
    }
    const actual = [...page.parsed.body.matchAll(/(?<!!)\[[^\]]+\]\(([^)\s]+)(?:\s+"[^"]+")?\)/g)]
      .filter((match) => match[1] === href).length;
    if (actual < expected) error(page.relativePath + ": source link was not preserved " + href + ".");
  }
}

if (sourceFixture && manifest) {
  if (sourceFixture.helpCenterId !== manifest.helpCenterId || sourceFixture.sourceUrl !== manifest.sourceUrl) {
    error("Source fixture identity differs from the import manifest.");
  }
  if (JSON.stringify(sourceFixture.counts) !== JSON.stringify(manifest.counts)) {
    error("Source fixture counts differ from the import manifest.");
  }
  if (sourceFixture.articles?.length !== 48 || sourceFixture.sections?.length !== 13) {
    error("Source fixture must contain 13 sections and 48 articles.");
  }
  const fixtureById = new Map((sourceFixture.articles ?? []).map((article) => [article.featurebaseArticleId, article]));
  for (const article of manifest.articles) {
    const fixtureArticle = fixtureById.get(article.featurebaseArticleId);
    if (!fixtureArticle || fixtureArticle.sourceBodySha256 !== article.sourceBodySha256
      || fixtureArticle.textParitySha256 !== article.textParitySha256 || fixtureArticle.route !== article.route) {
      error("Source fixture differs from manifest article " + article.featurebaseArticleId + ".");
    }
  }
}

if (altRegistry) {
  const entries = Object.entries(altRegistry.images ?? {});
  if (entries.length !== 34) error("Alt-text registry must contain 34 unique image records.");
  for (const [hash, entry] of entries) {
    if (!entry.alt?.trim()) error("Alt-text registry entry " + hash + " is empty.");
    if (entry.reviewed !== true) error("Alt-text registry entry " + hash + " has not been visually reviewed.");
  }
}

if (imagePlacements !== 40) error("Expected 40 markdown image placements, found " + imagePlacements + ".");
if (videoPlacements !== 14) error("Expected 14 markdown video placements, found " + videoPlacements + ".");
if (tableCount !== 22) error("Expected 22 markdown tables, found " + tableCount + ".");
if (horizontalRuleCount !== 500) error("Expected 500 horizontal rules, found " + horizontalRuleCount + ".");
if (generatedLinkPlacements !== 75) error("Expected 75 generated article links, found " + generatedLinkPlacements + ".");

if (errors.length > 0) {
  console.error("Report validation failed with " + errors.length + " issue(s):");
  for (const item of errors) console.error("- " + item);
  process.exit(1);
}

console.log("Report validation passed: 13 sections, 48 articles, 49 routes, 22 tables, 40 images, 14 videos, 39 preserved source links, 75 generated links, and 500 horizontal rules.");
