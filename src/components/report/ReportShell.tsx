import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import type { ReportNavItem, RenderedPage, ReportSearchEntry } from "../../docs/types";
import { reportGroups } from "../../docs/routing";

const REPORT_LOGO = "/assets/terraclassic-report-logo.svg";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className={`docs-menu-icon ${open ? "docs-menu-icon--open" : ""}`} aria-hidden="true">
      <span /><span /><span /><span /><span /><span /><span /><span /><span />
    </span>
  );
}

function NavClusterIcon({ variant = "branch-down" }: { variant?: "branch-down" | "back" }) {
  return <span className={`docs-nav-cluster docs-nav-cluster--${variant}`} aria-hidden="true" />;
}

function Breadcrumbs({ page }: { page: RenderedPage }) {
  return (
    <nav className="docs-breadcrumbs" aria-label="Breadcrumbs">
      <a href="/">Report</a>
      {page.slug !== "start" && (
        <span>
          <span aria-hidden="true">/</span>
          <span>{page.group}</span>
        </span>
      )}
    </nav>
  );
}

function SearchBox({ onNavigate }: { onNavigate: () => void }) {
  const [query, setQuery] = useState("");
  const [searchIndex, setSearchIndex] = useState<ReportSearchEntry[] | null>(null);
  function prepareSearch() {
    if (!searchIndex) void import("../../docs/generated/searchIndex").then(({ searchIndex }) => setSearchIndex(searchIndex));
  }
  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!searchIndex || trimmed.length < 2) return [];
    return searchIndex
      .map((entry) => {
        const title = entry.title.toLowerCase();
        const headings = entry.headings.toLowerCase();
        const description = entry.description.toLowerCase();
        const group = entry.group.toLowerCase();
        const body = entry.text.toLowerCase();
        const score = (title === trimmed ? 100 : 0)
          + (title.includes(trimmed) ? 40 : 0)
          + (headings.includes(trimmed) ? 20 : 0)
          + (description.includes(trimmed) ? 12 : 0)
          + (group.includes(trimmed) ? 8 : 0)
          + (body.includes(trimmed) ? 1 : 0);
        return { entry, score };
      })
      .filter((result) => result.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }, [query, searchIndex]);

  return (
    <div className="docs-search">
      <div className="docs-search-control">
        <span className="docs-search-icon" aria-hidden="true" />
        <input
          id="docs-search-input"
          type="search"
          value={query}
          aria-label="Search report"
          placeholder="Search the report"
          onFocus={prepareSearch}
          onChange={(event) => {
            prepareSearch();
            setQuery(event.target.value);
          }}
        />
      </div>
      {searchIndex && query.trim().length >= 2 && (
        <div className="docs-search-results">
          {results.length > 0 ? results.map(({ entry }) => (
            <a href={entry.path} key={entry.slug} onClick={onNavigate}>
              <strong>{entry.title}</strong>
              <span>{entry.group}</span>
            </a>
          )) : <p>No local matches.</p>}
        </div>
      )}
    </div>
  );
}

function navItemContainsPage(item: ReportNavItem, slug: string): boolean {
  return (item.type === "page" && item.page.slug === slug) || item.children.some((child) => navItemContainsPage(child, slug));
}

function navItemId(item: ReportNavItem) {
  return item.type === "page" ? item.page.slug : item.id;
}

function navItemTitle(item: ReportNavItem) {
  return item.type === "page" ? item.page.navTitle : item.title;
}

