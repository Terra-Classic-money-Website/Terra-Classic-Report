/// <reference types="vite/client" />
import { reportNavBlueprint, routes as reportPages } from "./generated/reportNav";
import type { RenderedPage, ReportNavBlueprintItem, ReportNavGroup, ReportNavItem } from "./types";

const pages = import.meta.glob<RenderedPage>("/tmp/report-pages/*.json", { import: "default" });

export function loadPage(pathname: string) {
  const route = findPageByPath(pathname);
  return route ? pages["/tmp/report-pages/" + route.navOrder + ".json"]() : Promise.resolve(null);
}

const defaultPage = reportPages.find((page) => page.slug === "start") ?? reportPages[0];

export function normalizePathname(pathname: string) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const withoutBase = decoded.replace(/^\/+|\/+$/g, "");
  return withoutBase || defaultPage.slug;
}

export function findPageByPath(pathname: string) {
  const slug = normalizePathname(pathname);
  return reportPages.find((page) => page.slug === slug) ?? null;
}

export function getPageBySlug(slug: string | null) {
  if (!slug) return null;
  return reportPages.find((page) => page.slug === slug) ?? null;
}

export function reportGroups() {
  const itemBySlug = new Map<string, ReportNavItem>();

  for (const page of reportPages) {
    itemBySlug.set(page.slug, { type: "page", page, children: [] });
  }

  const buildItem = (blueprint: ReportNavBlueprintItem): ReportNavItem | null => {
    if (blueprint.type === "label") {
      return {
        type: "label",
        id: blueprint.id,
        title: blueprint.title,
        children: blueprint.children.map(buildItem).filter((item): item is ReportNavItem => item !== null),
      };
    }

    const pageItem = itemBySlug.get(blueprint.slug);
    if (!pageItem) return null;
    pageItem.children = blueprint.children.map(buildItem).filter((item): item is ReportNavItem => item !== null);
    return pageItem;
  };

  const groups: ReportNavGroup[] = [];

  for (const group of reportNavBlueprint) {
    groups.push({
      label: group.label,
      items: group.items.map(buildItem).filter((item): item is ReportNavItem => item !== null),
    });
  }

  return groups;
}
