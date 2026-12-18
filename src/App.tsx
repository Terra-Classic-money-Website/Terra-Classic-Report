import { useEffect, useState } from "react";
import { ReportShell } from "./components/report/ReportShell";
import { ReportPage } from "./components/report/ReportPage";
import { findPageByPath, loadPage } from "./docs/routing";
import type { RenderedPage } from "./docs/types";
import { siteName as SITE_NAME, siteUrl as SITE_URL, structuredData } from "./docs/metadata";

const NOT_FOUND_TITLE = `Page not found - ${SITE_NAME}`;
const NOT_FOUND_DESCRIPTION = "The requested Terra Classic Report page could not be found. Search the report or return to its overview.";
const HASH_SCROLL_OFFSET = 24;
const HASH_SCROLL_RUNWAY_PROPERTY = "--docs-hash-scroll-runway";

function currentAbsoluteUrl() {
  return `${SITE_URL}${window.location.pathname}`;
}

function clearHashScrollRunway() {
  document.documentElement.style.removeProperty(HASH_SCROLL_RUNWAY_PROPERTY);
}

function hashTarget(hash: string) {
  if (!hash.startsWith("#") || hash.length === 1) return null;

  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

function scrollToHash(hash: string, behavior: ScrollBehavior = "auto") {
  clearHashScrollRunway();
  const target = hashTarget(hash);
  if (!target) return;

  const targetTop = target.getBoundingClientRect().top + window.scrollY;
  const scrollTop = Math.max(0, targetTop - HASH_SCROLL_OFFSET);
  const maximumScrollTop = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const requiredRunway = Math.max(0, scrollTop - maximumScrollTop);

  if (requiredRunway > 0) {
    document.documentElement.style.setProperty(HASH_SCROLL_RUNWAY_PROPERTY, `${Math.ceil(requiredRunway)}px`);
  }

  window.scrollTo({ top: scrollTop, behavior });
}

function scheduleHashScroll(hash: string, behavior: ScrollBehavior = "auto") {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => scrollToHash(hash, behavior));
  });
}

function scrollToPageTop() {
  clearHashScrollRunway();
  window.scrollTo({ top: 0 });
}

function closestAnchor(target: EventTarget | null) {
  if (target instanceof Element) return target.closest("a");
  if (target instanceof Node) return target.parentElement?.closest("a") ?? null;
  return null;
}

function setMetaContent(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute("content", content);
}

function setRobotsNoIndex(enabled: boolean) {
  const existing = document.querySelector('meta[name="robots"]');

  if (!enabled) {
    existing?.remove();
    return;
  }

  const robots = existing ?? document.createElement("meta");
  robots.setAttribute("name", "robots");
  robots.setAttribute("content", "noindex");

  if (!existing) document.head.append(robots);
}

function NotFoundPage() {
  return (
    <div className="docs-not-found">
      <nav className="docs-breadcrumbs" aria-label="Breadcrumbs">
        <a href="/">Report</a>
        <span>
          <span aria-hidden="true">/</span>
          <span>Page not found</span>
        </span>
      </nav>

      <header className="docs-page-header docs-not-found-header">
        <span className="docs-error-code">404</span>
        <h1>Page not found</h1>
        <p>
          The report page you requested does not exist. Search the report from the sidebar, return to the overview, or visit the main Terra Classic website.
        </p>
      </header>

      <div className="docs-not-found-actions" aria-label="404 page actions">
        <a className="docs-action-link docs-action-link--primary" href="/">Go to report overview</a>
        <a className="docs-action-link" href="https://terra-classic.money/">Back to Terra-Classic.money</a>
      </div>
    </div>
  );
}

export function App({ initialPage }: { initialPage: RenderedPage | null }) {
  const [page, setPage] = useState(initialPage);

  useEffect(() => {
    let navigation = 0;
    async function navigate(url: URL, push: boolean) {
      const id = ++navigation;
      try {
        const next = await loadPage(url.pathname);
        if (id !== navigation) return;
        if (push) window.history.pushState({}, "", url.pathname + url.hash);
        setPage(next);
        if (url.hash) scheduleHashScroll(url.hash, push ? "smooth" : "auto");
        else scrollToPageTop();
      } catch {
        // A deployment may replace the hashed module while a tab is open.
        if (id === navigation) window.location.assign(url.href);
      }
    }
    const onPopState = () => void navigate(new URL(window.location.href), false);
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const anchor = closestAnchor(event.target);
      if (!anchor || anchor.target || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin || !findPageByPath(url.pathname)) return;
      event.preventDefault();
      if (url.pathname === window.location.pathname) {
        navigation++;
        window.history.pushState({}, "", url.pathname + url.hash);
        if (url.hash) scheduleHashScroll(url.hash, "smooth");
        else scrollToPageTop();
        return;
      }
      void navigate(url, true);
    };

    if (window.location.hash) scheduleHashScroll(window.location.hash);
    window.addEventListener("popstate", onPopState);
    document.addEventListener("click", onClick);
    return () => {
      navigation++;
      window.removeEventListener("popstate", onPopState);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    const schemas = document.head.querySelectorAll('script[type="application/ld+json"][data-report]');
    const alternate = document.querySelector('link[rel="alternate"][type="text/markdown"]');
    if (!page) {
      schemas.forEach((script) => script.remove());
      setMetaContent('meta[property="og:type"]', "website");
      alternate?.remove();
      setRobotsNoIndex(true);
      document.title = NOT_FOUND_TITLE;
      document.querySelector('link[rel="canonical"]')?.setAttribute("href", currentAbsoluteUrl());
      setMetaContent('meta[name="description"]', NOT_FOUND_DESCRIPTION);
      setMetaContent('meta[property="og:title"]', NOT_FOUND_TITLE);
      setMetaContent('meta[property="og:description"]', NOT_FOUND_DESCRIPTION);
      setMetaContent('meta[property="og:url"]', currentAbsoluteUrl());
      setMetaContent('meta[name="twitter:title"]', NOT_FOUND_TITLE);
      setMetaContent('meta[name="twitter:description"]', NOT_FOUND_DESCRIPTION);
      return;
    }

    setRobotsNoIndex(false);
    const title = page.slug === "start" ? SITE_NAME : `${page.title} - ${SITE_NAME}`;
    const canonicalUrl = SITE_URL + page.path;
    const blocks = structuredData(page);
    blocks.forEach((json, index) => {
      const script = schemas[index] ?? document.createElement("script");
      if (script.textContent !== json) script.textContent = json;
      if (!schemas[index]) {
        script.setAttribute("type", "application/ld+json");
        script.setAttribute("data-report", "");
        document.head.append(script);
      }
    });
    schemas.forEach((script, index) => {
      if (index >= blocks.length) script.remove();
    });
    setMetaContent('meta[property="og:type"]', page.slug === "start" ? "website" : "article");
    const markdown = alternate ?? document.createElement("link");
    markdown.setAttribute("rel", "alternate");
    markdown.setAttribute("type", "text/markdown");
    markdown.setAttribute("href", canonicalUrl + "index.md");
    if (!alternate) document.head.append(markdown);

    document.title = title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl);
    setMetaContent('meta[name="description"]', page.metaDescription);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', page.metaDescription);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', page.metaDescription);
  }, [page]);

  return (
    <ReportShell activePage={page}>
      {page ? <ReportPage page={page} /> : <NotFoundPage />}
    </ReportShell>
  );
}