function ReportNavNode({
  item,
  depth = 0,
  activePage,
  expandedSlugs,
  onToggleExpanded,
  onNavigate,
}: {
  item: ReportNavItem;
  depth?: number;
  activePage: RenderedPage | null;
  expandedSlugs: Set<string>;
  onToggleExpanded: (slug: string) => void;
  onNavigate: () => void;
}) {
  const childrenInnerRef = useRef<HTMLDivElement>(null);
  const [childrenHeight, setChildrenHeight] = useState(0);
  const itemId = navItemId(item);
  const itemTitle = navItemTitle(item);
  const isActive = item.type === "page" && item.page.slug === activePage?.slug;
  const hasActiveChild = activePage ? item.children.some((child) => navItemContainsPage(child, activePage.slug)) : false;
  const hasChildren = item.children.length > 0;
  const expanded = isActive || hasActiveChild || expandedSlugs.has(itemId);

  useLayoutEffect(() => {
    if (!hasChildren || !childrenInnerRef.current) return;

    const element = childrenInnerRef.current;
    const updateHeight = () => setChildrenHeight(element.scrollHeight);
    updateHeight();

    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(updateHeight);
    observer.observe(element);
    return () => observer.disconnect();
  }, [activePage?.slug, expanded, expandedSlugs, hasChildren]);

  const childrenStyle = {
    "--docs-nav-children-height": `${childrenHeight}px`,
  } as CSSProperties;
  const childrenId = `docs-nav-children-${itemId.replace(/[^a-z0-9_-]/gi, "-")}`;
  const rowClassName = [
    "docs-nav-row",
    isActive ? "docs-nav-row--active" : "",
    hasChildren ? "docs-nav-row--branch" : "",
    expanded ? "docs-nav-row--expanded" : "",
    item.type === "label" ? "docs-nav-row--label" : "",
  ].filter(Boolean).join(" ");

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (hasChildren) {
      const isModifiedClick = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
      const usesSplitControls = typeof window !== "undefined" && window.matchMedia("(max-width: 1299px)").matches;
      if (!isModifiedClick && !usesSplitControls) onToggleExpanded(itemId);
    }
    onNavigate();
  };

  return (
    <div className={`docs-nav-node docs-nav-node--depth-${depth}`} key={itemId}>
      <div className={rowClassName}>
        {item.type === "page" ? (
          <a
            className="docs-nav-link"
            href={item.page.path}
            aria-current={isActive ? "page" : undefined}
            aria-expanded={hasChildren ? expanded : undefined}
            aria-controls={hasChildren ? childrenId : undefined}
            onClick={handleLinkClick}
          >
            <span>{itemTitle}</span>
            {hasChildren && <NavClusterIcon variant="branch-down" />}
          </a>
        ) : (
          <button
            className="docs-nav-link docs-nav-label-button"
            type="button"
            aria-expanded={hasChildren ? expanded : undefined}
            aria-controls={hasChildren ? childrenId : undefined}
            onClick={() => onToggleExpanded(itemId)}
          >
            <span>{itemTitle}</span>
            {hasChildren && <NavClusterIcon variant="branch-down" />}
          </button>
        )}
        {hasChildren && (
          <button
            className="docs-nav-toggle"
            type="button"
            aria-label={`${expanded ? "Collapse" : "Expand"} ${itemTitle}`}
            aria-expanded={expanded}
            aria-controls={childrenId}
            onClick={() => onToggleExpanded(itemId)}
          >
            <NavClusterIcon variant="branch-down" />
          </button>
        )}
      </div>
      {hasChildren && (
        <div
          id={childrenId}
          className={expanded ? "docs-nav-children docs-nav-children--open" : "docs-nav-children"}
          aria-hidden={!expanded}
          style={childrenStyle}
        >
          <div className="docs-nav-children-inner" ref={childrenInnerRef}>
            {item.children.map((child) => (
              <ReportNavNode
                activePage={activePage}
                depth={depth + 1}
                expandedSlugs={expandedSlugs}
                item={child}
                key={navItemId(child)}
                onNavigate={onNavigate}
                onToggleExpanded={onToggleExpanded}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ReportSidebar({
  activePage,
  drawerOpen,
  onNavigate,
}: {
  activePage: RenderedPage | null;
  drawerOpen: boolean;
  onNavigate: () => void;
}) {
  const [expandedSlugs, setExpandedSlugs] = useState<Set<string>>(() => new Set());
  const groups = useMemo(() => reportGroups(), []);

  const findNavItem = (slug: string) => {
    const stack = groups.flatMap((group) => group.items);
    while (stack.length > 0) {
      const item = stack.shift()!;
      if (navItemId(item) === slug) return item;
      stack.push(...item.children);
    }
    return null;
  };

  useEffect(() => {
    if (!activePage) return;

    const parents = new Set<string>();
    let parentSlug = activePage.navParent;

    while (parentSlug) {
      const parent = findNavItem(parentSlug);
      if (!parent) break;
      parents.add(parentSlug);
      parentSlug = parent.type === "page" ? parent.page.navParent : null;
    }

    if (parents.size === 0) return;
    setExpandedSlugs((current) => new Set([...current, ...parents]));
  }, [activePage]);

  const toggleExpanded = (slug: string) => {
    setExpandedSlugs((current) => {
      const next = new Set(current);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  return (
    <aside className={`docs-sidebar ${drawerOpen ? "docs-sidebar--open" : ""}`}>
      <div className="docs-sidebar-inner">
        <div className="docs-sidebar-brand">
          <a className="docs-brand-lockup" href="/" aria-label="Terra Classic Report overview" onClick={onNavigate}>
            <img className="docs-brand-full" src={REPORT_LOGO} width={975} height={456} alt="" />
          </a>
        </div>

        <SearchBox onNavigate={onNavigate} />

        <div className="docs-sidebar-scroll">
          <nav className="docs-nav" aria-label="Report navigation">
            {groups.map((group) => (
              <section className="docs-nav-group" key={group.label}>
                <h2>{group.label}:</h2>
                <div className="docs-nav-rows">
                  {group.items.map((item) => (
                    <ReportNavNode
                      activePage={activePage}
                      expandedSlugs={expandedSlugs}
                      item={item}
                      key={navItemId(item)}
                      onNavigate={onNavigate}
                      onToggleExpanded={toggleExpanded}
                    />
                  ))}
                </div>
              </section>
            ))}
          </nav>

          <footer className="docs-sidebar-footer">
            <a className="docs-sidebar-back" href="https://terra-classic.money/">
              <NavClusterIcon variant="back" />
              <span>Back to Terra-Classic.money</span>
            </a>
            <div className="docs-sidebar-summary">
              <p>
                Independent, evidence-led assessment of Terra Classic’s protocol health, governance reality, economics, ecosystem traction, brand/reputation, and risk—written primarily for investors, and secondarily for builders and validators. Its goal is to replace narratives with verifiable facts, identify the true blockers to recovery, and define what must change for Terra Classic to regain competitiveness.
              </p>
              <p>Report authored by <a href="https://dawidskinder.pl/">DawidSkinder.pl</a>.</p>
            </div>
          </footer>
        </div>
      </div>
    </aside>
  );
}

function TableOfContents({ page }: { page: RenderedPage }) {
  const maxDepth = page.tocDepth ?? 3;
  const headings = page.headings.filter((heading) => heading.depth <= maxDepth);
  if (headings.length === 0) return null;
  return (
    <aside className="docs-toc" aria-label="On this page">
      <h2>On this page</h2>
      <nav>
        {headings.map((heading) => (
          <a className={`docs-toc-link docs-toc-link--depth-${heading.depth}`} href={`#${heading.id}`} key={heading.id}>
            {heading.title}
          </a>
        ))}
      </nav>
    </aside>
  );
}

export function ReportShell({ activePage, children }: { activePage: RenderedPage | null; children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("docs-drawer-open", drawerOpen);
    document.body.classList.toggle("docs-drawer-open", drawerOpen);
    return () => {
      document.documentElement.classList.remove("docs-drawer-open");
      document.body.classList.remove("docs-drawer-open");
    };
  }, [drawerOpen]);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <div className="docs-app">
      <header className="docs-mobile-topbar">
        <div className="docs-mobile-brand-group">
          <button className="docs-mobile-menu" type="button" aria-label={drawerOpen ? "Close report navigation" : "Open report navigation"} aria-expanded={drawerOpen} onClick={() => setDrawerOpen((open) => !open)}>
            <MenuIcon open={drawerOpen} />
          </button>
          <span className="docs-mobile-separator" aria-hidden="true" />
          <a className="docs-mobile-brand" href="/" onClick={closeDrawer} aria-label="Terra Classic Report overview">
            <img src={REPORT_LOGO} width={975} height={456} alt="" />
          </a>
        </div>
        <a className="docs-mobile-back" href="https://terra-classic.money/">
          <NavClusterIcon variant="back" />
          <span>Back to Terra-Classic.money</span>
        </a>
      </header>

      <ReportSidebar activePage={activePage} drawerOpen={drawerOpen} onNavigate={closeDrawer} />
      <button
        className="docs-drawer-backdrop"
        type="button"
        aria-label="Close report navigation"
        onClick={closeDrawer}
      />

      <main className="docs-main">
        <div className="docs-content-grid">
          <article className="docs-article">
            {activePage && <Breadcrumbs page={activePage} />}
            {children}
          </article>
          {activePage && <TableOfContents page={activePage} />}
        </div>
      </main>
    </div>
  );
}
