import fs from "node:fs/promises";
import path from "node:path";
import { isValidElement, type ReactNode } from "react";
import { ImageResponse } from "next/og";
import { home, resumeProjects, site, type HomeProject } from "@/data/site";
import { Art } from "@/components/pages/art";
import a from "@/components/pages/art.module.css";

/**
 * The 1200 x 630 link previews. They are pages of the site in miniature: white
 * paper between hatched gutters, Lora italic, and the blue dot from the favicon.
 * All are prerendered at build time, so reading files from the project is fine.
 */
export const SHARE_SIZE = { width: 1200, height: 630 };

export type ShareCardInput =
  | { kind: "home" }
  | { kind: "resume" }
  | { kind: "play" }
  | { kind: "blog"; slugs: string[] }
  | { kind: "post"; slug: string; title: string; meta: string }
  | { kind: "project"; slug: string; name: string; blurb: string; url?: string };

const C = { paper: "#ffffff", ink: "#0a0a0a", mute: "#666666", line: "#e2e2e2", faint: "#cecece", blue: "#3b82f6" };
const GUTTER = 64;
const INNER = SHARE_SIZE.width - 2 * GUTTER;
const SERIF = { fontFamily: "Lora", fontStyle: "italic", fontWeight: 500 } as const;

const svgUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

/* ── The site's drawings, without its stylesheet ──────────────────────── */

/** The attributes that art.module.css would have given an element. */
function painted(className: string, width: number) {
  const has = (name: string) => className.split(" ").includes(name);
  const tone = has(a.blue) ? C.blue : has(a.faint) ? C.faint : C.ink;
  if (has(a.fill)) return ` fill="${tone}"`;
  if (!has(a.line)) return "";
  return ` fill="${has(a.paper) ? C.paper : "none"}" stroke="${tone}" stroke-width="${has(a.wide) ? width * 1.7 : width}"${has(a.dash) ? ' stroke-dasharray="3 9"' : ""}`;
}

function markup(node: ReactNode, width: number): string {
  if (Array.isArray(node)) return node.map((child) => markup(child, width)).join("");
  if (!isValidElement<Record<string, unknown>>(node)) return "";
  const { type, props } = node;
  if (typeof type === "function") return markup((type as (p: unknown) => ReactNode)(props), width);
  const inside = markup(props.children as ReactNode, width);
  if (typeof type !== "string") return inside;
  const attributes = Object.entries(props)
    .filter(([name]) => /^(d|x|y|r|rx|cx|cy|width|height)$/.test(name))
    .map(([name, value]) => ` ${name}="${value}"`)
    .join("");
  return `<${type}${attributes}${painted(String(props.className ?? ""), width)}>${inside}</${type}>`;
}

/** A drawing from pages/art.tsx, `w` x `h` of its canvas around the middle. */
function drawing(slug: string, w: number, h: number, stroke: number) {
  const svg = Art({ slug }) as { props: { children: ReactNode } };
  return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${384 - w / 2} ${160 - h / 2} ${w} ${h}">${markup(svg.props.children, stroke)}</svg>`);
}

/* ── Shared pieces ────────────────────────────────────────────────────── */

const HATCH = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${GUTTER}" height="630"><path d="${Array.from({ length: 78 }, (_, i) => `M0 ${i * 9}L${GUTTER} ${i * 9 - GUTTER}`).join("")}" stroke="#e6e6e6"/></svg>`,
);
const DOTS = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${INNER}" height="554"><path d="${Array.from({ length: 28 }, (_, i) => `M12 ${10 + i * 20}H${INNER}`).join("")}" stroke="#d4d4d4" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="0 20"/></svg>`,
);

/** The page: gutters, whatever `children` draws in the column, and a line of small print. */
function sheet(children: ReactNode, left: string, right: string = new URL(site.url).host.replace("www.", "")) {
  const gutter = { position: "absolute", top: 0, width: GUTTER, height: 630 } as const;
  return (
    <div style={{ display: "flex", width: "100%", height: "100%", background: C.paper, color: C.ink, fontFamily: "Geist" }}>
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src={HATCH} width={GUTTER} height={630} style={{ ...gutter, left: 0, borderRight: `1px solid ${C.line}` }} />
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src={HATCH} width={GUTTER} height={630} style={{ ...gutter, right: 0, borderLeft: `1px solid ${C.line}` }} />
      <div style={{ position: "absolute", left: GUTTER, top: 0, width: INNER, height: 630, display: "flex", overflow: "hidden" }}>{children}</div>
      <div
        style={{
          position: "absolute",
          left: GUTTER,
          bottom: 0,
          width: INNER,
          height: 76,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 44px",
          background: C.paper,
          borderTop: `1px solid ${C.line}`,
          color: C.mute,
          fontSize: 25,
        }}
      >
        <span>{left}</span>
        <span style={{ fontFamily: "Geist Mono", fontSize: 21 }}>{right}</span>
      </div>
    </div>
  );
}

