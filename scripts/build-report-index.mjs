import fs from "node:fs";
import path from "node:path";
import {
  contentDir,
  extractHeadings,
  generatedDir,
  normalizeSlugFromRelative,
  pagePathFromSlug,
  parseMarkdownFile,
  walkMarkdown,
} from "./report-utils.mjs";

const markdownFiles = walkMarkdown();
if (markdownFiles.length !== 49) {
  throw new Error("Expected 49 report markdown files including the overview, found " + markdownFiles.length + ".");
}

const requiredFields = [
  "title",
  "description",
  "status",
  "reviewed",
  "section",
  "sectionOrder",
  "articleOrder",
  "sourceUrl",
  "featurebaseArticleId",
  "sourceCreatedAt",
  "sourceUpdatedAt",
  "importedAt",
  "sourceBodySha256",
  "contentSha256",
  "tocDepth",
];

const pages = markdownFiles.map((filePath) => {
  const relativePath = path.relative(contentDir, filePath).replaceAll(path.sep, "/");
  const slug = normalizeSlugFromRelative(relativePath);
  const parsed = parseMarkdownFile(filePath);
  for (const field of requiredFields) {
    if (parsed.metadata[field] === undefined || parsed.metadata[field] === "") {
      throw new Error(relativePath + " is missing required frontmatter field " + field + ".");
    }
  }
  const sectionOrder = Number(parsed.metadata.sectionOrder);
  const articleOrder = Number(parsed.metadata.articleOrder);
  const title = String(parsed.metadata.title);
  return {
    slug,
    path: slug === "start" ? "/" : pagePathFromSlug(slug),
    sourceFile: "content/docs/" + relativePath,
    group: String(parsed.metadata.section),
    navTitle: title,
    navDepth: 0,
    navParent: null,
    navHasChildren: false,
    navOrder: sectionOrder * 100 + articleOrder,
    title,
    description: String(parsed.metadata.description),
    status: parsed.metadata.status,
    reviewed: parsed.metadata.reviewed === true,
    sectionOrder,
    articleOrder,
    sourceUrl: String(parsed.metadata.sourceUrl),
    featurebaseArticleId: String(parsed.metadata.featurebaseArticleId),
    sourceCreatedAt: String(parsed.metadata.sourceCreatedAt),
    sourceUpdatedAt: String(parsed.metadata.sourceUpdatedAt),
    importedAt: String(parsed.metadata.importedAt),
    sourceBodySha256: String(parsed.metadata.sourceBodySha256),
    contentSha256: String(parsed.metadata.contentSha256),
    tocDepth: Number(parsed.metadata.tocDepth),
    headings: extractHeadings(parsed.body),
    body: parsed.body,
    previousSlug: null,
    nextSlug: null,
  };
}).sort((a, b) => {
  if (a.slug === "start") return -1;
  if (b.slug === "start") return 1;
  return a.sectionOrder - b.sectionOrder || a.articleOrder - b.articleOrder;
});

for (let index = 0; index < pages.length; index += 1) {
  pages[index].previousSlug = pages[index - 1]?.slug ?? null;
  pages[index].nextSlug = pages[index + 1]?.slug ?? null;
}

const reportArticles = pages.filter((page) => page.slug !== "start");
const sectionOrders = [...new Set(reportArticles.map((page) => page.sectionOrder))].sort((a, b) => a - b);
const navBlueprint = sectionOrders.map((sectionOrder) => {
  const items = reportArticles.filter((page) => page.sectionOrder === sectionOrder);
  return {
    label: items[0].group,
    items: items.map((page) => ({ type: "page", slug: page.slug, children: [] })),
  };
});

const navArticleCount = navBlueprint.reduce((total, section) => total + section.items.length, 0);
if (navBlueprint.length !== 13 || navArticleCount !== 48) {
  throw new Error("Generated report navigation does not contain 13 sections and 48 articles.");
}

fs.mkdirSync(generatedDir, { recursive: true });
fs.writeFileSync(
  path.join(generatedDir, "reportManifest.ts"),
  "import type { ReportPage } from \"../types\";\n\nexport const reportPages = "
    + JSON.stringify(pages, null, 2) + " satisfies ReportPage[];\n",
);
fs.writeFileSync(
  path.join(generatedDir, "reportNav.ts"),
  "import type { ReportNavBlueprintGroup } from \"../types\";\n\nexport const reportNavBlueprint = "
    + JSON.stringify(navBlueprint, null, 2) + " satisfies ReportNavBlueprintGroup[];\n",
);
fs.writeFileSync(
  path.join(generatedDir, "searchIndex.ts"),
  `import type { ReportSearchEntry } from "../types";
import { reportPages } from "./reportManifest";

export const searchIndex = reportPages.map((page) => ({
  slug: page.slug,
  path: page.path,
  title: page.title,
  description: page.description,
  group: page.group,
  headings: page.headings.map((heading) => heading.title).join(" "),
  text: page.body
    .replace(/:::video[^\\n]*:::/g, " ")
    .replace(/!\\[([^\\]]*)\\]\\([^)]+\\)/g, "$1")
    .replace(/\\[([^\\]]+)\\]\\([^)]+\\)/g, "$1")
    .replace(/[#>*_\\x60|[\\]()]|\\s+-\\s+/g, " ")
    .replace(/\\s+/g, " ")
    .trim(),
})) satisfies ReportSearchEntry[];
`,
);

console.log("Generated report manifest for 49 pages, 13 sections, and 48 article navigation entries.");
