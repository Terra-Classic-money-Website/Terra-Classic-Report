import { useEffect, useState } from "react";
import { ReportShell } from "./components/report/ReportShell";
import { ReportPage } from "./components/report/ReportPage";
import { findPageByPath, pagePath } from "./docs/routing";
import type { ReportPage as ReportPageType } from "./docs/types";

const SITE_URL = "https://report.terra-classic.money";
const SITE_NAME = "Terra Classic Four Years After: State of the Chain Report (2022–2026)";
const NOT_FOUND_TITLE = `Page not found - ${SITE_NAME}`;
const NOT_FOUND_DESCRIPTION = "The requested Terra Classic Report page could not be found. Search the report or return to its overview.";
const HASH_SCROLL_OFFSET = 24;
const HASH_SCROLL_RUNWAY_PROPERTY = "--docs-hash-scroll-runway";

function currentPage() {
  return findPageByPath(window.location.pathname);
}

function absolutePageUrl(slug: string) {
  return slug === "start" ? `${SITE_URL}/` : `${SITE_URL}${pagePath(slug)}`;
}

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

export function App() {
  const [page, setPage] = useState<ReportPageType | null>(currentPage);

  useEffect(() => {
    const onPopState = () => {
      setPage(currentPage());
      if (window.location.hash) {
        scheduleHashScroll(window.location.hash);
      } else {
        scrollToPageTop();
      }
    };
    const onClick = (event: MouseEvent) => {
      const anchor = closestAnchor(event.target);
      if (!anchor) return;
      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin) return;
      if (anchor.target || anchor.hasAttribute("download")) return;
      const next = findPageByPath(url.pathname);
      if (!next) return;
      event.preventDefault();
      window.history.pushState({}, "", `${pagePath(next.slug)}${url.hash}`);
      setPage(next);
      if (url.hash) {
        scheduleHashScroll(url.hash, "smooth");
      } else {
        scrollToPageTop();
      }
    };

    if (window.location.hash) scheduleHashScroll(window.location.hash);
    window.addEventListener("popstate", onPopState);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", onPopState);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (!page) {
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
    const canonicalUrl = absolutePageUrl(page.slug);

    document.title = title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl);
    setMetaContent('meta[name="description"]', page.description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', page.description);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', page.description);
  }, [page]);

  return (
    <ReportShell activePage={page}>
      {page ? <ReportPage page={page} /> : <NotFoundPage />}
    </ReportShell>
  );
}
