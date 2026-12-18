import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");
const manifestPath = path.join(root, "src/docs/generated/reportManifest.ts");
const indexPath = path.join(dist, "index.html");

const { render, structuredData, siteName: titleSuffix, siteUrl } = await import("../tmp/report-renderer/render.js");
const notFoundTitle = `Page not found - ${titleSuffix}`;
const notFoundDescription = "The requested Terra Classic Report page could not be found. Search the report or return to its overview.";

if (!fs.existsSync(indexPath)) {
  throw new Error("dist/index.html does not exist. Run vite build first.");
}

const manifestSource = fs.readFileSync(manifestPath, "utf8");
const match = manifestSource.match(/export const reportPages = ([\s\S]*?) satisfies ReportPage\[];/);
if (!match) throw new Error("Could not read generated report manifest.");

const pages = JSON.parse(match[1]);
const pageModules = new Map(fs.readdirSync(path.join(dist, "assets"))
  .filter((name) => /^\d+-[\w-]+\.js$/.test(name))
  .map((name) => [name.split("-")[0], name]));
const html = fs.readFileSync(indexPath, "utf8");
if (!html.includes('<div id="root"></div>')) throw new Error("Run vite build before writing routes.");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;");
}

function absoluteUrl(pathname) {
  return `${siteUrl}${pathname}`;
}

function renderDocument(page) {
  const rendered = page && JSON.parse(fs.readFileSync(path.join("tmp/report-pages", page.navOrder + ".json"), "utf8"));
  const overview = page?.slug === "start";
  const title = escapeHtml(!page ? notFoundTitle : overview ? titleSuffix : page.title + " - " + titleSuffix);
  const description = escapeHtml(page?.metaDescription ?? notFoundDescription);
  const canonical = escapeHtml(absoluteUrl(page?.path ?? "/404.html"));
  const head = [
    '<link rel="alternate" type="text/plain" href="/llms.txt" title="Report index" />',
    '<meta name="author" content="Dawid Skinder" />',
  ];
  if (page) {
    head.push(
      ...structuredData(rendered).map((json) => `<script type="application/ld+json" data-report>${json}</script>`),
      `<link rel="alternate" type="text/markdown" href="${canonical}index.md" />`,
    );
    const module = pageModules.get(String(page.navOrder));
    if (!module) throw new Error("Missing browser module for " + page.path);
    head.push(`<link rel="modulepreload" crossorigin href="/assets/${module}" />`);
  } else {
    head.push('<meta name="robots" content="noindex" />');
  }
  const poster = page?.body.match(/^:::video src="[^"]+" poster="([^"]+)"/)?.[1];
  if (poster) head.push(`<link rel="preload" as="image" fetchpriority="high" href="${escapeHtml(poster)}" />`);

  return html
    .replace("</head>", () => head.join("\n    ") + "\n  </head>")
    .replace('<div id="root"></div>', () => `<div id="root">${render(rendered)}</div>`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`)
    .replace('<meta property="og:type" content="website" />', `<meta property="og:type" content="${page && !overview ? "article" : "website"}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${description}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`);
}

function writeTextFile(filePath, content) {
  fs.writeFileSync(filePath, `${content.trim()}\n`);
}

function publicMarkdown(page) {
  const canonical = absoluteUrl(page.path);
  const body = page.body
    .replace(/^:::video src="([^"]+)" poster="[^"]+" title="([^"]+)" :::$/gm,
      (_, src, title) => `[Video: ${title}](${absoluteUrl(src)})`)
    .replace(/\]\(([/#][^)]+)\)/g, (_, href) => `](${new URL(href, canonical).href})`);
  return [
    "# " + page.title,
    `[Canonical page](${canonical}) · [Dawid Skinder](https://dawidskinder.pl/) · [Report index](${siteUrl}/llms.txt)`,
    page.metaDescription,
    body.trim(),
    "## Section links",
    page.headings.map(({ title, id }) => `- [${title}](${canonical}#${id})`).join("\n"),
  ].join("\n\n");
}

const fullReport = [];
const index = ["# " + titleSuffix, "", "> " + pages[0].metaDescription, "", "## Start here"];
const entry = (page) => `- [${page.title}](${absoluteUrl(page.path)}index.md): ${page.metaDescription}`;
for (const order of [0, 102, 301, 303, 1303]) index.push(entry(pages.find((page) => page.navOrder === order)));
let group;
for (const page of pages) {
  const dir = path.join(dist, page.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), renderDocument(page));
  const markdown = publicMarkdown(page);
  writeTextFile(path.join(dir, "index.md"), markdown);
  fullReport.push(markdown);
  if (page.slug === "start") continue;
  if (group !== page.group) {
    group = page.group;
    index.push("", "## " + group);
  }
  index.push(entry(page));
}
index.push("", "## Optional", "- [Complete report](" + siteUrl + "/llms-full.txt)");
writeTextFile(path.join(dist, "llms-full.txt"), fullReport.join("\n\n---\n\n"));
writeTextFile(path.join(dist, "llms.txt"), index.join("\n"));
fs.writeFileSync(path.join(dist, "404.html"), renderDocument(null));

const sitemapUrls = [
  absoluteUrl("/"),
  ...pages
    .filter((page) => page.slug !== "start")
    .map((page) => absoluteUrl(page.path)),
];

writeTextFile(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`).join("\n")}
</urlset>`);

writeTextFile(path.join(dist, "robots.txt"), `User-agent: *
Allow: /

Sitemap: ${absoluteUrl("/sitemap.xml")}`);

console.log(`Wrote 48 static report article entries, 404.html, robots.txt, and sitemap.xml with ${sitemapUrls.length} URLs.`);
