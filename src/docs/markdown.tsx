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
  headingIdsByLine: ReadonlyMap<number, string>;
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

  const blocks = splitVideoBlocks(markdown).map((block) => {
    if (block.type === "video") return block;

    const headingIdsByLine = new Map<number, string>();
    block.content.split(/\r?\n/).forEach((line, lineIndex) => {
      if (!/^#{2,6}\s+/.test(line)) return;
      const heading = headings[headingIndex];
      if (!heading) throw new Error(`Missing canonical heading data for markdown line ${lineIndex + 1}.`);
      headingIdsByLine.set(lineIndex + 1, heading.id);
      headingIndex += 1;
    });

    return { ...block, headingIdsByLine };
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
        <source src={src} type="video/mp4" />
        <a href={src}>Open the video: {title}</a>
      </video>
    </figure>
  );
}

function markdownComponents(headingIdsByLine: ReadonlyMap<number, string>): Components {
  const heading = (depth: 2 | 3 | 4 | 5 | 6) => {
    const Heading = (`h${depth}`) as "h2" | "h3" | "h4" | "h5" | "h6";
    return function MarkdownHeading({ children, node, ...props }: MarkdownHeadingProps) {
      const text = childText(children);
      const line = node?.position?.start?.line;
      const id = line === undefined ? undefined : headingIdsByLine.get(line);
      if (!id) throw new Error(`Missing canonical heading ID for "${text}".`);
      return (
        <Heading {...props} id={id}>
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
    a({ href = "", children, ...props }) {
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
    img({ alt = "", src, ...props }) {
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
    table({ children, ...props }) {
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
    <div className="docs-markdown">
      {blocks.map((block, index) => (
        block.type === "video"
          ? <ReportVideo key={`video-${block.src}`} src={block.src} poster={block.poster} title={block.title} />
          : (
            <ReactMarkdown components={markdownComponents(block.headingIdsByLine)} key={`markdown-${index}`} remarkPlugins={[remarkGfm]}>
              {block.content}
            </ReactMarkdown>
          )
      ))}
    </div>
  );
}
