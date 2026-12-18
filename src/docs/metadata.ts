import type { RenderedPage } from "./types";

export const siteUrl = "https://report.terra-classic.money";
export const siteName = "Terra Classic Four Years After: State of the Chain Report (2022–2026)";
const author = { "@type": "Person", name: "Dawid Skinder", url: "https://dawidskinder.pl/" };
const report = { "@type": "Report", "@id": siteUrl + "/#report", name: siteName, url: siteUrl + "/", author };

export function structuredData(page: RenderedPage) {
  const overview = page.slug === "start";
  const url = siteUrl + page.path;
  const entity = {
    ...(overview ? report : {
      "@type": "Article",
      additionalType: "https://schema.org/Chapter",
      "@id": url + "#chapter",
      name: page.title,
      headline: page.title,
      articleSection: page.group,
      url,
      author,
      isPartOf: report,
    }),
    description: page.metaDescription,
    image: siteUrl + "/assets/terraclassic-report-ogimage.png",
    inLanguage: "en",
    mainEntityOfPage: { "@id": url },
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": url + "#breadcrumbs",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Report", item: report.url },
      { "@type": "ListItem", position: 2, name: page.group, item: report.url + "#" + page.groupId },
      { "@type": "ListItem", position: 3, name: page.title, item: url },
    ],
  };
  const webPage = {
    "@type": "WebPage",
    "@id": url,
    url,
    name: page.title,
    mainEntity: { "@id": entity["@id"] },
    ...(!overview && { breadcrumb: { "@id": breadcrumb["@id"] } }),
  };
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": overview ? [entity, webPage] : [entity, webPage, breadcrumb],
  }).replaceAll("<", "\\u003c");
}
