import { Children, isValidElement, type ComponentPropsWithoutRef, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ReportHeading } from "./types";

type VideoBlock = {
  type: "video";
  src: string;
  poster: string;
  title: string;
};

type MarkdownBlock = {
  type: "markdown";
  content: string;
};

type PlannedMarkdownBlock = MarkdownBlock & {
  headingsByLine: ReadonlyMap<number, ReportHeading>;
};

type MarkdownHeadingProps = ComponentPropsWithoutRef<"h2"> & {
  node?: {
    position?: {
      start?: {
        line?: number;
      };
    };
  };
};

function childText(children: ReactNode): string {
  return Children.toArray(children).map((child) => {
    if (typeof child === "string" || typeof child === "number") return String(child);
    if (isValidElement<{ children?: ReactNode }>(child)) return childText(child.props.children);
    return "";
  }).join("");
}

function splitVideoBlocks(markdown: string): Array<VideoBlock | MarkdownBlock> {
  const blocks: Array<VideoBlock | MarkdownBlock> = [];
  const pattern = /^:::video src="([^"]+)" poster="([^"]+)" title="([^"]+)" :::$/gm;
  let cursor = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(markdown))) {
    if (match.index > cursor) blocks.push({ type: "markdown", content: markdown.slice(cursor, match.index) });
    blocks.push({
      type: "video",
      src: match[1],
      poster: match[2],
      title: match[3].replaceAll("&quot;", "\""),
    });
    cursor = match.index + match[0].length;
  }
  if (cursor < markdown.length) blocks.push({ type: "markdown", content: markdown.slice(cursor) });
  return blocks;
}

function planMarkdownBlocks(markdown: string, headings: ReportHeading[]): Array<VideoBlock | PlannedMarkdownBlock> {
  let headingIndex = 0;
  // Preserve the author’s visual depth, but do not skip levels in the document outline.
  const ancestors: number[] = [];

  const blocks = splitVideoBlocks(markdown).map((block) => {
    if (block.type === "video") return block;

    const headingsByLine = new Map<number, ReportHeading>();
    block.content.split(/\r?\n/).forEach((line, lineIndex) => {
      if (!/^#{2,6}\s+/.test(line)) return;
      const heading = headings[headingIndex];
      if (!heading) throw new Error(`Missing canonical heading data for markdown line ${lineIndex + 1}.`);
      while (ancestors.length && ancestors[ancestors.length - 1] >= heading.depth) ancestors.pop();
      ancestors.push(heading.depth);
      headingsByLine.set(lineIndex + 1, { ...heading, depth: ancestors.length + 1 });
      headingIndex += 1;
    });

    return { ...block, headingsByLine };
  });

  if (headingIndex !== headings.length) {
    throw new Error(`Canonical heading data contains ${headings.length - headingIndex} unmatched entries.`);
  }

  return blocks;
}

function ReportVideo({ src, poster, title }: Omit<VideoBlock, "type">) {
  return (
    <figure className="report-video">
      <video controls playsInline preload="metadata" poster={poster} aria-label={title}>
        {/* All pinned videos use H.264 High Level 3.1 and AAC-LC. Allow native selection before fetching. */}
        <source src={src} type='video/mp4; codecs="avc1.64001F, mp4a.40.2"' />
        <a href={src}>Open the video: {title}</a>
      </video>
    </figure>
  );
}

function markdownComponents(headingsByLine: ReadonlyMap<number, ReportHeading>): Components {
  const heading = (depth: 2 | 3 | 4 | 5 | 6) => {
    return function MarkdownHeading({ children, node, ...props }: MarkdownHeadingProps) {
      const text = childText(children);
      const line = node?.position?.start?.line;
      const entry = line === undefined ? undefined : headingsByLine.get(line);
      if (!entry) throw new Error(`Missing canonical heading ID for "${text}".`);
      const { id } = entry;
      const Heading = `h${entry.depth}` as "h2" | "h3" | "h4" | "h5" | "h6";
      return (
        <Heading {...props} id={id} className={entry.depth === depth ? undefined : `heading-depth-${depth}`}>
          <a href={`#${id}`} className="heading-anchor" aria-label={`Link to ${text}`}>
            #
          </a>
          {children}
        </Heading>
      );
    };
  };

  return {
    h2: heading(2),
    h3: heading(3),
    h4: heading(4),
    h5: heading(5),
    h6: heading(6),
    a({ node: _node, href = "", children, ...props }) {
      const external = /^https?:/i.test(href);
      return (
        <a
          {...props}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
    img({ node: _node, alt = "", src, ...props }) {
      return (
        <img
          {...props}
          alt={alt}
          src={src}
          width={1176}
          height={1176}
          loading="lazy"
          decoding="async"
        />
      );
    },
    table({ node: _node, children, ...props }) {
      return (
        <div className="docs-table-wrap">
          <table {...props}>{children}</table>
        </div>
      );
    },
  };
}

export function MarkdownContent({ markdown, headings }: { markdown: string; headings: ReportHeading[] }) {
  const blocks = planMarkdownBlocks(markdown, headings);

  return (
    <>
      {blocks.map((block, index) => (
        block.type === "video"
          ? <ReportVideo key={`video-${block.src}`} src={block.src} poster={block.poster} title={block.title} />
          : (
            <ReactMarkdown components={markdownComponents(block.headingsByLine)} key={`markdown-${index}`} remarkPlugins={[remarkGfm]}>
              {block.content}
            </ReactMarkdown>
          )
      ))}
    </>
  );
}
