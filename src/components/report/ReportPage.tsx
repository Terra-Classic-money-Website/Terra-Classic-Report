import type { RenderedPage } from "../../docs/types";
import { getPageBySlug } from "../../docs/routing";

export function ReportPage({ page }: { page: RenderedPage }) {
  const previous = getPageBySlug(page.previousSlug);
  const next = getPageBySlug(page.nextSlug);

  return (
    <>
      <header className="docs-page-header">
        <h1>{page.title}</h1>
        <p>{page.description}</p>
      </header>

      {/* Only the build-time React Markdown renderer supplies this HTML. */}
      <div className="docs-markdown" dangerouslySetInnerHTML={{ __html: page.articleHtml }} />

      <footer className="docs-page-footer">
        <nav className="docs-page-neighbors" aria-label="Previous and next pages">
          {previous ? <a href={previous.path}><span>Previous</span>{previous.title}</a> : <span />}
          {next ? <a href={next.path}><span>Next</span>{next.title}</a> : <span />}
        </nav>
      </footer>
    </>
  );
}
