import { reportPages } from "./generated/reportManifest";
import { reportNavBlueprint } from "./generated/reportNav";
import type { ReportNavBlueprintItem, ReportNavGroup, ReportNavItem } from "./types";

const defaultPage = reportPages.find((page) => page.slug === "start") ?? reportPages[0];

export function normalizePathname(pathname: string) {
  const decoded = decodeURIComponent(pathname);
  const withoutBase = decoded.replace(/^\/+|\/+$/g, "");
  return withoutBase || defaultPage.slug;
}

export function pagePath(slug: string) {
  if (slug === "start") return "/";
  return `/${slug.replace(/^\/+|\/+$/g, "")}/`;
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
