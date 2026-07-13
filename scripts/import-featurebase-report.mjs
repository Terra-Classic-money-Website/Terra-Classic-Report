import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";
import sharp from "sharp";
import { markdownParityText, normalizeParityTokens } from "./report-utils.mjs";

const ROOT = process.cwd();
const SOURCE_URL = "https://terraclassic.featurebase.app/en/help";
const EXPECTED_HELP_CENTER_ID = "vpvxg4bpqjhjc0ie";
const EXPECTED_COLLECTIONS = 13;
const EXPECTED_ARTICLES = 48;
const EXPECTED_IMAGE_PLACEMENTS = 40;
const EXPECTED_IMAGE_SOURCE_KEYS = 38;
const EXPECTED_IMAGE_BINARIES = 34;
const EXPECTED_VIDEO_PLACEMENTS = 14;
const EXPECTED_SOURCE_LINK_PLACEMENTS = 39;
const EXPECTED_TABLES = 22;
const EXPECTED_HORIZONTAL_RULES = 500;
const WRITE_MODE = process.argv.includes("--write");
const CONTENT_DIR = path.join(ROOT, "content", "docs");
const MANIFEST_PATH = path.join(ROOT, "content", "report-import-manifest.json");
const ALT_TEXT_PATH = path.join(ROOT, "content", "report-image-alt-text.json");
const SOURCE_FIXTURE_PATH = path.join(ROOT, "tests", "fixtures", "featurebase-source-contract.json");
const REPORT_ASSETS_DIR = path.join(ROOT, "public", "assets", "report");
const LOCAL_VIDEO_DIR = path.join(ROOT, "- KNOWLEDGE", "videos");

const ALLOWED_BODY_TAGS = new Set([
  "a", "br", "col", "colgroup", "div", "em", "h1", "h2", "h3", "h4", "hr",
  "img", "li", "ol", "p", "span", "strong", "table", "tbody", "td", "tr", "ul", "video",
]);

const ROUTE_BY_ARTICLE_ID = {
  "7817084": "/01-front-matter/letter-to-readers/",
  "4949567": "/01-front-matter/executive-summary/",
  "2694399": "/02-premise-gift-problem/terra-classic-as-a-gift/",
  "0659423": "/02-premise-gift-problem/historical-context/",
  "7035903": "/03-methodology-evidence/research-method-data-architecture/",
  "6699857": "/03-methodology-evidence/kpi-stack/",
  "8638499": "/03-methodology-evidence/limitations-unknowns-integrity-controls/",
  "4826210": "/04-protocol-network-health/network-overview/",
  "6018396": "/04-protocol-network-health/performance-reliability/",
  "3831157": "/04-protocol-network-health/security-posture-future-threats/",
  "1175621": "/04-protocol-network-health/infrastructure-operational-maturity/",
  "8079343": "/04-protocol-network-health/interoperability-ecosystem-connectivity/",
  "6065201": "/05-validators-decentralization-governance/validator-set-health/",
  "0598711": "/05-validators-decentralization-governance/decentralization-reality-check/",
  "6572410": "/05-validators-decentralization-governance/governance-participation-decision-quality/",
  "0895816": "/05-validators-decentralization-governance/validator-economics-sustainability/",
  "3322212": "/05-validators-decentralization-governance/governance-outcomes-execution-accountability/",
  "2276212": "/06-tokenomics-monetary-market/token-system-overview/",
  "0716730": "/06-tokenomics-monetary-market/supply-inflation-deflation-burns-scenarios/",
  "6210764": "/06-tokenomics-monetary-market/demand-fees-economic-utility/",
  "1778733": "/06-tokenomics-monetary-market/liquidity-market-microstructure-exchanges/",
  "3603384": "/06-tokenomics-monetary-market/ustc-status-risks-constraints/",
  "6753878": "/06-tokenomics-monetary-market/treasury-investments-financial-resources/",
  "5571680": "/07-builders-products-adoption/developer-activity-software-delivery/",
  "1712580": "/07-builders-products-adoption/application-ecosystem-overview/",
  "2408060": "/07-builders-products-adoption/l2-builders-incentive-alignment/",
  "6798746": "/07-builders-products-adoption/user-experience-ux-debt-product-friction/",
  "8661541": "/07-builders-products-adoption/growth-distribution-partnerships-marketing/",
  "0422568": "/08-brand-reputation-community/brand-reality-narrative-coherence/",
  "5211409": "/08-brand-reputation-community/reputation-trust-partner-readiness/",
  "0719375": "/08-brand-reputation-community/information-integrity-reputation-debt/",
  "0411057": "/09-legal-regulatory-compliance/regulatory-landscape/",
  "3348393": "/09-legal-regulatory-compliance/governance-liability-accountability-gaps/",
  "9421812": "/10-competitive-benchmarking/benchmark-framework/",
  "3285448": "/10-competitive-benchmarking/terra-classic-vs-peers/",
  "5455713": "/10-competitive-benchmarking/strategic-swot/",
  "8197174": "/11-diagnosis/root-cause-analysis/",
  "3989506": "/11-diagnosis/red-flags-dealbreakers/",
  "2503893": "/11-diagnosis/risks-if-no-action/",
  "1304579": "/11-diagnosis/scenarios-12-24-months/",
  "4482667": "/12-accountability-proof-measurement/principles-credible-turnaround/",
  "2309102": "/12-accountability-proof-measurement/accountability-fork/",
  "1426966": "/12-accountability-proof-measurement/validator-proof-requirements/",
  "7681329": "/12-accountability-proof-measurement/investor-measurement-system/",
  "1377401": "/12-accountability-proof-measurement/report-accountability-workflow/",
  "2970609": "/13-appendices/validator-duties-post-tfl/",
  "1741238": "/13-appendices/glossary/",
  "4881434": "/13-appendices/data-sources-register/",
};

