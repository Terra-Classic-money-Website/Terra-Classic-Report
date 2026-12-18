import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");
const manifestPath = path.join(root, "src/docs/generated/reportManifest.ts");
const siteUrl = "https://report.terra-classic.money";
const notFoundTitle = "Page not found - Terra Classic Four Years After: State of the Chain Report (2022–2026)";
const reportTitle = "Terra Classic Four Years After: State of the Chain Report (2022–2026)";
const ogImageFile = "terraclassic-report-ogimage.png";
const ogImageUrl = `${siteUrl}/assets/${ogImageFile}`;
const ogImageAlt = "Terra Classic Four Years After report cover in white type between blue and gold spherical forms on a dark background.";
const warningArtifactBytes = 750 * 1024 * 1024;
const hardArtifactBytes = 950 * 1024 * 1024;

function read(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function fail(message) {
  console.error(`Static SEO validation failed: ${message}`);
  process.exit(1);
}

function absoluteUrl(pathname) {
  if (pathname === "/") return `${siteUrl}/`;
  return `${siteUrl}${pathname}`;
}

function canonicalPath(page) {
  return page.path;
}

function extractCanonical(html) {
  return html.match(/<link rel="canonical" href="([^"]+)" \/>/)?.[1] ?? null;
}

function extractTitle(html) {
  return html.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.replaceAll("&amp;", "&") ?? null;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;");
}

function metaContent(html, attribute, name) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return html.match(new RegExp(`<meta ${attribute}="${escapedName}" content="([^"]*)" \\/>`))?.[1] ?? null;
}

function pngDimensions(filePath) {
  const source = fs.readFileSync(filePath);
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (source.length < 24 || !source.subarray(0, 8).equals(signature)) fail(`${ogImageFile} is not a valid PNG.`);
  return { width: source.readUInt32BE(16), height: source.readUInt32BE(20) };
}

function validateSocialMetadata(html, label, type = "website") {
  const expectations = [
    ["property", "og:type", type],
    ["property", "og:site_name", "Terra Classic Report"],
    ["property", "og:locale", "en_US"],
    ["property", "og:image", ogImageUrl],
    ["property", "og:image:secure_url", ogImageUrl],
    ["property", "og:image:type", "image/png"],
    ["property", "og:image:width", "1200"],
    ["property", "og:image:height", "630"],
    ["property", "og:image:alt", ogImageAlt],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:image", ogImageUrl],
    ["name", "twitter:image:alt", ogImageAlt],
  ];

  for (const [attribute, name, expected] of expectations) {
    const actual = metaContent(html, attribute, name);
    if (actual !== expected) fail(`${label} ${name} mismatch. Expected ${expected}, found ${actual}.`);
  }
}

function validatePageIdentityMetadata(html, page, label) {
  const title = escapeHtml(page.slug === "start" ? reportTitle : `${page.title} - ${reportTitle}`);
  const description = escapeHtml(page.metaDescription);
  const url = absoluteUrl(canonicalPath(page));
  const expectations = [
    ["name", "description", description],
    ["property", "og:title", title],
    ["property", "og:description", description],
    ["property", "og:url", url],
    ["name", "twitter:title", title],
    ["name", "twitter:description", description],
  ];

  for (const [attribute, name, expected] of expectations) {
    const actual = metaContent(html, attribute, name);
    if (actual !== expected) fail(`${label} ${name} mismatch. Expected ${expected}, found ${actual}.`);
  }
}

function listFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(target) : [target];
  });
}

if (!fs.existsSync(dist)) fail("dist does not exist. Run npm run build first.");

const manifestSource = read(manifestPath);
const manifestMatch = manifestSource.match(/export const reportPages = ([\s\S]*?) satisfies ReportPage\[];/);
if (!manifestMatch) fail("could not read generated report manifest.");

const pages = JSON.parse(manifestMatch[1]);
const expectedUrls = [
  absoluteUrl("/"),
  ...pages.filter((page) => page.slug !== "start").map((page) => absoluteUrl(page.path)),
];

const robotsPath = path.join(dist, "robots.txt");
if (!fs.existsSync(robotsPath)) fail("robots.txt is missing.");

const robots = read(robotsPath);
if (!robots.includes("User-agent: *")) fail("robots.txt is missing User-agent: *.");
if (!robots.includes("Allow: /")) fail("robots.txt is missing Allow: /.");
if (!robots.includes(`Sitemap: ${absoluteUrl("/sitemap.xml")}`)) fail("robots.txt is missing the sitemap directive.");

