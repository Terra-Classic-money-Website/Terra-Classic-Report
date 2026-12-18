import { checkStaticReading } from "./static-reading.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { chromium, webkit } from "playwright";
import { createServer as createViteServer } from "vite";

const root = process.cwd();
const dist = path.join(root, "dist");
const outputDir = path.join(root, "test-results/report-browser");
const expectedTitle = "Terra Classic Four Years After: State of the Chain Report (2022–2026)";
const expectedSidebarSummary = "Independent, evidence-led assessment of Terra Classic’s protocol health, governance reality, economics, ecosystem traction, brand/reputation, and risk—written primarily for investors, and secondarily for builders and validators. Its goal is to replace narratives with verifiable facts, identify the true blockers to recovery, and define what must change for Terra Classic to regain competitiveness.";
const integrity = JSON.parse(fs.readFileSync(path.join(root, "content/report-integrity.json"), "utf8"));
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

function localFile(requestPath) {
  const pathname = decodeURIComponent(new URL(requestPath, "http://localhost").pathname);
  const relative = pathname.replace(/^\/+/, "");
  const direct = path.join(dist, relative);
  const candidates = pathname === "/"
    ? [path.join(dist, "index.html")]
    : [direct, path.join(direct, "index.html")];
  return candidates.find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile()) ?? null;
}

function serveFile(request, response, filePath, statusCode = 200) {
  const stat = fs.statSync(filePath);
  const type = mimeTypes[path.extname(filePath).toLowerCase()] ?? "application/octet-stream";
  const range = request.headers.range;
  response.setHeader("Accept-Ranges", "bytes");
  response.setHeader("Content-Type", type);

  if (range) {
    const match = range.match(/bytes=(\d+)-(\d*)/);
    if (match) {
      const start = Number(match[1]);
      const end = match[2] ? Math.min(Number(match[2]), stat.size - 1) : stat.size - 1;
      response.writeHead(206, {
        "Content-Length": end - start + 1,
        "Content-Range": `bytes ${start}-${end}/${stat.size}`,
      });
      fs.createReadStream(filePath, { start, end }).pipe(response);
      return;
    }
  }

  response.writeHead(statusCode, { "Content-Length": stat.size });
  fs.createReadStream(filePath).pipe(response);
}

function startServer() {
  const server = http.createServer((request, response) => {
    const filePath = localFile(request.url ?? "/");
    if (filePath) {
      serveFile(request, response, filePath);
      return;
    }
    serveFile(request, response, path.join(dist, "404.html"), 404);
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      assert.ok(address && typeof address !== "string");
      resolve({ server, baseUrl: `http://127.0.0.1:${address.port}` });
    });
  });
}

async function assertNoHorizontalOverflow(page, label) {
  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  assert.ok(dimensions.scrollWidth <= dimensions.clientWidth + 1, `${label} has horizontal overflow: ${JSON.stringify(dimensions)}`);
}

async function assertHashTargetPosition(page, href, label) {
  assert.ok(href?.startsWith("#"), `${label} does not have a valid hash href.`);
  const id = href.slice(1);
  await page.waitForFunction(({ targetId, expectedTop }) => {
    const target = document.getElementById(targetId);
    return target && Math.abs(target.getBoundingClientRect().top - expectedTop) <= 2;
  }, { targetId: id, expectedTop: 24 });

  const position = await page.evaluate((targetId) => {
    const target = document.getElementById(targetId);
    return {
      hash: window.location.hash,
      runway: getComputedStyle(document.documentElement).getPropertyValue("--docs-hash-scroll-runway").trim(),
      top: target?.getBoundingClientRect().top,
    };
  }, id);
  assert.equal(position.hash, href, `${label} did not preserve its URL hash.`);
  assert.ok(position.top !== undefined && Math.abs(position.top - 24) <= 2, `${label} stopped at ${position.top}px instead of 24px.`);
}