const VIDEO_TARGET_BY_SOURCE_NAME = {
  "Terra_Classic__State_of_the_Chain.mp4": "executive-summary.mp4",
  "Terra_Classic__State_of_the_Chain - Chapter 1.mp4": "chapter-01.mp4",
  "Terra_Classic__State_of_the_Chain - Chapter 2.mp4": "chapter-02.mp4",
  "Terra_Classic__State_of_the_Chain - Chapter 3.mp4": "chapter-03.mp4",
  "Terra_Classic__State_of_the_Chain - Chapter 4.mp4": "chapter-04.mp4",
  "Terra_Classic__State_of_the_Chain - Chapter 5.mp4": "chapter-05.mp4",
  "Terra_Classic__State_of_the_Chain - Chapter 6.mp4": "chapter-06.mp4",
  "Terra_Classic__State_of_the_Chain - Chapter 7.mp4": "chapter-07.mp4",
  "Terra_Classic__State_of_the_Chain - Chapter 8.mp4": "chapter-08.mp4",
  "Terra_Classic__State_of_the_Chain - Chapter 9.mp4": "chapter-09.mp4",
  "Terra_Classic__State_of_the_Chain - Chapter 10.mp4": "chapter-10.mp4",
  "Terra_Classic__State_of_the_Chain - Chapter 11.mp4": "chapter-11.mp4",
  "Terra_Classic__State_of_the_Chain - Chapter 12.mp4": "chapter-12.mp4",
  "Who_Is_Responsible_for_Terra_Classic_.mp4": "chapter-13-1.mp4",
};

const LOCAL_VIDEO_SOURCE_BY_TARGET = {
  "chapter-13-1.mp4": "Terra_Classic__State_of_the_Chain - Chapter 13.1.mp4",
};

function fail(message) {
  throw new Error(message);
}

function sha256(value) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function jsonFile(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function stableJson(value) {
  return JSON.stringify(value, null, 2) + "\n";
}

function extractNextData(html, url) {
  const match = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  if (!match) fail("Could not find __NEXT_DATA__ at " + url);
  return JSON.parse(match[1]);
}

async function fetchWithRetry(url, type = "text") {
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { "user-agent": "Terra-Classic-Report-Importer/1.0" },
        redirect: "follow",
      });
      if (!response.ok) fail("HTTP " + response.status + " for " + url);
      return type === "buffer" ? Buffer.from(await response.arrayBuffer()) : await response.text();
    } catch (error) {
      lastError = error;
      if (attempt < 4) await new Promise((resolve) => setTimeout(resolve, attempt * 500));
    }
  }
  throw lastError;
}

async function mapWithConcurrency(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  async function run() {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await worker(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, run));
  return results;
}

function attribute(tag, name) {
  const match = tag.match(new RegExp("\\s" + name + "=\"([^\"]*)\"", "i"));
  if (!match) return "";
  return match[1]
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", "\"")
    .replaceAll("&#39;", "'");
}

function mediaTags(body, tagName) {
  return body.match(new RegExp("<" + tagName + "\\b[^>]*>", "gi")) ?? [];
}

function markdownTableCount(markdown) {
  return markdown.split(/\r?\n/).filter((line) => {
    const trimmed = line.trim();
    if (!trimmed.startsWith("|") || !trimmed.endsWith("|")) return false;
    const cells = trimmed.slice(1, -1).split("|").map((cell) => cell.trim());
    return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
  }).length;
}

function markdownHorizontalRuleCount(markdown) {
  return markdown.split(/\r?\n/).filter((line) => /^(?:\*\s*){3}$|^_{3,}$|^-{3,}$/.test(line.trim())).length;
}

function decodeHtmlEntities(value) {
  const named = { amp: "&", apos: "'", gt: ">", lt: "<", nbsp: " ", quot: "\"" };
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, code) => {
    if (code[0] === "#") {
      const point = code[1].toLowerCase() === "x" ? Number.parseInt(code.slice(2), 16) : Number.parseInt(code.slice(1), 10);
      return Number.isFinite(point) ? String.fromCodePoint(point) : entity;
    }
    return named[code.toLowerCase()] ?? entity;
  });
}

export function htmlParityText(html) {
  return normalizeParityTokens(decodeHtmlEntities(html
    .replace(/<video\b[^>]*>[\s\S]*?<\/video>/gi, " ")
    .replace(/<img\b[^>]*>/gi, (tag) => " " + attribute(tag, "data-caption") + " ")
    .replace(/<br\s*\/?\s*>/gi, " ")
    .replace(/<\/?(?:div|h[1-6]|hr|li|ol|p|table|tbody|td|tr|ul)\b[^>]*>/gi, " ")
    .replace(/<[^>]+>/g, " ")));
}

export function canonicalSourceBody(body) {
  return body.replace(/<(img|video)\b[^>]*>/gi, (tag) => tag
    .replace(/\ssrc="[^"]*"/i, " src=\"[attachment]\"")
    .replace(/data-featurebase-content-key="eyJ[^"]+"/i, "data-featurebase-content-key=\"[video-token]\""));
}

function assertBodyTags(article) {
  const found = new Set();
  for (const match of article.body.matchAll(/<([a-z][a-z0-9]*)\b/gi)) found.add(match[1].toLowerCase());
  const unexpected = [...found].filter((tag) => !ALLOWED_BODY_TAGS.has(tag));
  if (unexpected.length > 0) fail(article.title + " contains unsupported HTML tags: " + unexpected.join(", "));
  return [...found].sort();
}

function slugifyAsset(value) {
  return value
    .normalize("NFKD")
    .replace(/[^\x00-\x7F]/g, "")
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "figure";
}

function plainText(markdown) {
  return markdown
    .replace(/:::video[^\n]*:::/g, "")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_\x60>#~-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function deriveDescription(markdown) {
  const blocks = markdown.split(/\n{2,}/);
  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith(":::video") || trimmed.startsWith("![") || trimmed.startsWith("|")) continue;
    const text = plainText(trimmed);
    if (text.length < 30) continue;
    return text.length <= 220 ? text : text.slice(0, 217).replace(/\s+\S*$/, "") + "...";
  }
  const text = plainText(markdown);
  return text.length <= 220 ? text : text.slice(0, 217).replace(/\s+\S*$/, "") + "...";
}

