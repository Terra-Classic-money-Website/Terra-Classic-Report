export type ReportHeading = {
  depth: number;
  title: string;
  id: string;
};

export type ReportStatus = "reviewed";

export type ReportPage = {
  slug: string;
  path: string;
  metaDescription: string;
  groupId: string;
  sourceFile: string;
  group: string;
  navTitle: string;
  navDepth: number;
  navParent: string | null;
  navHasChildren: boolean;
  navOrder: number;
  title: string;
  description: string;
  status: ReportStatus;
  reviewed: boolean;
  sectionOrder: number;
  articleOrder: number;
  contentSha256: string;
  tocDepth: number;
  headings: ReportHeading[];
  body: string;
  previousSlug: string | null;
  nextSlug: string | null;
};

export type RenderedPage = Omit<ReportPage, "body"> & { articleHtml: string };

export type ReportSearchEntry = {
  slug: string;
  path: string;
  title: string;
  description: string;
  group: string;
  headings: string;
  text: string;
};

export type ReportNavGroup = {
  label: string;
  items: ReportNavItem[];
};

export type ReportNavPageItem = {
  type: "page";
  page: Pick<ReportPage, "slug" | "path" | "title" | "navTitle" | "navParent" | "navOrder">;
  children: ReportNavItem[];
};

export type ReportNavLabelItem = {
  type: "label";
  id: string;
  title: string;
  children: ReportNavItem[];
};

export type ReportNavItem = ReportNavPageItem | ReportNavLabelItem;

export type ReportNavBlueprintPageItem = {
  type: "page";
  slug: string;
  children: ReportNavBlueprintItem[];
};

export type ReportNavBlueprintLabelItem = {
  type: "label";
  id: string;
  title: string;
  children: ReportNavBlueprintItem[];
};

export type ReportNavBlueprintItem = ReportNavBlueprintPageItem | ReportNavBlueprintLabelItem;

export type ReportNavBlueprintGroup = {
  label: string;
  items: ReportNavBlueprintItem[];
};