async function assertShellGeometry(page, mode) {
  const geometry = await page.evaluate(() => {
    const rect = (selector) => {
      const box = document.querySelector(selector)?.getBoundingClientRect();
      return box ? { height: Math.round(box.height), left: Math.round(box.left), width: Math.round(box.width) } : null;
    };
    return {
      main: rect(".docs-main"),
      sidebar: rect(".docs-sidebar"),
      tocDisplay: getComputedStyle(document.querySelector(".docs-toc")).display,
      topbar: rect(".docs-mobile-topbar"),
      topbarDisplay: getComputedStyle(document.querySelector(".docs-mobile-topbar")).display,
      viewportWidth: document.documentElement.clientWidth,
    };
  });

  assert.equal(geometry.sidebar?.width, mode === "mobile" ? geometry.viewportWidth : 320);
  if (mode === "wide") {
    assert.equal(geometry.main?.left, 320);
    assert.equal(geometry.topbarDisplay, "none");
    assert.notEqual(geometry.tocDisplay, "none");
  } else {
    assert.equal(geometry.main?.left, 0);
    assert.notEqual(geometry.topbarDisplay, "none");
    assert.equal(geometry.topbar?.height, mode === "tablet" ? 96 : 64);
    assert.equal(geometry.tocDisplay, "none");
  }
}

async function newReportPage(browser, options) {
  const page = await browser.newPage(options);
  // Keep the real bootstrap queue and markup without sending local page views to GA4.
  await page.route("https://www.googletagmanager.com/gtag/js*", (route) =>
    route.fulfill({ contentType: "application/javascript", body: "" }));
  return page;
}

if (!fs.existsSync(path.join(dist, "index.html"))) {
  throw new Error("dist/index.html is missing. Run npm run build before browser smoke tests.");
}

fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(outputDir, { recursive: true });

