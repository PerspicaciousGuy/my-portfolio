import { Children, isValidElement, type ReactNode } from "react";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import { SyncDiagram } from "./art";
import { Console } from "./console";
import s from "./pages.module.css";

/**
 * A paragraph. Bold text that opens one is a run-in heading and stays bold; a
 * bold sentence further in is the point being made, and gets the marker.
 */
function P({ children }: { children?: ReactNode }) {
  return (
    <p>
      {Children.map(children, (child, i) => {
        if (i === 0 || !isValidElement<{ children?: ReactNode }>(child) || child.type !== "strong") return child;
        const text = child.props.children;
        return typeof text === "string" && text.length > 24 ? (
          <strong className={s.key} data-key>
            {text}
          </strong>
        ) : (
          child
        );
      })}
    </p>
  );
}

type FigureProps = {
  src: string;
  alt: string;
  /** Shown under the image. Say what the reader is looking at, not "screenshot". */
  caption?: string;
  /** Where this thing actually lives, if it is online. */
  href?: string;
};

function Figure({ src, alt, caption, href }: FigureProps) {
  return (
    <figure className={s.figure}>
      <Image src={src} alt={alt} width={1200} height={750} sizes="(max-width: 768px) 100vw, 768px" />
      {caption && (
        <figcaption>
          {caption} {href && <a href={href}>See it live</a>}
        </figcaption>
      )}
    </figure>
  );
}

const components = { p: P, Figure, Playground: Console, Sync: SyncDiagram };

/** An MDX body. `lead` sets its first paragraph large. */
export function Prose({ source, lead }: { source: string; lead?: boolean }) {
  if (!source) return null;
  return (
    <div className={lead ? `${s.prose} ${s.lead}` : s.prose}>
      <MDXRemote source={source} components={components} />
    </div>
  );
}
