import { renderToString } from "react-dom/server";
import { App } from "./App";
import type { ReportPage } from "./docs/types";
export { structuredData, siteName, siteUrl } from "./docs/metadata";

export function render(page: ReportPage | null) {
  return renderToString(<App initialPage={page} />);
}