const { server, baseUrl } = await startServer();
const browser = await chromium.launch({ headless: true });
const page = await newReportPage(browser, { viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
const browserErrors = [];
page.on("console", (message) => {
  if (message.type() === "error") browserErrors.push(`console: ${message.text()}`);
});
page.on("pageerror", (error) => browserErrors.push(`page: ${error.message}`));

try {
  await checkStaticReading(browser, baseUrl, integrity);
  const scripts = [];
  page.on("request", (request) => {
    if (request.resourceType() === "script") scripts.push(request.url());
  });
  let response = await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  assert.equal(response?.status(), 200);
  assert.equal(await page.title(), expectedTitle);
  await page.getByRole("heading", { level: 1, name: expectedTitle }).waitFor();
  assert.equal(await page.locator(".docs-nav-group").count(), 13);
  assert.equal(await page.locator(".docs-nav a.docs-nav-link").count(), 48);
  assert.equal(await page.locator(".docs-markdown a[href^='/']").count(), 48);
  assert.equal(await page.locator(".docs-sidebar-summary p").first().innerText(), expectedSidebarSummary);
  const authorLink = page.getByRole("link", { name: "DawidSkinder.pl" });
  assert.equal(await authorLink.getAttribute("href"), "https://dawidskinder.pl/");
  assert.equal(await page.locator(".docs-sidebar-summary p").last().innerText(), "Report authored by DawidSkinder.pl.");
  assert.equal(await page.locator(".docs-sidebar-summary strong").count(), 0);
  const desktopLogo = page.locator(".docs-brand-full");
  assert.equal(await desktopLogo.getAttribute("src"), "/assets/terraclassic-report-logo.svg");
  assert.deepEqual(await desktopLogo.evaluate((image) => ({
    complete: image.complete,
    naturalHeight: image.naturalHeight,
    naturalWidth: image.naturalWidth,
  })), { complete: true, naturalHeight: 456, naturalWidth: 975 });
  assert.deepEqual(await page.evaluate(() => ({
    groupHeadingLineHeight: getComputedStyle(document.querySelector(".docs-nav-group h2")).lineHeight,
    itemGap: getComputedStyle(document.querySelector(".docs-nav-rows")).rowGap,
    itemLineHeight: getComputedStyle(document.querySelector(".docs-nav-row")).lineHeight,
  })), { groupHeadingLineHeight: "28px", itemGap: "8px", itemLineHeight: "22px" });
  await page.locator(".docs-sidebar-summary").screenshot({ path: path.join(outputDir, "report-sidebar-summary.png") });
  await page.locator(".docs-sidebar-scroll").evaluate((element) => { element.scrollTop = 0; });
  await assertNoHorizontalOverflow(page, "wide overview");
  await assertShellGeometry(page, "wide");
  await page.screenshot({ path: path.join(outputDir, "report-wide-1600x1000.png"), fullPage: true });

  for (const viewport of [
    { name: "desktop", mode: "wide", width: 1400, height: 900 },
    { name: "tablet", mode: "tablet", width: 1024, height: 900 },
    { name: "mobile", mode: "mobile", width: 390, height: 844 },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
    assert.equal(await page.locator(".docs-mobile-brand img").getAttribute("src"), "/assets/terraclassic-report-logo.svg");
    await assertNoHorizontalOverflow(page, `${viewport.name} overview`);
    await assertShellGeometry(page, viewport.mode);
    await page.screenshot({ path: path.join(outputDir, `report-overview-${viewport.name}-${viewport.width}x${viewport.height}.png`), fullPage: true });
  }
  await page.setViewportSize({ width: 1600, height: 1000 });
  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });

  const search = page.getByRole("searchbox", { name: "Search report" });
  assert.ok(!scripts.some((url) => url.includes("report-content-")), "Search corpus loaded before search");
  await search.fill("adversarial domains");
  const dataSourcesResult = page.locator(".docs-search-results a", { hasText: "13.3 Data Sources" });
  await dataSourcesResult.waitFor();
  assert.ok(scripts.some((url) => url.includes("report-content-")), "Search did not fetch its deferred index");
  await search.press("Tab");
  await page.keyboard.press("Enter");
  await page.getByRole("heading", { level: 1, name: "13.3 Data Sources (Sources Register)" }).waitFor();
  assert.equal(new URL(page.url()).pathname, "/13-appendices/data-sources-register/");

  const schema = page.locator('script[type="application/ld+json"]');
  const currentSchema = async () => (await schema.allTextContents()).map((text) => JSON.parse(text));
  await page.waitForFunction(() => document.querySelector('link[rel="canonical"]').href.endsWith("/data-sources-register/"));
  const chapter = (await currentSchema()).find((node) => node["@type"] === "Article");
  assert.equal(chapter.datePublished, "2026-07-13T16:40:19Z");
  assert.equal(await page.locator('meta[property="og:type"]').getAttribute("content"), "article");
  assert.equal(chapter.additionalType, "https://schema.org/Chapter");
  assert.equal((await currentSchema()).find((node) => node["@type"] === "BreadcrumbList").itemListElement.at(-1).item, chapter.url);
  assert.equal(await page.locator('link[type="text/markdown"]').getAttribute("href"), chapter.url + "index.md");
  await page.goBack();
  await page.getByRole("heading", { level: 1, name: expectedTitle }).waitFor();
  await page.waitForFunction(() => document.querySelector('link[rel="canonical"]').href === "https://report.terra-classic.money/");
  assert.equal(await page.locator('meta[property="og:type"]').getAttribute("content"), "website");
  assert.deepEqual((await currentSchema()).map((node) => node["@type"]), ["Report", "WebPage"]);

  response = await page.goto(`${baseUrl}/04-protocol-network-health/network-overview/`, { waitUntil: "networkidle" });
  assert.equal(response?.status(), 200);
  await page.getByRole("heading", { level: 1, name: "4.1. Network Overview" }).waitFor();
  assert.equal(await page.locator(".docs-toc a").count() > 0, true);
  assert.equal(await page.locator(".docs-page-neighbors a").count(), 2);
  assert.match(await page.locator(".docs-nav-row--active").innerText(), /4\.1\. Network Overview/);
  const firstTocLink = page.locator(".docs-toc a").first();
  const firstTocHref = await firstTocLink.getAttribute("href");
  assert.ok(firstTocHref?.startsWith("#"));
  await firstTocLink.click();
  assert.equal(new URL(page.url()).hash, firstTocHref);
  assert.equal(await page.locator(`[id="${firstTocHref.slice(1)}"]`).count(), 1);
  await assertHashTargetPosition(page, firstTocHref, "Network overview TOC navigation");
  assert.equal(await page.locator(".docs-markdown img").count(), 3);
  const firstImage = page.locator(".docs-markdown img").first();
  await firstImage.scrollIntoViewIfNeeded();
  await firstImage.waitFor({ state: "visible" });
  assert.ok((await firstImage.getAttribute("alt"))?.trim());
  assert.equal(await firstImage.evaluate((image) => image.complete && image.naturalWidth > 0), true);
  const video = page.locator("video");
  assert.equal(await video.count(), 1);
  const videoContract = await video.evaluate((element) => ({
    autoplay: element.autoplay,
    controls: element.controls,
    playsInline: element.playsInline,
    poster: element.getAttribute("poster"),
    preload: element.preload,
    src: element.querySelector("source")?.getAttribute("src"),
  }));
  assert.deepEqual(videoContract, {
    autoplay: false,
    controls: true,
    playsInline: true,
    poster: "/assets/report/video-posters/chapter-04.jpg",
    preload: "metadata",
    src: "/assets/report/videos/chapter-04.mp4",
  });
  const externalSourceLink = page.locator('.docs-markdown a[target="_blank"]').first();
  assert.equal(await externalSourceLink.getAttribute("rel"), "noopener noreferrer");
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://report.terra-classic.money/04-protocol-network-health/network-overview/");
  await assertNoHorizontalOverflow(page, "wide article");

  const letterRoute = "/01-front-matter/letter-to-readers/";
  response = await page.goto(`${baseUrl}${letterRoute}`, { waitUntil: "networkidle" });
  assert.equal(response?.status(), 200);
  const letterTocLinks = page.locator(".docs-toc a");
  const firstLetterHref = await letterTocLinks.first().getAttribute("href");
  const lastLetterHref = await letterTocLinks.last().getAttribute("href");
  assert.ok(firstLetterHref && lastLetterHref);

  await letterTocLinks.last().click();
  await assertHashTargetPosition(page, lastLetterHref, "Final Letter to Readers TOC entry");
  assert.notEqual(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--docs-hash-scroll-runway").trim()), "");

  await letterTocLinks.first().click();
  await assertHashTargetPosition(page, firstLetterHref, "First Letter to Readers TOC entry");
  await page.goBack();
  await assertHashTargetPosition(page, lastLetterHref, "Browser history hash navigation");

  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  response = await page.goto(`${baseUrl}${letterRoute}${lastLetterHref}`, { waitUntil: "networkidle" });
  assert.equal(response?.status(), 200);
  await assertHashTargetPosition(page, lastLetterHref, "Direct Letter to Readers hash URL");
  await assertNoHorizontalOverflow(page, "hash-aligned article");

  const webkitBrowser = await webkit.launch({ headless: true });
  const webkitPage = await newReportPage(webkitBrowser, { viewport: { width: 1600, height: 1000 } });
  const webkitErrors = [];
  webkitPage.on("pageerror", (error) => webkitErrors.push(error.message));
  try {
    response = await webkitPage.goto(`${baseUrl}${letterRoute}`, { waitUntil: "networkidle" });
    assert.equal(response?.status(), 200);
    const webkitLastTocLink = webkitPage.locator(".docs-toc a").last();
    const webkitLastHref = await webkitLastTocLink.getAttribute("href");
    assert.ok(webkitLastHref);
    await webkitLastTocLink.evaluate((anchor) => {
      const textNode = anchor.firstChild;
      assertTextNode(textNode);
      textNode.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));

      function assertTextNode(node) {
        if (!(node instanceof Text)) throw new Error("TOC link did not expose the Safari text-node click path.");
      }
    });
    await assertHashTargetPosition(webkitPage, webkitLastHref, "Safari/WebKit text-node TOC navigation");
    assert.deepEqual(webkitErrors, []);

    const viteServer = await createViteServer({
      root,
      cacheDir: path.join(root, "tmp/vite-browser-smoke-cache"),
      logLevel: "silent",
      server: { host: "127.0.0.1", port: 0 },
    });
    try {
      await viteServer.listen();
      const address = viteServer.httpServer?.address();
      assert.ok(address && typeof address !== "string");
      const devPage = await newReportPage(webkitBrowser, { viewport: { width: 1600, height: 1000 } });
      const devErrors = [];
      devPage.on("pageerror", (error) => devErrors.push(error.message));
      response = await devPage.goto(`http://127.0.0.1:${address.port}${letterRoute}`, { waitUntil: "networkidle" });
      assert.equal(response?.status(), 200);
      const developmentHeadingContract = await devPage.evaluate(() => ({
        headingIds: [...document.querySelectorAll(".docs-markdown h2, .docs-markdown h3, .docs-markdown h4, .docs-markdown h5, .docs-markdown h6")].map((heading) => heading.id),
        tocIds: [...document.querySelectorAll(".docs-toc a")].map((anchor) => anchor.hash.slice(1)),
      }));
      assert.deepEqual(developmentHeadingContract.headingIds, developmentHeadingContract.tocIds);
      assert.deepEqual(devErrors, []);
      await devPage.close();
    } finally {
      await viteServer.close();
    }
  } finally {
    await webkitBrowser.close();
  }

  // Capture the server-rendered elements before deferred scripts can hydrate the shell.
  await page.addInitScript(() => {
    document.addEventListener("readystatechange", () => {
      if (document.readyState === "interactive") {
        window.initialHeading = document.querySelector(".docs-markdown h2");
        window.initialVideo = document.querySelector("video");
      }
    });
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseUrl + "/07-builders-products-adoption/developer-activity-software-delivery/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open report navigation" }).click();
  await page.getByRole("banner").getByRole("button", { name: "Close report navigation" }).waitFor();
  const chapterLoad = await page.evaluate(() => ({
    heading: !!window.initialHeading && window.initialHeading === document.querySelector(".docs-markdown h2"),
    video: !!window.initialVideo && window.initialVideo === document.querySelector("video"),
    bytes: performance.getEntriesByType("resource")
      .filter((entry) => entry.name.startsWith(location.origin + "/assets/") && entry.name.endsWith(".js"))
      .reduce((sum, entry) => sum + entry.decodedBodySize, 0),
  }));
  assert.ok(chapterLoad.heading && chapterLoad.video, "Hydration replaced the original article or player.");
  // Leave headroom above the optimized 323 KB, but catch the former 461 KB client parser bundle.
  assert.ok(chapterLoad.bytes > 0 && chapterLoad.bytes < 400_000, "Unexpected long-chapter JS bytes: " + chapterLoad.bytes);
  const tag = page.locator('script[src*="googletagmanager.com/gtag/js"]');
  assert.equal(await tag.count(), 1);
  assert.deepEqual(await page.evaluate(() => window.dataLayer
    .filter((entry) => entry[0] === "config").map((entry) => entry[1])), ["G-KQS94K31RR"]);
  assert.equal(await tag.getAttribute("fetchpriority"), "low");
  assert.equal(await tag.getAttribute("src"), "https://www.googletagmanager.com/gtag/js?id=G-KQS94K31RR");

  for (const placement of integrity.videos.placements) {
    const article = integrity.articles.find((entry) => entry.route === placement.route);
    assert.ok(article, `Video route ${placement.route} is absent from the integrity record.`);
    response = await page.goto(`${baseUrl}${article.route}`, { waitUntil: "domcontentloaded" });
    assert.equal(response?.status(), 200, article.route);
    const articleVideo = page.locator("video");
    await articleVideo.waitFor();
    const playback = await articleVideo.evaluate(async (element) => {
      if (element.readyState === 0) {
        await new Promise((resolve, reject) => {
          const timeout = window.setTimeout(() => reject(new Error("video metadata timeout")), 10_000);
          element.addEventListener("loadedmetadata", () => {
            window.clearTimeout(timeout);
            resolve();
          }, { once: true });
          element.addEventListener("error", () => {
            window.clearTimeout(timeout);
            reject(new Error("Native video metadata load failed for " + element.currentSrc));
          }, { once: true });
        });
      }
      element.muted = true;
      await element.play();
      await new Promise((resolve) => window.setTimeout(resolve, 80));
      const result = {
        duration: element.duration,
        pausedDuringTest: element.paused,
        videoHeight: element.videoHeight,
        videoWidth: element.videoWidth,
      };
      element.pause();
      if (/executive-summary|chapter-07/.test(element.currentSrc)) {
        await new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error("Video seek timed out")), 10000);
          element.addEventListener("seeked", () => {
            clearTimeout(timer);
            resolve();
          }, { once: true });
          element.currentTime = element.duration / 2;
        });
        if (element.error || Math.abs(element.currentTime - element.duration / 2) > 1) {
          throw new Error("Incorrect seek position for " + element.currentSrc);
        }
      }
      element.currentTime = 0;
      return result;
    });
    assert.equal(playback.pausedDuringTest, false, article.route);
    assert.ok(playback.duration > 0, article.route);
    assert.equal(playback.videoWidth, 1280, article.route);
    assert.equal(playback.videoHeight, 720, article.route);
  }

  await page.setViewportSize({ width: 1600, height: 1000 });
  response = await page.goto(`${baseUrl}/05-validators-decentralization-governance/validator-economics-sustainability/`, { waitUntil: "networkidle" });
  assert.equal(response?.status(), 200);
  assert.equal(await page.locator(".docs-table-wrap").count(), 4);
  assert.equal(await page.locator(".docs-table-wrap table").count(), 4);

  response = await page.goto(`${baseUrl}/01-front-matter/executive-summary/`, { waitUntil: "networkidle" });
  assert.equal(response?.status(), 200);
  const crossSectionNext = page.locator(".docs-page-neighbors a").last();
  assert.equal(await crossSectionNext.getAttribute("href"), "/02-premise-gift-problem/terra-classic-as-a-gift/");
  assert.match(await crossSectionNext.innerText(), /2\.1\. Terra Classic as a Gift/);

  for (const viewport of [
    { name: "desktop", mode: "wide", width: 1400, height: 900 },
    { name: "tablet", mode: "tablet", width: 1024, height: 900 },
    { name: "mobile", mode: "mobile", width: 390, height: 844 },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto(`${baseUrl}/04-protocol-network-health/network-overview/`, { waitUntil: "networkidle" });
    await assertNoHorizontalOverflow(page, `${viewport.name} article`);
    await assertShellGeometry(page, viewport.mode);
    await page.screenshot({ path: path.join(outputDir, `report-${viewport.name}-${viewport.width}x${viewport.height}.png`), fullPage: true });
  }

  const mobileMenu = page.getByRole("button", { name: "Open report navigation" });
  await mobileMenu.waitFor({ state: "visible" });
  await mobileMenu.click();
  assert.equal(await page.locator("body").evaluate((body) => body.classList.contains("docs-drawer-open")), true);
  const mobileSearch = page.getByRole("searchbox", { name: "Search report" });
  await mobileSearch.fill("adversarial domains");
  await page.locator(".docs-search-results a", { hasText: "13.3 Data Sources" }).waitFor();
  await mobileSearch.fill("");
  await page.getByRole("banner").getByRole("button", { name: "Close report navigation" }).click();
  assert.equal(await page.locator("body").evaluate((body) => body.classList.contains("docs-drawer-open")), false);

  assert.deepEqual(browserErrors, []);
  browserErrors.length = 0;
  response = await page.goto(`${baseUrl}/route-that-does-not-exist/`, { waitUntil: "networkidle" });
  assert.equal(response?.status(), 404);
  await page.getByRole("heading", { level: 1, name: "Page not found" }).waitFor();
  assert.equal(await page.locator('meta[name="robots"]').getAttribute("content"), "noindex");
  await assertNoHorizontalOverflow(page, "mobile 404");

  assert.ok(browserErrors.length <= 1 && browserErrors.every((message) => message.includes("status of 404")), JSON.stringify(browserErrors));
  console.log("Browser smoke passed: Chromium production coverage plus Safari/WebKit hash navigation and development-render heading IDs.");
} finally {
  await browser.close();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
}