const sitemapPath = path.join(dist, "sitemap.xml");
if (!fs.existsSync(sitemapPath)) fail("sitemap.xml is missing.");

const sitemap = read(sitemapPath);
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (sitemapUrls.length !== expectedUrls.length) {
  fail(`sitemap URL count mismatch. Expected ${expectedUrls.length}, found ${sitemapUrls.length}.`);
}

for (const url of expectedUrls) {
  if (!sitemapUrls.includes(url)) fail(`sitemap is missing ${url}.`);
}

if (sitemapUrls.includes(absoluteUrl("/start/"))) fail("sitemap must not include /start/.");

const rootHtml = read(path.join(dist, "index.html"));
const rootCanonical = extractCanonical(rootHtml);
if (rootCanonical !== absoluteUrl("/")) fail(`root canonical mismatch: ${rootCanonical}`);
if (extractTitle(rootHtml) !== reportTitle) fail("root title does not match the report title.");
const rootPage = pages.find((page) => page.slug === "start");
if (!rootPage) fail("report overview is missing from the generated manifest.");
validatePageIdentityMetadata(rootHtml, rootPage, "root");
validateSocialMetadata(rootHtml, "root");
const ogImagePath = path.join(dist, "assets", ogImageFile);
if (!fs.existsSync(ogImagePath)) fail(`${ogImageFile} is missing from the published assets.`);
const ogImageDimensions = pngDimensions(ogImagePath);
if (ogImageDimensions.width !== 1200 || ogImageDimensions.height !== 630) {
  fail(`${ogImageFile} must be 1200x630, found ${ogImageDimensions.width}x${ogImageDimensions.height}.`);
}
const notFoundPath = path.join(dist, "404.html");
if (!fs.existsSync(notFoundPath)) fail("404.html is missing.");

const notFoundHtml = read(notFoundPath);
if (extractTitle(notFoundHtml) !== notFoundTitle) fail("404.html title metadata is missing or incorrect.");
if (!notFoundHtml.includes('<meta name="robots" content="noindex" />')) fail("404.html must include noindex robots metadata.");
if (extractCanonical(notFoundHtml) !== absoluteUrl("/404.html")) fail("404.html canonical mismatch.");

if (notFoundHtml.includes("application/ld+json") || notFoundHtml.includes("text/markdown")) fail("404 advertises report content.");

