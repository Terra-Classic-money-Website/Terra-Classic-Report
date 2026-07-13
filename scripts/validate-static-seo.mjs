import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");
const manifestPath = path.join(root, "src/docs/generated/reportManifest.ts");
const siteUrl = "https://report.terra-classic.money";
const notFoundTitle = "Page not found - Terra Classic Four Years After: State of the Chain Report (2022–2026)";
const reportTitle = "Terra Classic Four Years After: State of the Chain Report (2022–2026)";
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
if (!rootHtml.includes('property="og:image" content="https://report.terra-classic.money/assets/terra-classic-report-ogimage.png"')) {
  fail("root Open Graph image is missing or incorrect.");
}
const structuredDataMatch = rootHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!structuredDataMatch) fail("report structured data is missing.");
try {
  const structuredData = JSON.parse(structuredDataMatch[1]);
  if (structuredData["@type"] !== "Report" || structuredData.name !== reportTitle || structuredData.url !== absoluteUrl("/")) {
    fail("report structured data identity is incorrect.");
  }
} catch (error) {
  fail("report structured data is invalid JSON: " + error.message);
}

const notFoundPath = path.join(dist, "404.html");
if (!fs.existsSync(notFoundPath)) fail("404.html is missing.");

const notFoundHtml = read(notFoundPath);
if (extractTitle(notFoundHtml) !== notFoundTitle) fail("404.html title metadata is missing or incorrect.");
if (!notFoundHtml.includes('<meta name="robots" content="noindex" />')) fail("404.html must include noindex robots metadata.");
if (extractCanonical(notFoundHtml) !== absoluteUrl("/404.html")) fail("404.html canonical mismatch.");

for (const page of pages.filter((candidate) => candidate.slug !== "start")) {
  const routeHtmlPath = path.join(dist, page.slug, "index.html");
  if (!fs.existsSync(routeHtmlPath)) fail(`static route HTML missing for ${page.slug}.`);

  const canonical = extractCanonical(read(routeHtmlPath));
  const expectedCanonical = absoluteUrl(canonicalPath(page));
  if (canonical !== expectedCanonical) {
    fail(`${page.slug} canonical mismatch. Expected ${expectedCanonical}, found ${canonical}.`);
  }
}

const cname = read(path.join(dist, "CNAME")).trim();
if (cname !== "report.terra-classic.money") fail("CNAME does not match report.terra-classic.money.");
if (fs.existsSync(path.join(dist, "start"))) fail("legacy /start/ static route must not exist.");
if (fs.existsSync(path.join(dist, "assets/docs-terra-classic-money-ogimage.png"))) fail("legacy Docs Open Graph image remains in dist.");

const distFiles = listFiles(dist);
const artifactBytes = distFiles.reduce((total, filePath) => total + fs.statSync(filePath).size, 0);
if (artifactBytes >= hardArtifactBytes) fail("published artifact exceeds the 950 MiB hard limit.");
if (artifactBytes >= warningArtifactBytes) console.warn("Warning: published artifact exceeds the 750 MiB warning threshold.");
for (const filePath of distFiles.filter((candidate) => /\.(?:html|js|xml|txt)$/i.test(candidate))) {
  const source = read(filePath);
  if (/docs\.terra-classic\.money|Terra Classic Docs|docs-terra-classic-money-ogimage/.test(source)) {
    fail("legacy public Docs identity remains in " + path.relative(dist, filePath) + ".");
  }
}

console.log(
  `Static SEO validation passed for ${expectedUrls.length} report URLs, 48 article route canonicals, structured data, and a `
    + `${(artifactBytes / 1024 / 1024).toFixed(2)} MiB published artifact.`,
);
