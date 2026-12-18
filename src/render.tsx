import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { App } from "./App";
import { MarkdownContent } from "./docs/markdown";
import type { RenderedPage, ReportPage } from "./docs/types";
export { structuredData, siteName, siteUrl } from "./docs/metadata";

export function preparePage({ body, ...page }: ReportPage): RenderedPage {
  const articleHtml = renderToStaticMarkup(<MarkdownContent markdown={body} headings={page.headings} />);
  return { ...page, articleHtml };
}

export function render(page: RenderedPage | null) {
  return renderToString(<App initialPage={page} />);
}
