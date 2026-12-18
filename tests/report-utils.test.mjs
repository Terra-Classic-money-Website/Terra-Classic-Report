import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  extractHeadings,
  normalizeReportHref,
  parseMarkdownFile,
} from "../scripts/report-utils.mjs";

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