const picture = (src: string, width: number, height: number, style: object = {}) => (
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  <img src={src} width={width} height={height} style={style} />
);

/* ── The five cards ───────────────────────────────────────────────────── */

function homeCard() {
  // The thread runs behind the name and ends as its full stop.
  const thread = svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${INNER} 554"><g fill="none" stroke="${C.blue}" stroke-width="7" stroke-linecap="round"><path d="M-10 96C190 20 320 330 560 250S820 -30 960 90S920 470 764 446"/></g><circle cx="764" cy="446" r="24" fill="${C.blue}"/></svg>`,
  );
  return sheet(
    <div style={{ display: "flex", width: INNER, height: 554 }}>
      {picture(DOTS, INNER, 554, { position: "absolute", left: 0, top: 0 })}
      {picture(thread, INNER, 554, { position: "absolute", left: 0, top: 0 })}
      <div style={{ ...SERIF, position: "absolute", left: 40, top: 28, display: "flex", flexDirection: "column", fontSize: 224, lineHeight: 1.02, letterSpacing: "-0.05em" }}>
        <span>{site.name.split(" ")[0]}</span>
        <span>{site.name.split(" ")[1]}</span>
      </div>
    </div>,
    `${site.role}, ${site.location.split(",")[0]}`,
  );
}

function resumeCard() {
  const rows = [
    ["Experience", home.experience.title, home.experience.period],
    ["Projects", resumeProjects.slice(0, 3).map((p) => p.name).join(", "), resumeProjects[0].year],
    ["Education", home.education.degree, home.education.period],
  ];
  return sheet(
    <div style={{ display: "flex", flexDirection: "column", width: INNER, height: 554 }}>
      <div style={{ ...SERIF, display: "flex", alignItems: "flex-end", padding: "0 40px", height: 296, fontSize: 224, lineHeight: 1.12, letterSpacing: "-0.05em" }}>
        <span>Résumé</span>
        <span style={{ width: 46, height: 46, marginLeft: 22, marginBottom: 56, borderRadius: 23, background: C.blue }} />
      </div>
      {rows.map(([label, text, when]) => (
        <div key={label} style={{ display: "flex", alignItems: "center", height: 86, padding: "0 44px", borderTop: `1px solid ${C.line}`, fontSize: 29 }}>
          <span style={{ ...SERIF, width: 210, color: "#2563eb", fontSize: 32 }}>{label}</span>
          <span style={{ flex: 1 }}>{text}</span>
          <span style={{ fontFamily: "Geist Mono", fontSize: 21, color: C.mute }}>{when}</span>
        </div>
      ))}
    </div>,
    site.name,
  );
}

