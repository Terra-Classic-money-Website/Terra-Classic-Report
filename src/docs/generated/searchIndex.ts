import type { ReportSearchEntry } from "../types";
import { reportPages } from "./reportManifest";

export const searchIndex = reportPages.map((page) => ({
  slug: page.slug,
  path: page.path,
  title: page.title,
  description: page.description,
  group: page.group,
  headings: page.headings.map((heading) => heading.title).join(" "),
  text: page.body
    .replace(/:::video[^\n]*:::/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_\x60|[\]()]|\s+-\s+/g, " ")
    .replace(/\s+/g, " ")
    .trim(),
})) satisfies ReportSearchEntry[];
