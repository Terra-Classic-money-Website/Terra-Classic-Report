import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  extractHeadings,
  markdownParityText,
  normalizeReportHref,
  parseMarkdownFile,
} from "../scripts/report-utils.mjs";
import {
  canonicalSourceBody,
  deriveDescription,
  htmlParityText,
  normalizeMarkdown,
  routeToRelativeFile,
} from "../scripts/import-featurebase-report.mjs";

test("report links resolve canonically without legacy rewrites", () => {
  assert.equal(normalizeReportHref("/04-protocol-network-health/network-overview/"), "/04-protocol-network-health/network-overview/");
  assert.equal(normalizeReportHref("../other/", "04-protocol-network-health/network-overview"), "/04-protocol-network-health/other/");
  assert.equal(normalizeReportHref("https://example.com/source"), "https://example.com/source");
  assert.equal(normalizeReportHref("#evidence"), "#evidence");
});

test("heading extraction shifts through h6 and resolves duplicate anchors", () => {
  const headings = extractHeadings("## Evidence\n\n### Detail\n\n## Evidence\n\n###### Footnote\n");
  assert.deepEqual(headings.map((heading) => heading.id), ["evidence", "detail", "evidence-2", "footnote"]);
  assert.deepEqual(headings.map((heading) => heading.depth), [2, 3, 2, 6]);
});

test("frontmatter parser preserves numbers, booleans, and quoted values", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "report-frontmatter-"));
  const filePath = path.join(dir, "page.md");
  fs.writeFileSync(filePath, "---\ntitle: \"Report: Page\"\nsectionOrder: 4\nreviewed: true\n---\nBody\n");
  const parsed = parseMarkdownFile(filePath);
  assert.equal(parsed.metadata.title, "Report: Page");
  assert.equal(parsed.metadata.sectionOrder, 4);
  assert.equal(parsed.metadata.reviewed, true);
  assert.equal(parsed.body, "Body\n");
  fs.rmSync(dir, { recursive: true, force: true });
});

test("source hashing ignores expiring attachment URLs and video tokens", () => {
  const first = '<video data-featurebase-content-key="eyJold" src="https://example.com/a?X-Amz=1"></video><img data-featurebase-content-key="stable" src="https://example.com/b?X-Amz=1">';
  const second = '<video data-featurebase-content-key="eyJnew" src="https://example.com/a?X-Amz=2"></video><img data-featurebase-content-key="stable" src="https://example.com/b?X-Amz=2">';
  assert.equal(canonicalSourceBody(first), canonicalSourceBody(second));
  assert.doesNotMatch(canonicalSourceBody(first), /X-Amz|eyJold/);
});

test("import normalization and route conversion are deterministic", () => {
  assert.equal(normalizeMarkdown("\n\nText\n\n\n\nMore\n"), "Text\n\nMore\n");
  assert.equal(normalizeMarkdown("First line  \nSecond line\n"), "First line\\\nSecond line\n");
  assert.doesNotMatch(normalizeMarkdown("First line  \nSecond line \n"), /[ \t]+$/m);
  assert.equal(routeToRelativeFile("/04-protocol-network-health/network-overview/"), "04-protocol-network-health/network-overview.md");
  assert.equal(
    deriveDescription(":::video src=\"/video.mp4\" poster=\"/poster.jpg\" title=\"Video\" :::\n\n## Heading\n\nA sufficiently long paragraph that becomes the deterministic page description."),
    "A sufficiently long paragraph that becomes the deterministic page description.",
  );
});

test("Featurebase HTML and generated markdown normalize to the same visible text", () => {
  const html = '<h1>Evidence &amp; method</h1><p>A <strong>source-bound</strong> claim.</p><ol><li>First item</li></ol><table><tbody><tr><td>Metric</td><td>42%</td></tr></tbody></table><img src="signed" alt="" data-caption="https://example.com">';
  const markdown = '## **Evidence & method**\n\nA **source-bound** claim.\n\n1. First item\n\n| Metric | 42% |\n| --- | --- |\n\n![Reviewed chart](/chart.png)\n\n*Source: [https://example.com](https://example.com)*\n';
  assert.equal(markdownParityText(markdown), htmlParityText(html));
});