function yamlString(value) {
  return JSON.stringify(String(value));
}

function frontmatter(metadata) {
  const ordered = [
    ["title", yamlString(metadata.title)],
    ["description", yamlString(metadata.description)],
    ["status", "reviewed"],
    ["reviewed", "true"],
    ["section", yamlString(metadata.section)],
    ["sectionOrder", String(metadata.sectionOrder)],
    ["articleOrder", String(metadata.articleOrder)],
    ["sourceUrl", yamlString(metadata.sourceUrl)],
    ["featurebaseArticleId", yamlString(metadata.featurebaseArticleId)],
    ["sourceCreatedAt", yamlString(metadata.sourceCreatedAt)],
    ["sourceUpdatedAt", yamlString(metadata.sourceUpdatedAt)],
    ["importedAt", yamlString(metadata.importedAt)],
    ["sourceBodySha256", yamlString(metadata.sourceBodySha256)],
    ["contentSha256", yamlString(metadata.contentSha256)],
    ["tocDepth", String(metadata.tocDepth)],
  ];
  return "---\n" + ordered.map(([key, value]) => key + ": " + value).join("\n") + "\n---\n\n";
}

export function routeToRelativeFile(route) {
  return route.replace(/^\/|\/$/g, "") + ".md";
}

function videoDirective(sourceName, articleTitle) {
  const target = VIDEO_TARGET_BY_SOURCE_NAME[sourceName];
  if (!target) fail("No local video mapping for " + sourceName);
  const base = target.replace(/\.mp4$/, "");
  const title = articleTitle.replaceAll("\"", "&quot;");
  return "\n\n:::video src=\"/assets/report/videos/" + target + "\" poster=\"/assets/report/video-posters/" + base + ".jpg\" title=\"" + title + "\" :::\n\n";
}

