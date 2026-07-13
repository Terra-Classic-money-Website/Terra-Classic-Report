import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/docs.css";
import "./styles/designsystem.css";

function DesignSystem() {
  const navRows = ["Front Matter", "Premise & Gift Problem", "Methodology & Evidence", "Protocol & Network Health", "Appendices"];

  return (
    <main className="ds-main">
      <section className="ds-hero">
        <img src="/assets/terraclassic-report-logo.svg" alt="Terra Classic Four Years After: State of the Chain Report" />
        <div>
          <h1>Terra Classic Report design system</h1>
          <p>Report patterns inherit the existing Terra Classic website typography, token scale, restrained navigation behavior, and public-interest tone.</p>
        </div>
      </section>

      <section className="ds-section">
        <h2>Typography</h2>
        <div className="ds-type-grid">
          <div><span>H1</span><strong className="ds-h1">Four Years After</strong></div>
          <div><span>H2</span><strong className="ds-h2">State of the Chain Report</strong></div>
          <div><span>Body</span><p>Readable long-form analysis with enough density for investors, builders, and validators while retaining the established website design.</p></div>
        </div>
      </section>

      <section className="ds-section">
        <h2>Report Sidebar Navigation</h2>
        <div className="ds-sidebar-sample">
          <div className="docs-search">
            <div className="docs-search-control">
              <span className="docs-search-icon" aria-hidden="true" />
              <input aria-label="Search report" placeholder="Search the report" readOnly />
            </div>
          </div>
          <h3>Report navigation:</h3>
          {navRows.map((row, index) => (
            <a className={index === 1 ? "docs-nav-row docs-nav-row--active" : "docs-nav-row"} href="/" key={row} onClick={(event) => event.preventDefault()}>
              <span>{row}</span>
            </a>
          ))}
          <a className="docs-nav-row docs-nav-row--branch" href="/" onClick={(event) => event.preventDefault()}>
            <span>Status and history</span>
            <span className="docs-nav-cluster docs-nav-cluster--branch-down" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="ds-section">
        <h2>Page Header Rhythm</h2>
        <div className="ds-page-sample">
          <header className="docs-page-header">
            <h1>Report overview</h1>
            <p>An independent, evidence-led assessment of Terra Classic from 2022 through 2026.</p>
          </header>
          <div className="docs-markdown">
            <p>The report examines protocol health, governance, economics, adoption, reputation, accountability, and risk through a declared evidence model.</p>
          </div>
        </div>
      </section>

      <section className="ds-section">
        <h2>404 Error State</h2>
        <div className="ds-page-sample">
          <div className="docs-not-found">
            <nav className="docs-breadcrumbs" aria-label="Breadcrumbs">
              <a href="/" onClick={(event) => event.preventDefault()}>Report</a>
              <span>
                <span aria-hidden="true">/</span>
                <span>Page not found</span>
              </span>
            </nav>
            <header className="docs-page-header docs-not-found-header">
              <span className="docs-error-code">404</span>
              <h1>Page not found</h1>
              <p>The requested report page does not exist or may have moved. Keep the reader inside the report and offer clear wayfinding.</p>
            </header>
            <div className="docs-not-found-actions" aria-label="404 page actions">
              <a className="docs-action-link docs-action-link--primary" href="/" onClick={(event) => event.preventDefault()}>Go to report overview</a>
              <a className="docs-action-link" href="/" onClick={(event) => event.preventDefault()}>Back to Terra-Classic.money</a>
            </div>
          </div>
        </div>
      </section>

      <section className="ds-section">
        <h2>Markdown Surface</h2>
        <div className="docs-markdown ds-markdown-sample">
          <h2 id="sample-heading"><a className="heading-anchor" href="#sample-heading">#</a>Heading anchors</h2>
          <p>Inline links, <code>code</code>, tables, media, and long paragraphs use the same measured rhythm as the production report renderer.</p>
          <pre><code>terrad status</code></pre>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DesignSystem />
  </StrictMode>,
);