/** "good" with the thread through its four eyes: in behind each letter, out in front. */
function playCard() {
  const eyes = [214, 428, 636, 833];
  const thread = `<path d="M-20 330C60 420 130 210 ${eyes[0]} 236S330 330 ${eyes[1]} 236S540 140 ${eyes[2]} 236S740 330 ${eyes[3]} 236S960 150 1010 330" fill="none" stroke="${C.blue}" stroke-width="13" stroke-linecap="round"/><circle cx="1010" cy="330" r="25" fill="${C.blue}"/>`;
  const layer = (clip: string) => svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="${INNER}" height="554"><defs><clipPath id="c">${clip}</clipPath></defs><g clip-path="url(#c)">${thread}</g></svg>`);
  const full = { position: "absolute", left: 0, top: 0 } as const;
  return sheet(
    <div style={{ display: "flex", width: INNER, height: 554 }}>
      {picture(DOTS, INNER, 554, full)}
      {picture(layer(`<rect width="${INNER}" height="554"/>`), INNER, 554, full)}
      <div style={{ ...SERIF, position: "absolute", left: 120, top: -50, display: "flex", fontSize: 400, lineHeight: 1.28 }}>good</div>
      {picture(layer(eyes.map((x) => `<rect x="${x}" width="96" height="554"/>`).join("")), INNER, 554, full)}
      <div style={{ ...SERIF, position: "absolute", left: 44, bottom: 22, display: "flex", fontSize: 58, letterSpacing: "-0.03em" }}>Thread the needle</div>
    </div>,
    `A small game by ${site.name}`,
  );
}

function blogCard(slugs: string[]) {
  return sheet(
    <div style={{ display: "flex", width: INNER, height: 554 }}>
      {picture(DOTS, INNER, 554, { position: "absolute", left: 0, top: 0 })}
      <div style={{ ...SERIF, position: "absolute", left: 40, top: 50, display: "flex", fontSize: 326, lineHeight: 1.1, letterSpacing: "-0.06em" }}>Blog</div>
      <div style={{ position: "absolute", right: 36, top: -62, width: 372, display: "flex", flexDirection: "column", gap: 20 }}>
        {slugs.slice(0, 3).map((slug) => (
          <div key={slug} style={{ display: "flex", width: 372, height: 232, overflow: "hidden", border: `2px solid ${C.line}`, borderRadius: 22, background: C.paper }}>
            {picture(drawing(slug, 480, 299, 3.4), 372, 232)}
          </div>
        ))}
      </div>
    </div>,
    `Notes by ${site.name}`,
  );
}

function postCard({ slug, title, meta }: { slug: string; title: string; meta: string }) {
  const size = title.length <= 24 ? 92 : title.length <= 34 ? 76 : 56;
  return sheet(
    <div style={{ display: "flex", flexDirection: "column", width: INNER, height: 554 }}>
      <div style={{ display: "flex", width: INNER, height: 399, overflow: "hidden", borderBottom: `1px solid ${C.line}` }}>
        {picture(DOTS, INNER, 554, { position: "absolute", left: 0, top: 0 })}
        {picture(drawing(slug, 768, 286, 2.4), INNER, 399)}
      </div>
      <div style={{ ...SERIF, display: "flex", flex: 1, alignItems: "center", padding: "0 42px 8px", fontSize: size, lineHeight: 1.08, letterSpacing: "-0.04em" }}>{title}</div>
    </div>,
    site.name,
    meta,
  );
}

async function projectCard({ slug, name, blurb, url }: { slug: string; name: string; blurb: string; url?: string }) {
  const card = (home.live as HomeProject[]).find((p) => p.name === name);
  const shot = card?.image && `data:image/jpeg;base64,${(await fs.readFile(path.join(process.cwd(), "public", "home", path.basename(card.image.src)))).toString("base64")}`;
  const color = card?.color ?? C.blue;
  const [w, h] = [860, 538];
  return sheet(
    <div style={{ display: "flex", width: INNER, height: 554 }}>
      {picture(DOTS, INNER, 554, { position: "absolute", left: 0, top: 0 })}
      <div style={{ position: "absolute", left: 0, top: 154, width: INNER, height: 400, display: "flex", background: `linear-gradient(to top, ${color}80, ${color}00)` }} />
      <div style={{ ...SERIF, position: "absolute", left: 42, top: 26, display: "flex", fontSize: 122, lineHeight: 1.1, letterSpacing: "-0.05em" }}>{name}</div>
      <div style={{ position: "absolute", left: 48, top: 172, width: 960, display: "flex", fontSize: 28, lineHeight: 1.35, color: "#404040" }}>{blurb}</div>
      <div style={{ position: "absolute", left: (INNER - w) / 2, top: 272, width: w, display: "flex", flexDirection: "column", overflow: "hidden", border: "1px solid #c4c4c4", borderRadius: 18, background: C.paper, boxShadow: `0 24px 60px ${color}66` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9, height: 42, padding: "0 20px", background: "#f5f5f5", borderBottom: `1px solid ${C.line}` }}>
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ width: 12, height: 12, borderRadius: 6, background: "#cfcfcf" }} />
          ))}
          <span style={{ marginLeft: 12, fontFamily: "Geist Mono", fontSize: 16, color: C.mute }}>{url?.replace("https://", "") ?? ""}</span>
        </div>
        {shot ? picture(shot, w, h, { objectFit: "cover", objectPosition: "left top" }) : picture(drawing(slug, 480, 300, 2.4), w, h)}
      </div>
    </div>,
    `Case study by ${site.name}`,
  );
}

function draw(input: ShareCardInput) {
  switch (input.kind) {
    case "home":
      return homeCard();
    case "resume":
      return resumeCard();
    case "play":
      return playCard();
    case "blog":
      return blogCard(input.slugs);
    case "post":
      return postCard(input);
    case "project":
      return projectCard(input);
  }
}

/** Renders a card to a PNG response. */
export async function shareCard(input: ShareCardInput) {
  // The renderer reads TTF, OTF and WOFF, not WOFF2.
  const [lora, sans, mono] = await Promise.all(
    ["lora-latin-500-italic", "geist-sans-latin-400-normal", "geist-mono-latin-400-normal"].map((name) => fs.readFile(path.join(process.cwd(), "src", "assets", "fonts", `${name}.woff`))),
  );
  return new ImageResponse(await draw(input), {
    ...SHARE_SIZE,
    fonts: [
      { name: "Lora", data: lora, weight: 500, style: "italic" },
      { name: "Geist", data: sans, weight: 400, style: "normal" },
      { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
    ],
  });
}
