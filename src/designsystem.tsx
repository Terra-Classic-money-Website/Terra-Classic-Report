import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/docs.css";
import "./styles/designsystem.css";
import { NetworkStatusPanel } from "./components/docs/NetworkStatusPanel";

function DesignSystem() {
  const navRows = ["Learn Terra Classic", "L1 Protocols", "Governance", "For Institutions", "Build & Operate", "Appendices"];

  return (
    <main className="ds-main">
      <section className="ds-hero">
        <img src="/assets/sidebar-logo.svg" alt="Terra Classic" />
        <div>
          <h1>Terra Classic Docs design system</h1>
          <p>Docs-specific patterns inherit the Terra Classic Website typography, token scale, restrained navigation behavior, and public-good tone.</p>
        </div>
      </section>

      <section className="ds-section">
        <h2>Typography</h2>
        <div className="ds-type-grid">
          <div><span>H1</span><strong className="ds-h1">Documentation that stays source-aware.</strong></div>
          <div><span>H2</span><strong className="ds-h2">Run a full node</strong></div>
          <div><span>Body</span><p>Readable long-form technical copy with enough density for operators and builders without drifting into a generic docs template.</p></div>
        </div>
      </section>

      <section className="ds-section">
        <h2>Docs Sidebar Navigation</h2>
        <div className="ds-sidebar-sample">
          <div className="docs-search">
            <div className="docs-search-control">
              <span className="docs-search-icon" aria-hidden="true" />
              <input aria-label="Search docs" placeholder="Search docs" readOnly />
            </div>
          </div>
          <h3>Docs navigation:</h3>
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
        <h2>Content States</h2>
        <div className="ds-state-row">
          <span className="docs-status docs-status--draft">Draft</span>
          <span className="docs-status docs-status--reviewed">Reviewed</span>
        </div>
      </section>

      <section className="ds-section">
        <h2>Page Header Rhythm</h2>
        <div className="ds-page-sample">
          <header className="docs-page-header">
            <h1>Start here</h1>
            <p>High-level walkthrough of the Terra Classic protocol, token utility, and where to dive deeper.</p>
          </header>
          <div className="docs-markdown">
            <p>Terra Classic is a delegated proof-of-stake network powered by LUNC. Validators produce blocks, delegators secure the network through staking, and governance directs protocol evolution.</p>
          </div>
        </div>
      </section>

      <section className="ds-section">
        <h2>Network Status Panel</h2>
        <div className="ds-page-sample">
          <NetworkStatusPanel />
        </div>
      </section>

      <section className="ds-section">
        <h2>404 Error State</h2>
        <div className="ds-page-sample">
          <div className="docs-not-found">
            <nav className="docs-breadcrumbs" aria-label="Breadcrumbs">
              <a href="/" onClick={(event) => event.preventDefault()}>Docs</a>
              <span>
                <span aria-hidden="true">/</span>
                <span>Page not found</span>
              </span>
            </nav>
            <header className="docs-page-header docs-not-found-header">
              <span className="docs-error-code">404</span>
              <h1>Page not found</h1>
              <p>The requested docs page does not exist or may have moved. Keep the user inside the documentation system and offer clear wayfinding.</p>
            </header>
            <div className="docs-not-found-actions" aria-label="404 page actions">
              <a className="docs-action-link docs-action-link--primary" href="/" onClick={(event) => event.preventDefault()}>Go to docs start</a>
              <a className="docs-action-link" href="/" onClick={(event) => event.preventDefault()}>Back to Terra-Classic.money</a>
            </div>
          </div>
        </div>
      </section>

      <section className="ds-section">
        <h2>Markdown Surface</h2>
        <div className="docs-markdown ds-markdown-sample">
          <h2 id="sample-heading"><a className="heading-anchor" href="#sample-heading">#</a>Heading anchors</h2>
          <p>Inline links, <code>code</code>, tables, and long paragraphs use the same measured rhythm as the production docs renderer.</p>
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
