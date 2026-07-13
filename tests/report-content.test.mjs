import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  contentDir,
  markdownParityText,
  normalizeSlugFromRelative,
  parseMarkdownFile,
  walkMarkdown,
} from "../scripts/report-utils.mjs";

const root = process.cwd();
const manifest = JSON.parse(fs.readFileSync(path.join(root, "content/report-import-manifest.json"), "utf8"));
const sourceFixture = JSON.parse(fs.readFileSync(path.join(root, "tests/fixtures/featurebase-source-contract.json"), "utf8"));
const pages = walkMarkdown().map((filePath) => {
  const relativePath = path.relative(contentDir, filePath).replaceAll(path.sep, "/");
  return { filePath, relativePath, slug: normalizeSlugFromRelative(relativePath), ...parseMarkdownFile(filePath) };
});

test("only the Featurebase report is present", () => {
  assert.equal(pages.length, 49);
  assert.equal(pages.filter((page) => page.slug !== "start").length, 48);
  assert.equal(manifest.sections.length, 13);
  assert.equal(manifest.articles.length, 48);
  assert.equal(sourceFixture.sections.length, 13);
  assert.equal(sourceFixture.articles.length, 48);
  assert.equal(sourceFixture.helpCenterId, manifest.helpCenterId);
  assert.deepEqual(sourceFixture.counts, manifest.counts);
  assert.equal(manifest.sourceUrl, "https://terraclassic.featurebase.app/en/help");
  for (const article of manifest.articles) {
    assert.match(article.sourceUrl, /^https:\/\/terraclassic\.featurebase\.app\/en\/help\/articles\//);
  }
});

test("every imported article body matches its pinned content hash", () => {
  const manifestById = new Map(manifest.articles.map((article) => [article.featurebaseArticleId, article]));
  for (const page of pages.filter((item) => item.slug !== "start")) {
    const record = manifestById.get(String(page.metadata.featurebaseArticleId));
    assert.ok(record, page.relativePath);
    const hash = crypto.createHash("sha256").update(page.body).digest("hex");
    assert.equal(hash, record.contentSha256, page.relativePath);
    assert.equal(page.metadata.sourceBodySha256, record.sourceBodySha256, page.relativePath);
    assert.equal(crypto.createHash("sha256").update(markdownParityText(page.body)).digest("hex"), record.textParitySha256, page.relativePath);
  }
});

test("generated markdown contains no trailing whitespace", () => {
  for (const page of pages) {
    assert.doesNotMatch(fs.readFileSync(page.filePath, "utf8"), /[ \t]+$/m, page.relativePath);
  }
});

test("generated search index contains the full article bodies", () => {
  const source = fs.readFileSync(path.join(root, "src/docs/generated/searchIndex.ts"), "utf8");
  assert.match(source, /reportPages\.map\(\(page\) =>/);
  assert.match(source, /text: page\.body/);
  assert.ok(source.length < 2_000, "The generated search module must reference page bodies instead of duplicating them.");
  for (const page of pages) {
    const normalized = page.body
      .replace(/:::video[^\n]*:::/g, " ")
      .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[#>*_\x60|[\]()]|\s+-\s+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    assert.ok(normalized.length > 0, page.slug);
    const lateBodySample = normalized.slice(Math.floor(normalized.length * 0.75)).split(/\s+/).slice(0, 8).join(" ");
    assert.ok(normalized.includes(lateBodySample), page.slug);
  }
});

test("media and structural placement counts remain exact", () => {
  const bodies = pages.map((page) => page.body).join("\n");
  assert.equal((bodies.match(/!\[[^\]]+\]\(\/assets\/report\/images\//g) ?? []).length, 40);
  assert.equal((bodies.match(/^:::video /gm) ?? []).length, 14);
  assert.equal(manifest.images.binaries.length, 34);
  assert.equal(manifest.videos.binaries.length, 14);
  assert.equal(manifest.counts.sourceLinkPlacements, 39);
  assert.equal(manifest.counts.generatedLinkPlacements, 75);
  assert.equal(manifest.counts.sourceTables, 22);
  assert.equal(manifest.counts.generatedTables, 22);
  assert.equal(manifest.counts.sourceHorizontalRules, 500);
  assert.equal(manifest.counts.generatedHorizontalRules, 500);
  assert.equal(manifest.links.placements.length, 39);
  assert.doesNotMatch(bodies, /featurebase-attachments\.com|X-Amz-|data-featurebase/);
});
