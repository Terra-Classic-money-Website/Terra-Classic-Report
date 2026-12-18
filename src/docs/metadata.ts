import type { ReportPage } from "./types";

export const siteUrl = "https://report.terra-classic.money";
export const siteName = "Terra Classic Four Years After: State of the Chain Report (2022–2026)";
const author = { "@type": "Person", name: "Dawid Skinder", url: "https://dawidskinder.pl/" };

export function structuredData(page: ReportPage) {
  const overview = page.slug === "start";
  const url = siteUrl + page.path;
  const report = { "@type": "Report", "@id": siteUrl + "/#report", name: siteName, url: siteUrl + "/", author };
  return JSON.stringify({
    "@context": "https://schema.org",
    ...(overview ? report : {
      "@type": "Chapter", "@id": url + "#chapter", name: page.title, url, author, isPartOf: report,
    }),
    description: page.metaDescription,
    image: siteUrl + "/assets/terraclassic-report-ogimage.png",
    inLanguage: "en",
    mainEntityOfPage: {
      "@type": "WebPage", "@id": url,
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Report", item: report.url },
          ...(overview ? [] : [
            { "@type": "ListItem", position: 2, name: page.group, item: report.url + "#" + page.groupId },
            { "@type": "ListItem", position: 3, name: page.title, item: url },
          ]),
        ],
      },
    },
  }).replaceAll("<", "\\u003c");
}