function createTurndown(article, imageByKey, altRegistry) {
  const service = new TurndownService({
    bulletListMarker: "-",
    codeBlockStyle: "fenced",
    emDelimiter: "*",
    headingStyle: "atx",
    strongDelimiter: "**",
  });
  service.use(gfm);

  service.addRule("reportHeadingShift", {
    filter: ["h1", "h2", "h3", "h4"],
    replacement(content, node) {
      const sourceDepth = Number(node.nodeName.slice(1));
      return "\n\n" + "#".repeat(Math.min(sourceDepth + 1, 6)) + " " + content.trim() + "\n\n";
    },
  });

  service.addRule("reportImage", {
    filter: "img",
    replacement(_content, node) {
      const key = node.getAttribute("data-featurebase-content-key") ?? "";
      const image = imageByKey.get(key);
      if (!image) fail(article.title + " references an image that was not imported: " + key);
      const registryEntry = altRegistry.images[image.sha256];
      const alt = (registryEntry?.alt || "Report figure from " + article.title).replaceAll("]", "\\]");
      const caption = node.getAttribute("data-caption")?.trim() ?? "";
      let output = "![" + alt + "](" + image.localPath + ")";
      if (/^https?:\/\//i.test(caption)) output += "\n\n*Source: [" + caption + "](" + caption + ")*";
      else if (caption) output += "\n\n*" + caption + "*";
      return "\n\n" + output + "\n\n";
    },
  });

  service.addRule("reportVideo", {
    filter: "video",
    replacement(_content, node) {
      const sourceName = node.getAttribute("data-featurebase-content-filename") ?? "";
      return videoDirective(sourceName, article.title);
    },
  });

  service.addRule("layoutDiv", {
    filter: "div",
    replacement(content) {
      return "\n\n" + content + "\n\n";
    },
  });

  service.addRule("reportTable", {
    filter: "table",
    replacement(_content, node) {
      const rows = Array.from(node.querySelectorAll("tr"));
      if (rows.length === 0) return "";
      const matrix = rows.map((row) => Array.from(row.children)
        .filter((cell) => cell.nodeName === "TD" || cell.nodeName === "TH")
        .map((cell) => {
          const colspan = Number(cell.getAttribute("colspan") || "1");
          const rowspan = Number(cell.getAttribute("rowspan") || "1");
          if (colspan !== 1 || rowspan !== 1) {
            fail(article.title + " contains a table with unsupported merged cells.");
          }
          return service.turndown(cell.innerHTML)
            .replace(/\n+/g, " ")
            .replace(/\s+/g, " ")
            .replace(/\|/g, "\\|")
            .trim();
        }));
      const columnCount = Math.max(...matrix.map((row) => row.length));
      if (columnCount === 0) return "";
      const normalizedRows = matrix.map((row) => [
        ...row,
        ...Array.from({ length: columnCount - row.length }, () => ""),
      ]);
      const lines = [];
      lines.push("| " + normalizedRows[0].join(" | ") + " |");
      lines.push("| " + Array.from({ length: columnCount }, () => "---").join(" | ") + " |");
      for (const row of normalizedRows.slice(1)) lines.push("| " + row.join(" | ") + " |");
      return "\n\n" + lines.join("\n") + "\n\n";
    },
  });

  return service;
}

export function normalizeMarkdown(markdown) {
  return markdown
    .replace(/\r\n/g, "\n")
    // Preserve Turndown's intentional hard breaks without committing trailing spaces.
    .replace(/(\S)[ \t]{2,}(?=\n)/g, "$1\\")
    .replace(/[ \t]+$/gm, "")
    .replace(/\n[ \t]+\n/g, "\n\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim() + "\n";
}

function maxTocDepth(markdown) {
  const depths = [...markdown.matchAll(/^(#{2,6})\s+/gm)].map((match) => match[1].length);
  if (depths.length === 0) return 2;
  return Math.min(Math.max(...depths), 3);
}

function ffprobe(filePath) {
  const result = spawnSync("ffprobe", [
    "-v", "error", "-show_entries", "format=duration,size:stream=codec_type,codec_name,width,height",
    "-of", "json", filePath,
  ], { encoding: "utf8" });
  if (result.status !== 0) fail("ffprobe failed for " + filePath + ": " + result.stderr);
  return JSON.parse(result.stdout);
}

function generatePoster(videoPath, posterPath) {
  const result = spawnSync("ffmpeg", [
    "-hide_banner", "-loglevel", "error", "-y", "-ss", "1", "-i", videoPath,
    "-frames:v", "1", "-vf", "scale=960:-2", "-q:v", "3", posterPath,
  ], { encoding: "utf8" });
  if (result.status !== 0) fail("ffmpeg poster generation failed for " + videoPath + ": " + result.stderr);
}

function replaceDirectory(newDir, targetDir) {
  const backup = targetDir + ".backup-" + process.pid;
  fs.rmSync(backup, { recursive: true, force: true });
  if (fs.existsSync(targetDir)) fs.renameSync(targetDir, backup);
  try {
    fs.mkdirSync(path.dirname(targetDir), { recursive: true });
    fs.renameSync(newDir, targetDir);
    fs.rmSync(backup, { recursive: true, force: true });
  } catch (error) {
    fs.rmSync(targetDir, { recursive: true, force: true });
    if (fs.existsSync(backup)) fs.renameSync(backup, targetDir);
    throw error;
  }
}

function articleSourceRecord(article, collection, sectionOrder, articleOrder) {
  const route = ROUTE_BY_ARTICLE_ID[article.articleId];
  if (!route) fail("Missing target route for Featurebase article " + article.articleId + " (" + article.title + ")");
  if (!article.isPublished || article.state !== "live" || article.locale !== "en") {
    fail("Article is not live published English content: " + article.title);
  }
  const tags = assertBodyTags(article);
  const imageTags = mediaTags(article.body, "img");
  const videoTags = mediaTags(article.body, "video");
  const linkTags = mediaTags(article.body, "a");
  const tableTags = mediaTags(article.body, "table");
  const horizontalRuleTags = mediaTags(article.body, "hr");
  return {
    ...article,
    collection,
    sectionOrder,
    articleOrder,
    route,
    tags,
    sourceBodySha256: sha256(canonicalSourceBody(article.body)),
    imageTags,
    videoTags,
    linkTags,
    tableTags,
    horizontalRuleTags,
  };
}

async function loadLiveSource() {
  const homeHtml = await fetchWithRetry(SOURCE_URL);
  const docsData = extractNextData(homeHtml, SOURCE_URL).props?.pageProps?.docsData;
  if (!docsData) fail("Featurebase root did not contain docsData.");
  if (docsData.helpCenterId !== EXPECTED_HELP_CENTER_ID) fail("Unexpected Featurebase help-center ID.");
  if (docsData.locale !== "en" || !docsData.isPublic) fail("Featurebase help center is not public English content.");
  if (docsData.structure.length !== EXPECTED_COLLECTIONS) {
    fail("Expected " + EXPECTED_COLLECTIONS + " collections, found " + docsData.structure.length + ".");
  }

  const indexItems = [];
  docsData.structure.forEach((collection, collectionIndex) => {
    collection.structure.forEach((article, articleIndex) => {
      indexItems.push({ collection, collectionIndex, article, articleIndex });
    });
  });
  if (indexItems.length !== EXPECTED_ARTICLES) {
    fail("Expected " + EXPECTED_ARTICLES + " articles, found " + indexItems.length + ".");
  }
  if (new Set(indexItems.map((item) => item.article.articleId)).size !== EXPECTED_ARTICLES
    || new Set(docsData.structure.map((collection) => collection.collectionId)).size !== EXPECTED_COLLECTIONS) {
    fail("Featurebase contains duplicate article or collection IDs.");
  }

  const articles = await mapWithConcurrency(indexItems, 4, async (item) => {
    const html = await fetchWithRetry(item.article.featurebaseUrl);
    const articleData = extractNextData(html, item.article.featurebaseUrl).props?.pageProps?.articleData;
    if (!articleData) fail("Featurebase article did not contain articleData: " + item.article.featurebaseUrl);
    if (articleData.articleId !== item.article.articleId || articleData.parentId !== item.collection.collectionId) {
      fail("Article index/detail identity mismatch for " + item.article.title);
    }
    if (articleData.title !== item.article.title) fail("Article title mismatch for ID " + articleData.articleId);
    return articleSourceRecord(articleData, item.collection, item.collectionIndex + 1, item.articleIndex + 1);
  });

  const imagePlacements = articles.flatMap((article) => article.imageTags.map((tag, placementIndex) => ({
    articleId: article.articleId,
    articleTitle: article.title,
    placementIndex: placementIndex + 1,
    key: attribute(tag, "data-featurebase-content-key"),
    sourceFilename: attribute(tag, "data-featurebase-content-filename"),
    caption: attribute(tag, "data-caption"),
    signedUrl: attribute(tag, "src"),
  })));
  const videoPlacements = articles.flatMap((article) => article.videoTags.map((tag, placementIndex) => ({
    articleId: article.articleId,
    articleTitle: article.title,
    placementIndex: placementIndex + 1,
    sourceFilename: attribute(tag, "data-featurebase-content-filename"),
  })));
  const linkPlacements = articles.flatMap((article) => article.linkTags.map((tag, placementIndex) => ({
    articleId: article.articleId,
    articleTitle: article.title,
    placementIndex: placementIndex + 1,
    href: attribute(tag, "href"),
  })));

  if (imagePlacements.length !== EXPECTED_IMAGE_PLACEMENTS) {
    fail("Expected " + EXPECTED_IMAGE_PLACEMENTS + " image placements, found " + imagePlacements.length + ".");
  }
  if (new Set(imagePlacements.map((placement) => placement.key)).size !== EXPECTED_IMAGE_SOURCE_KEYS) {
    fail("Expected " + EXPECTED_IMAGE_SOURCE_KEYS + " unique Featurebase image keys.");
  }
  if (videoPlacements.length !== EXPECTED_VIDEO_PLACEMENTS) {
    fail("Expected " + EXPECTED_VIDEO_PLACEMENTS + " video placements, found " + videoPlacements.length + ".");
  }
  if (linkPlacements.length !== EXPECTED_SOURCE_LINK_PLACEMENTS || linkPlacements.some((placement) => !placement.href)) {
    fail("Expected " + EXPECTED_SOURCE_LINK_PLACEMENTS + " valid source link placements, found " + linkPlacements.length + ".");
  }
  for (const placement of linkPlacements) {
    try {
      new URL(placement.href);
    } catch {
      fail("Invalid source link in " + placement.articleTitle + ": " + placement.href);
    }
  }
  const sourceTables = articles.reduce((total, article) => total + article.tableTags.length, 0);
  const sourceHorizontalRules = articles.reduce((total, article) => total + article.horizontalRuleTags.length, 0);
  if (sourceTables !== EXPECTED_TABLES || sourceHorizontalRules !== EXPECTED_HORIZONTAL_RULES) {
    fail("Expected " + EXPECTED_TABLES + " tables and " + EXPECTED_HORIZONTAL_RULES
      + " horizontal rules, found " + sourceTables + " and " + sourceHorizontalRules + ".");
  }
  if (articles.some((article) => article.description)) {
    fail("Featurebase now contains an article description; the audited deterministic SEO-description contract must be reviewed.");
  }

  const actualVideoNames = [...new Set(videoPlacements.map((item) => item.sourceFilename))].sort();
  const expectedVideoNames = Object.keys(VIDEO_TARGET_BY_SOURCE_NAME).sort();
  if (JSON.stringify(actualVideoNames) !== JSON.stringify(expectedVideoNames)) {
    fail("Live video filenames do not match the local original-video contract. Live: "
      + JSON.stringify(actualVideoNames) + ". Expected: " + JSON.stringify(expectedVideoNames) + ".");
  }

  return { docsData, articles, imagePlacements, videoPlacements, linkPlacements, sourceTables, sourceHorizontalRules };
}

function sourceComparison(live, manifest) {
  const issues = [];
  if (!manifest) return ["No report import manifest exists."];
  if (manifest.helpCenterId !== live.docsData.helpCenterId) issues.push("Help-center ID changed.");
  if (manifest.sections.length !== live.docsData.structure.length) issues.push("Section count changed.");
  if (manifest.articles.length !== live.articles.length) issues.push("Article count changed.");
  if (manifest.counts.sourceLinkPlacements !== live.linkPlacements.length) issues.push("Source link count changed.");
  if (manifest.counts.sourceTables !== live.sourceTables) issues.push("Source table count changed.");
  if (manifest.counts.sourceHorizontalRules !== live.sourceHorizontalRules) issues.push("Source horizontal-rule count changed.");
  if (manifest.title !== live.docsData.title || manifest.description !== live.docsData.description) issues.push("Help-center title or description changed.");
  const currentSectionById = new Map(manifest.sections.map((section) => [section.featurebaseCollectionId, section]));
  for (const [index, section] of live.docsData.structure.entries()) {
    const current = currentSectionById.get(section.collectionId);
    if (!current || current.order !== index + 1 || current.name !== section.name) issues.push("Section contract changed: " + section.name + ".");
  }
  const existingById = new Map(manifest.articles.map((article) => [article.featurebaseArticleId, article]));
  for (const article of live.articles) {
    const existing = existingById.get(article.articleId);
    if (!existing) {
      issues.push("New article: " + article.title + " (" + article.articleId + ")");
      continue;
    }
    if (existing.title !== article.title) issues.push("Title changed for " + article.articleId + ".");
    if (existing.sourceBodySha256 !== article.sourceBodySha256) issues.push("Body changed for " + article.title + ".");
    if (existing.sourceUpdatedAt !== article.docUpdatedAt) issues.push("Updated timestamp changed for " + article.title + ".");
    if (existing.route !== article.route) issues.push("Route contract changed for " + article.title + ".");
  }
  const liveIds = new Set(live.articles.map((article) => article.articleId));
  for (const article of manifest.articles) {
    if (!liveIds.has(article.featurebaseArticleId)) issues.push("Removed article: " + article.title + " (" + article.featurebaseArticleId + ")");
  }
  return issues;
}

async function importImages(live, tempImagesDir, existingAltRegistry) {
  const uniqueByKey = new Map();
  for (const placement of live.imagePlacements) {
    if (!placement.key || !placement.signedUrl || !placement.sourceFilename) {
      fail("Image placement is missing a Featurebase key, URL, or filename in " + placement.articleTitle);
    }
    if (!uniqueByKey.has(placement.key)) uniqueByKey.set(placement.key, placement);
  }
  if (uniqueByKey.size !== EXPECTED_IMAGE_SOURCE_KEYS) {
    fail("Expected " + EXPECTED_IMAGE_SOURCE_KEYS + " unique Featurebase image keys, found " + uniqueByKey.size + ".");
  }
  const downloads = await mapWithConcurrency([...uniqueByKey.values()], 4, async (placement) => {
    const buffer = await fetchWithRetry(placement.signedUrl, "buffer");
    const hash = sha256(buffer);
    const metadata = await sharp(buffer).metadata();
    if (metadata.format !== "png" || !metadata.width || !metadata.height) {
      fail("Unexpected image format or dimensions for " + placement.sourceFilename);
    }
    return { ...placement, buffer, sha256: hash, width: metadata.width, height: metadata.height };
  });

  const binaryByHash = new Map();
  for (const item of downloads) {
    if (!binaryByHash.has(item.sha256)) binaryByHash.set(item.sha256, item);
  }
  fs.mkdirSync(tempImagesDir, { recursive: true });
  const binaryRecords = [];
  for (const [hash, item] of binaryByHash) {
    const filename = slugifyAsset(item.sourceFilename) + "-" + hash.slice(0, 8) + ".png";
    fs.writeFileSync(path.join(tempImagesDir, filename), item.buffer);
    binaryRecords.push({
      sha256: hash,
      localPath: "/assets/report/images/" + filename,
      bytes: item.buffer.length,
      width: item.width,
      height: item.height,
      sourceFilename: item.sourceFilename,
    });
  }
  binaryRecords.sort((a, b) => a.localPath.localeCompare(b.localPath));
  if (binaryRecords.length !== EXPECTED_IMAGE_BINARIES) {
    fail("Expected " + EXPECTED_IMAGE_BINARIES + " unique image binaries, found " + binaryRecords.length + ".");
  }
  const binaryRecordByHash = new Map(binaryRecords.map((item) => [item.sha256, item]));
  const imageByKey = new Map();
  for (const item of downloads) imageByKey.set(item.key, binaryRecordByHash.get(item.sha256));

  const altRegistry = {
    schemaVersion: 1,
    images: { ...(existingAltRegistry.images ?? {}) },
  };
  for (const binary of binaryRecords) {
    if (!altRegistry.images[binary.sha256]) {
      const first = downloads.find((item) => item.sha256 === binary.sha256);
      altRegistry.images[binary.sha256] = {
        alt: "Report figure from " + first.articleTitle,
        reviewed: false,
        sourceFilename: first.sourceFilename,
      };
    }
  }
  for (const hash of Object.keys(altRegistry.images)) {
    if (!binaryRecordByHash.has(hash)) delete altRegistry.images[hash];
  }
  return { imageByKey, binaryRecords, altRegistry };
}

function importVideos(tempVideosDir, tempPostersDir) {
  if (!fs.existsSync(LOCAL_VIDEO_DIR)) fail("Original video directory is missing: " + LOCAL_VIDEO_DIR);
  fs.mkdirSync(tempVideosDir, { recursive: true });
  fs.mkdirSync(tempPostersDir, { recursive: true });
  const records = [];
  for (const [featurebaseName, targetName] of Object.entries(VIDEO_TARGET_BY_SOURCE_NAME)) {
    const sourceName = LOCAL_VIDEO_SOURCE_BY_TARGET[targetName] ?? featurebaseName;
    const sourcePath = path.join(LOCAL_VIDEO_DIR, sourceName);
    if (!fs.existsSync(sourcePath)) fail("Original video is missing: " + sourcePath);
    const targetPath = path.join(tempVideosDir, targetName);
    fs.copyFileSync(sourcePath, targetPath);
    const sourceHash = sha256(fs.readFileSync(sourcePath));
    const targetHash = sha256(fs.readFileSync(targetPath));
    if (sourceHash !== targetHash) fail("Video copy hash mismatch for " + sourceName);
    const probe = ffprobe(targetPath);
    const videoStream = probe.streams.find((stream) => stream.codec_type === "video");
    const audioStream = probe.streams.find((stream) => stream.codec_type === "audio");
    if (videoStream?.codec_name !== "h264" || audioStream?.codec_name !== "aac") {
      fail("Unexpected video/audio codec for " + sourceName);
    }
    const posterName = targetName.replace(/\.mp4$/, ".jpg");
    const posterPath = path.join(tempPostersDir, posterName);
    generatePoster(targetPath, posterPath);
    const posterBuffer = fs.readFileSync(posterPath);
    records.push({
      sourceFilename: sourceName,
      featurebaseFilename: featurebaseName,
      localPath: "/assets/report/videos/" + targetName,
      posterPath: "/assets/report/video-posters/" + posterName,
      posterSha256: sha256(posterBuffer),
      posterBytes: posterBuffer.length,
      sha256: targetHash,
      bytes: Number(probe.format.size),
      durationSeconds: Number(Number(probe.format.duration).toFixed(3)),
      width: videoStream.width,
      height: videoStream.height,
      videoCodec: videoStream.codec_name,
      audioCodec: audioStream.codec_name,
    });
  }
  return records.sort((a, b) => a.localPath.localeCompare(b.localPath));
}

function writeArticleMarkdown(live, tempContentDir, imageByKey, altRegistry, importedAt) {
  const records = [];
  for (const article of live.articles) {
    const markdown = normalizeMarkdown(createTurndown(article, imageByKey, altRegistry).turndown(article.body));
    const sourceParityText = htmlParityText(article.body);
    const generatedParityText = markdownParityText(markdown);
    if (sourceParityText !== generatedParityText) {
      fail("Normalized text parity failed for " + article.title + " (source words "
        + sourceParityText.split(/\s+/).length + ", markdown words " + generatedParityText.split(/\s+/).length + ").");
    }
    const description = deriveDescription(markdown);
    const contentSha256 = sha256(markdown);
    const generatedLinkPlacements = [...markdown.matchAll(/(?<!!)\[[^\]]+\]\(([^)\s]+)(?:\s+"[^"]+")?\)/g)].length;
    const metadata = {
      title: article.title,
      description,
      section: article.collection.name,
      sectionOrder: article.sectionOrder,
      articleOrder: article.articleOrder,
      sourceUrl: article.featurebaseUrl,
      featurebaseArticleId: article.articleId,
      sourceCreatedAt: article.docCreatedAt,
      sourceUpdatedAt: article.docUpdatedAt,
      importedAt,
      sourceBodySha256: article.sourceBodySha256,
      contentSha256,
      tocDepth: maxTocDepth(markdown),
    };
    const relativeFile = routeToRelativeFile(article.route);
    const target = path.join(tempContentDir, relativeFile);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, frontmatter(metadata) + markdown);
    records.push({
      featurebaseArticleId: article.articleId,
      title: article.title,
      section: article.collection.name,
      sectionOrder: article.sectionOrder,
      articleOrder: article.articleOrder,
      route: article.route,
      sourceFile: "content/docs/" + relativeFile,
      sourceUrl: article.featurebaseUrl,
      sourceCreatedAt: article.docCreatedAt,
      sourceUpdatedAt: article.docUpdatedAt,
      sourceBodySha256: article.sourceBodySha256,
      contentSha256,
      description,
      wordCount: plainText(markdown).split(/\s+/).filter(Boolean).length,
      tagInventory: article.tags,
      imagePlacements: article.imageTags.length,
      videoPlacements: article.videoTags.length,
      sourceLinkPlacements: article.linkTags.length,
      generatedLinkPlacements,
      textParitySha256: sha256(sourceParityText),
      textParityWords: sourceParityText.split(/\s+/).filter(Boolean).length,
      sourceTablePlacements: article.tableTags.length,
      generatedTablePlacements: markdownTableCount(markdown),
      sourceHorizontalRules: article.horizontalRuleTags.length,
      generatedHorizontalRules: markdownHorizontalRuleCount(markdown),
    });
  }
  return records;
}

function writeOverview(live, tempContentDir, importedAt) {
  const description = live.docsData.description.split(/\n\s*\n/)[0].trim();
  const bodyLines = ["## Read the report", ""];
  for (const collection of live.docsData.structure) {
    bodyLines.push("### " + collection.name, "");
    for (const article of collection.structure) {
      bodyLines.push("- [" + article.title + "](" + ROUTE_BY_ARTICLE_ID[article.articleId] + ")");
    }
    bodyLines.push("");
  }
  const markdown = normalizeMarkdown(bodyLines.join("\n"));
  const sourceBody = JSON.stringify({
    title: live.docsData.title,
    description: live.docsData.description,
    structure: live.docsData.structure.map((collection) => ({
      collectionId: collection.collectionId,
      name: collection.name,
      articles: collection.structure.map((article) => ({ articleId: article.articleId, title: article.title })),
    })),
  });
  const metadata = {
    title: live.docsData.title,
    description,
    section: "Report overview",
    sectionOrder: 0,
    articleOrder: 0,
    sourceUrl: SOURCE_URL,
    featurebaseArticleId: EXPECTED_HELP_CENTER_ID,
    sourceCreatedAt: live.docsData.createdAt,
    sourceUpdatedAt: live.docsData.updatedAt,
    importedAt,
    sourceBodySha256: sha256(sourceBody),
    contentSha256: sha256(markdown),
    tocDepth: 3,
  };
  fs.writeFileSync(path.join(tempContentDir, "start.md"), frontmatter(metadata) + markdown);
}

function buildManifest(live, articleRecords, imageImport, videoRecords, importedAt) {
  const imagePlacements = live.imagePlacements.map((placement) => {
    const binary = imageImport.imageByKey.get(placement.key);
    return {
      articleId: placement.articleId,
      placementIndex: placement.placementIndex,
      featurebaseContentKey: placement.key,
      sourceFilename: placement.sourceFilename,
      caption: placement.caption,
      localPath: binary.localPath,
      sha256: binary.sha256,
    };
  });
  return {
    schemaVersion: 1,
    importerVersion: 1,
    importedAt,
    sourceUrl: SOURCE_URL,
    helpCenterId: live.docsData.helpCenterId,
    locale: live.docsData.locale,
    title: live.docsData.title,
    description: live.docsData.description,
    sourceCreatedAt: live.docsData.createdAt,
    sourceUpdatedAt: live.docsData.updatedAt,
    counts: {
      sections: live.docsData.structure.length,
      articles: articleRecords.length,
      imagePlacements: imagePlacements.length,
      imageBinaries: imageImport.binaryRecords.length,
      videoPlacements: live.videoPlacements.length,
      videoBinaries: videoRecords.length,
      sourceLinkPlacements: live.linkPlacements.length,
      generatedLinkPlacements: articleRecords.reduce((total, article) => total + article.generatedLinkPlacements, 0),
      sourceTables: live.sourceTables,
      generatedTables: articleRecords.reduce((total, article) => total + article.generatedTablePlacements, 0),
      sourceHorizontalRules: live.sourceHorizontalRules,
      generatedHorizontalRules: articleRecords.reduce((total, article) => total + article.generatedHorizontalRules, 0),
      articleWords: articleRecords.reduce((total, article) => total + article.wordCount, 0),
    },
    sections: live.docsData.structure.map((collection, index) => ({
      featurebaseCollectionId: collection.collectionId,
      order: index + 1,
      name: collection.name,
      sourceUrl: collection.featurebaseUrl,
      articleCount: collection.structure.length,
    })),
    articles: articleRecords,
    images: {
      binaries: imageImport.binaryRecords.map((binary) => ({
        ...binary,
        altReviewed: imageImport.altRegistry.images[binary.sha256]?.reviewed === true,
      })),
      placements: imagePlacements,
    },
    videos: {
      binaries: videoRecords,
      placements: live.videoPlacements.map((placement) => ({
        ...placement,
        localPath: "/assets/report/videos/" + VIDEO_TARGET_BY_SOURCE_NAME[placement.sourceFilename],
      })),
    },
    links: {
      placements: live.linkPlacements.map(({ articleId, placementIndex, href }) => ({ articleId, placementIndex, href })),
    },
    sourceAnomalies: [
      {
        code: "empty-article-descriptions",
        count: live.articles.filter((article) => !article.description).length,
        handling: "SEO descriptions are derived deterministically from the first meaningful source paragraph.",
      },
      {
        code: "source-title-formatting-preserved",
        articleIds: ["3285448", "1426966", "2970609", "1741238"],
        handling: "Source punctuation and spacing remain verbatim during parity import.",
      },
      {
        code: "appendix-video-local-filename-differs",
        articleId: "2970609",
        featurebaseFilename: "Who_Is_Responsible_for_Terra_Classic_.mp4",
        localOriginalFilename: "Terra_Classic__State_of_the_Chain - Chapter 13.1.mp4",
        handling: "The owner-supplied original is copied byte-for-byte to chapter-13-1.mp4.",
      },
    ],
  };
}

function buildSourceFixture(manifest) {
  return {
    schemaVersion: 1,
    sourceUrl: manifest.sourceUrl,
    helpCenterId: manifest.helpCenterId,
    locale: manifest.locale,
    title: manifest.title,
    description: manifest.description,
    sourceCreatedAt: manifest.sourceCreatedAt,
    sourceUpdatedAt: manifest.sourceUpdatedAt,
    counts: manifest.counts,
    sections: manifest.sections,
    articles: manifest.articles.map((article) => ({
      featurebaseArticleId: article.featurebaseArticleId,
      title: article.title,
      section: article.section,
      sectionOrder: article.sectionOrder,
      articleOrder: article.articleOrder,
      route: article.route,
      sourceUrl: article.sourceUrl,
      sourceCreatedAt: article.sourceCreatedAt,
      sourceUpdatedAt: article.sourceUpdatedAt,
      sourceBodySha256: article.sourceBodySha256,
      tagInventory: article.tagInventory,
      imagePlacements: article.imagePlacements,
      videoPlacements: article.videoPlacements,
      sourceLinkPlacements: article.sourceLinkPlacements,
      textParitySha256: article.textParitySha256,
      textParityWords: article.textParityWords,
      sourceTablePlacements: article.sourceTablePlacements,
      generatedTablePlacements: article.generatedTablePlacements,
      sourceHorizontalRules: article.sourceHorizontalRules,
      generatedHorizontalRules: article.generatedHorizontalRules,
    })),
    sourceAnomalies: manifest.sourceAnomalies,
  };
}

function summarizeImport(previousManifest, manifest) {
  if (!previousManifest) return { added: manifest.articles.length, changed: 0, unchanged: 0, removed: 0 };
  const previousById = new Map(previousManifest.articles.map((article) => [article.featurebaseArticleId, article]));
  const currentIds = new Set(manifest.articles.map((article) => article.featurebaseArticleId));
  let added = 0;
  let changed = 0;
  let unchanged = 0;
  for (const article of manifest.articles) {
    const previous = previousById.get(article.featurebaseArticleId);
    if (!previous) added += 1;
    else if (previous.sourceBodySha256 !== article.sourceBodySha256 || previous.route !== article.route || previous.title !== article.title) changed += 1;
    else unchanged += 1;
  }
  const removed = previousManifest.articles.filter((article) => !currentIds.has(article.featurebaseArticleId)).length;
  return { added, changed, unchanged, removed };
}

async function main() {
  console.log((WRITE_MODE ? "Importing" : "Checking") + " Featurebase report source...");
  const live = await loadLiveSource();
  const existingManifest = jsonFile(MANIFEST_PATH, null);

  if (!WRITE_MODE) {
    const issues = sourceComparison(live, existingManifest);
    if (issues.length > 0) {
      console.error("Live Featurebase source differs from the pinned report import:");
      for (const issue of issues) console.error("- " + issue);
      process.exit(1);
    }
    console.log("Live source check passed for 13 sections, 48 articles, 40 images, 14 videos, 39 links, 22 tables, and 500 horizontal rules.");
    return;
  }

  const tempRoot = path.join(ROOT, ".report-import-tmp-" + process.pid);
  fs.rmSync(tempRoot, { recursive: true, force: true });
  const tempContentDir = path.join(tempRoot, "content-docs");
  const tempAssetsDir = path.join(tempRoot, "report-assets");
  const tempImagesDir = path.join(tempAssetsDir, "images");
  const tempVideosDir = path.join(tempAssetsDir, "videos");
  const tempPostersDir = path.join(tempAssetsDir, "video-posters");
  fs.mkdirSync(tempContentDir, { recursive: true });

  try {
    const existingAltRegistry = jsonFile(ALT_TEXT_PATH, { schemaVersion: 1, images: {} });
    const imageImport = await importImages(live, tempImagesDir, existingAltRegistry);
    const videoRecords = importVideos(tempVideosDir, tempPostersDir);
    const importedAt = existingManifest?.importedAt ?? new Date().toISOString();
    const articleRecords = writeArticleMarkdown(live, tempContentDir, imageImport.imageByKey, imageImport.altRegistry, importedAt);
    writeOverview(live, tempContentDir, importedAt);
    const manifest = buildManifest(live, articleRecords, imageImport, videoRecords, importedAt);
    const summary = summarizeImport(existingManifest, manifest);

    replaceDirectory(tempContentDir, CONTENT_DIR);
    replaceDirectory(tempAssetsDir, REPORT_ASSETS_DIR);
    fs.writeFileSync(ALT_TEXT_PATH, stableJson(imageImport.altRegistry));
    fs.writeFileSync(MANIFEST_PATH, stableJson(manifest));
    fs.mkdirSync(path.dirname(SOURCE_FIXTURE_PATH), { recursive: true });
    fs.writeFileSync(SOURCE_FIXTURE_PATH, stableJson(buildSourceFixture(manifest)));

    console.log("Report import complete.");
    console.log("- sections: " + manifest.counts.sections);
    console.log("- articles: " + manifest.counts.articles);
    console.log("- image placements / binaries: " + manifest.counts.imagePlacements + " / " + manifest.counts.imageBinaries);
    console.log("- video placements / binaries: " + manifest.counts.videoPlacements + " / " + manifest.counts.videoBinaries);
    console.log("- source / generated link placements: " + manifest.counts.sourceLinkPlacements + " / " + manifest.counts.generatedLinkPlacements);
    console.log("- source / generated tables: " + manifest.counts.sourceTables + " / " + manifest.counts.generatedTables);
    console.log("- source / generated horizontal rules: " + manifest.counts.sourceHorizontalRules + " / " + manifest.counts.generatedHorizontalRules);
    console.log("- article words: " + manifest.counts.articleWords);
    console.log("- articles added / changed / unchanged / removed: "
      + summary.added + " / " + summary.changed + " / " + summary.unchanged + " / " + summary.removed);
    const pendingAlt = Object.values(imageImport.altRegistry.images).filter((entry) => entry.reviewed !== true).length;
    console.log("- image alt text reviews pending: " + pendingAlt);
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error("Report import failed: " + error.message);
    process.exit(1);
  });
}