const index = read(path.join(dist, "llms.txt"));
const fullReport = read(path.join(dist, "llms-full.txt"));
const urls = new Set();
for (const page of pages) {
  const routeHtmlPath = path.join(dist, page.path, "index.html");
  if (!fs.existsSync(routeHtmlPath)) fail(`static route HTML missing for ${page.slug}.`);

  const routeHtml = read(routeHtmlPath);
  const canonical = extractCanonical(routeHtml);
  const expectedCanonical = absoluteUrl(canonicalPath(page));
  if (canonical !== expectedCanonical) {
    fail(`${page.slug} canonical mismatch. Expected ${expectedCanonical}, found ${canonical}.`);
  }
  validatePageIdentityMetadata(routeHtml, page, page.slug);
  validateSocialMetadata(routeHtml, page.slug, page.slug === "start" ? "website" : "article");
  if (urls.has(canonical)) fail("Duplicate report canonical " + canonical);
  urls.add(canonical);
  const scripts = [...routeHtml.matchAll(/<script type="application\/ld\+json" data-report>([\s\S]*?)<\/script>/g)];
  const graph = scripts.map((match) => JSON.parse(match[1]));
  const overview = page.slug === "start";
  if (graph.length !== (overview ? 2 : 3) || graph.some((node) => node["@context"] !== "https://schema.org")
    || new Set(graph.map((node) => node["@id"])).size !== graph.length) {
    fail("Invalid structured data blocks for " + canonical);
  }
  const entity = graph.find((node) => node["@type"] === (overview ? "Report" : "Article"));
  const webPage = graph.find((node) => node["@type"] === "WebPage");
  const crumbs = graph.find((node) => node["@type"] === "BreadcrumbList");
  if (entity?.url !== canonical || entity.name !== page.title || entity.author?.name !== "Dawid Skinder"
    || entity.author["@type"] !== "Person" || entity.author.url !== "https://dawidskinder.pl/"
    || entity.datePublished !== "2026-07-13T16:40:19Z" || entity.description !== page.metaDescription
    || entity.image !== ogImageUrl || entity.mainEntityOfPage?.["@id"] !== canonical
    || webPage?.["@id"] !== canonical || webPage.mainEntity?.["@id"] !== entity["@id"]) {
    fail("Invalid structured data for " + canonical);
  }
  if (overview) {
    if (entity.name !== reportTitle || crumbs || webPage.breadcrumb) fail("Invalid overview identity.");
  } else {
    const expectedTrail = [absoluteUrl("/"), absoluteUrl("/#" + page.groupId), canonical];
    if (entity.additionalType !== "https://schema.org/Chapter" || entity.headline !== page.title
      || entity.articleSection !== page.group || entity.isPartOf?.url !== absoluteUrl("/")
      || !rootHtml.includes(`id="${page.groupId}"`) || !crumbs || webPage.breadcrumb?.["@id"] !== crumbs["@id"]
      || crumbs.itemListElement.length !== 3 || crumbs.itemListElement.some((entry, i) =>
        entry.position !== i + 1 || entry.item !== expectedTrail[i] || !entry.name)) {
      fail("Invalid report hierarchy for " + canonical);
    }
  }
  const markdown = read(path.join(dist, page.path, "index.md")).trim();
  if (!index.includes("(" + canonical + "index.md)") || !fullReport.includes(markdown)
    || !routeHtml.includes(`type="text/markdown" href="${canonical}index.md"`)
    || !markdown.startsWith("# " + page.title + "\n") || !markdown.includes("(" + canonical + ")")
    || /:::video|contentSha256:|\]\([/#]/.test(markdown)) fail("Invalid Markdown export for " + canonical);
  const headings = [...routeHtml.matchAll(/<h([2-6]) id="([^"]+)"/g)];
  if (headings.length !== page.headings.length || headings.some((match, i) =>
    match[2] !== page.headings[i].id || !markdown.includes(canonical + "#" + match[2])
    || Number(match[1]) > Number(headings[i - 1]?.[1] ?? 1) + 1)) fail("Invalid heading outline for " + canonical);
  if (!routeHtml.includes('<article class="docs-article">') || !routeHtml.includes('class="docs-markdown"')
    || routeHtml.includes("report-content-")) fail("Missing static content or eager full report on " + canonical);
  const poster = page.body.match(/^:::video src="[^"]+" poster="([^"]+)"/)?.[1];
  if (poster && !routeHtml.includes(`fetchpriority="high" href="${poster}"`)) fail("Missing poster preload for " + canonical);
}

const cname = read(path.join(dist, "CNAME")).trim();
if (cname !== "report.terra-classic.money") fail("CNAME does not match report.terra-classic.money.");
if (fs.existsSync(path.join(dist, "start"))) fail("legacy /start/ static route must not exist.");
if (fs.existsSync(path.join(dist, "assets/docs-terra-classic-money-ogimage.png"))) fail("legacy Docs Open Graph image remains in dist.");
if (fs.existsSync(path.join(dist, "assets/terra-classic-report-ogimage.png"))) fail("superseded report Open Graph PNG remains in dist.");
if (fs.existsSync(path.join(dist, "assets/terra-classic-report-ogimage.svg"))) fail("superseded report Open Graph SVG remains in dist.");

const distFiles = listFiles(dist);
const artifactBytes = distFiles.reduce((total, filePath) => total + fs.statSync(filePath).size, 0);
if (artifactBytes >= hardArtifactBytes) fail("published artifact exceeds the 950 MiB hard limit.");
if (artifactBytes >= warningArtifactBytes) console.warn("Warning: published artifact exceeds the 750 MiB warning threshold.");
for (const filePath of distFiles.filter((candidate) => /\.(?:html|js|xml|txt|md)$/i.test(candidate))) {
  const source = read(filePath);
  if (/docs\.terra-classic\.money|Terra Classic Docs|docs-terra-classic-money-ogimage/.test(source)) {
    fail("legacy public Docs identity remains in " + path.relative(dist, filePath) + ".");
  }
}

console.log(
  `Static SEO validation passed for ${expectedUrls.length} report URLs, 48 article route canonicals, structured data, and a `
    + `${(artifactBytes / 1024 / 1024).toFixed(2)} MiB published artifact.`,
);
