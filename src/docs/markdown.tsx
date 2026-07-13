import { Children, isValidElement, type ComponentPropsWithoutRef, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { slugify } from "./text";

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

export function MarkdownContent({ markdown }: { markdown: string }) {
  const headingCounts = new Map<string, number>();
  const heading = (depth: 2 | 3 | 4 | 5 | 6) => {
    const Heading = (`h${depth}`) as "h2" | "h3" | "h4" | "h5" | "h6";
    return function MarkdownHeading({ children, ...props }: ComponentPropsWithoutRef<"h2">) {
      const text = childText(children);
      const base = slugify(text);
      const count = headingCounts.get(base) ?? 0;
      headingCounts.set(base, count + 1);
      const id = count === 0 ? base : `${base}-${count + 1}`;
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

  const components: Components = {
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

  return (
    <div className="docs-markdown">
      {splitVideoBlocks(markdown).map((block, index) => (
        block.type === "video"
          ? <ReportVideo key={`video-${block.src}`} src={block.src} poster={block.poster} title={block.title} />
          : (
            <ReactMarkdown components={components} key={`markdown-${index}`} remarkPlugins={[remarkGfm]}>
              {block.content}
            </ReactMarkdown>
          )
      ))}
    </div>
  );
}
