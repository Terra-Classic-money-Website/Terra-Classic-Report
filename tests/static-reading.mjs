import { normalizeParityTokens, markdownParityText, parseMarkdownFile } from "../scripts/report-utils.mjs";
import assert from "node:assert/strict";

// Exercise actual HTML parsing with no script execution, including the browser's
// automatic repair of invalid markup, and compare the result to the pinned report.
export async function checkStaticReading(browser, baseUrl, integrity) {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.route("**/*", (route) => route.request().resourceType() === "document"
    ? route.continue() : route.abort());
  const paths = new Set(["/", ...integrity.articles.map((article) => article.route)]);
  const targets = new Set();
  const links = [];
  let tables = 0;
  try {
    for (const route of paths) {
      const response = await page.goto(baseUrl + route, { waitUntil: "domcontentloaded" });
      assert.equal(response.status(), 200, route);
      const article = integrity.articles.find((entry) => entry.route === route);
      const data = await page.evaluate(() => {
        const body = document.querySelector(".docs-markdown");
        return {
          titles: Array.from(document.querySelectorAll("h1"), (h) => h.textContent),
          text: body.innerText,
          links: Array.from(document.querySelectorAll("a[href]"), (a) => a.href),
          ids: Array.from(document.querySelectorAll("[id]"), (e) => e.id),
          images: body.querySelectorAll("img[alt]:not([alt=''])").length,
          videoTypes: Array.from(body.querySelectorAll("video"), (video) => video.querySelector("source")?.type),
          tables: body.querySelectorAll("table:has(th):has(td)").length,
        };
      });
      assert.deepEqual(data.titles, [article?.title ?? integrity.title], route);
      assert.equal(data.images, article?.imagePlacements ?? 0, route);
      assert.deepEqual(data.videoTypes, Array(article?.videoPlacements ?? 0).fill('video/mp4; codecs="avc1.64001F, mp4a.40.2"'), route);
      assert.equal(new Set(data.ids).size, data.ids.length, route);
      if (article) {
        const original = markdownParityText(parseMarkdownFile(article.sourceFile).body).split(" ");
        const rendered = normalizeParityTokens(data.text);
        for (const offset of [0, Math.floor(original.length / 2), original.length - 10]) {
          const passage = original.slice(offset, offset + 10).join(" ");
          assert.ok(rendered.includes(passage), route + " missing source passage: " + passage);
        }
      } else {
        for (const path of paths) assert.ok(data.links.includes(baseUrl + path), path);
      }
      tables += data.tables;
      for (const id of data.ids) targets.add(route + "#" + id);
      for (const href of data.links) {
        const url = new URL(href);
        if (url.origin === baseUrl && !url.pathname.startsWith("/assets/")) links.push(url);
      }
    }
    assert.equal(tables, integrity.counts.generatedTables);
    for (const { pathname, hash } of links) {
      assert.ok(paths.has(pathname), pathname);
      if (hash) assert.ok(targets.has(pathname + decodeURIComponent(hash)), pathname + hash);
    }
    console.log("Verified static reading, media, tables and internal links on " + paths.size + " pages without JavaScript.");
  } finally {
    await page.close();
  }
}
