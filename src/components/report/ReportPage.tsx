import type { ReportPage as ReportPageType } from "../../docs/types";
import { getPageBySlug } from "../../docs/routing";
import { MarkdownContent } from "../../docs/markdown";

export function ReportPage({ page }: { page: ReportPageType }) {
  const previous = getPageBySlug(page.previousSlug);
  const next = getPageBySlug(page.nextSlug);

  return (
    <>
      <header className="docs-page-header">
        <h1>{page.title}</h1>
        <p>{page.description}</p>
      </header>

      <MarkdownContent headings={page.headings} markdown={page.body} />

      <footer className="docs-page-footer">
        <nav className="docs-page-neighbors" aria-label="Previous and next pages">
          {previous ? <a href={previous.path}><span>Previous</span>{previous.title}</a> : <span />}
          {next ? <a href={next.path}><span>Next</span>{next.title}</a> : <span />}
        </nav>
      </footer>
    </>
  );
}
