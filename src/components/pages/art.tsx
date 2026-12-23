import type { ReactNode } from "react";
import { hash } from "@/lib/hash";
import s from "./art.module.css";

/**
 * Line drawings for the posts and case studies, one idea each. The canvas is
 * 768 x 320; a thumbnail shows its middle 480 x 320, so the subject sits there
 * and only lines that lead in or out go further. `data-draw` strokes draw
 * themselves and `data-pop` shapes appear, both run by home/motion.tsx.
 */

type Tone = "ink" | "faint" | "blue";
const r1 = (n: number) => Math.round(n * 10) / 10;

export function L({ d, tone = "ink", wide }: { d: string; tone?: Tone; wide?: boolean }) {
  return <path d={d} pathLength={1} data-draw className={`${s.line} ${s[tone]} ${wide ? s.wide : ""}`} />;
}
export function Dot({ x, y, r = 6, tone = "ink" }: { x: number; y: number; r?: number; tone?: Tone }) {
  return <circle cx={x} cy={y} r={r} data-pop className={`${s.fill} ${s[tone]}`} />;
}
export const box = (x: number, y: number, w: number, h: number, r = 6) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1-${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1-${r}-${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r}-${r}z`;
export const circle = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1-${2 * r} 0`;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** An empty practice streak, and one line that leaves it. */
function Shipped() {
  return (
    <>
      {range(6).flatMap((row) =>
        range(11).map((col) => <rect key={`${row}-${col}`} x={176 + col * 28} y={80 + row * 28} width={20} height={20} rx={4} className={`${s.line} ${s.faint}`} />),
      )}
      <L tone="blue" wide d="M0 286H186C330 286 372 262 430 196S560 44 768 18" />
      <Dot tone="blue" x={186} y={286} r={7} />
      <Dot tone="blue" x={430} y={196} r={7} />
      <Dot tone="blue" x={543} y={92} r={11} />
    </>
  );
}

/** Many suggestions arrive, one gets through. */
function Agent() {
  return (
    <>
      {range(17).map((i) => {
        const y = i * 20;
        return i === 5 ? null : <L key={i} tone="faint" d={`M0 ${y}C170 ${y} 230 ${r1(160 + (y - 160) * 0.42)} 338 ${r1(160 + (y - 160) * 0.24)}`} />;
      })}
      <L tone="blue" wide d="M0 100C170 100 230 134.800 338 145.600C362 148 372 160 400 160H768" />
      <L wide d={circle(400, 160, 62)} />
      <L tone="faint" d={circle(400, 160, 84)} />
      <Dot tone="blue" x={400} y={160} r={13} />
      <Dot tone="blue" x={600} y={160} r={7} />
    </>
  );
}

/** The tangle inside is private; the request and the response at the wall are the contract. */
function Contract() {
  const nodes = [[392, 92], [470, 74], [548, 104], [410, 168], [490, 150], [560, 190], [430, 238], [516, 244]];
  const edges = [[0, 1], [1, 2], [0, 3], [1, 4], [3, 4], [4, 5], [2, 5], [3, 6], [6, 7], [5, 7], [4, 7]];
  return (
    <>
      {edges.map(([a, b]) => (
        <L key={`${a}${b}`} tone="faint" d={`M${nodes[a]} L${nodes[b]}`} />
      ))}
      {nodes.map(([x, y]) => (
        <rect key={`${x}`} x={x - 13} y={y - 9} width={26} height={18} rx={4} data-pop className={`${s.line} ${s.faint} ${s.paper}`} />
      ))}
      <L wide d={box(336, 36, 268, 248, 14)} />
      <L tone="blue" wide d="M0 124H330M314 112L330 124L314 136" />
      <L tone="blue" wide d="M336 200H168M184 188L168 200L184 212" />
      <Dot tone="blue" x={336} y={124} r={8} />
      <Dot tone="blue" x={336} y={200} r={8} />
    </>
  );
}

/** Rings with one gap: the right path reaches the centre, the other stops at a wall. */
function Rings() {
  const ring = (r: number, gap: number) => {
    const p = (deg: number) => `${r1(384 + r * Math.cos((deg * Math.PI) / 180))} ${r1(160 + r * Math.sin((deg * Math.PI) / 180))}`;
    return `M${p(180 + gap)}A${r} ${r} 0 1 1 ${p(180 - gap)}`;
  };
  return (
    <>
      <L d={ring(136, 9)} />
      <L tone="faint" d={ring(114, 10)} />
      <L wide d={ring(92, 13)} />
      <L tone="faint" d={ring(70, 16)} />
      <L d={ring(48, 24)} />
      <L tone="blue" wide d="M0 160H372" />
      <Dot tone="blue" x={384} y={160} r={15} />
      <L d="M768 104H505" />
      <L wide d="M494 94L514 114M514 94L494 114" />
    </>
  );
}

/** The solid copy is the one you hold. The cloud is an outline of it. */
function Local() {
  const chord = (y: number) => r1(Math.sqrt(98 ** 2 - (y - 160) ** 2));
  return (
    <>
      {range(13).map((i) => {
        const y = 70 + i * 15;
        const half = chord(y);
        return <L key={i} tone="blue" wide d={`M${290 - half} ${y}H${290 + half}`} />;
      })}
      <L wide d={circle(290, 160, 106)} />
      <circle cx={490} cy={160} r={106} className={`${s.line} ${s.ink} ${s.dash}`} />
      {range(6).map((i) => {
        const y = 85 + i * 30;
        const half = chord(y);
        return <L key={i} tone="faint" d={`M${490 - half} ${y}H${490 + half}`} />;
      })}
      <L tone="faint" d="M0 160H184M596 160H768" />
      <Dot x={184} y={160} />
      <Dot x={596} y={160} />
    </>
  );
}

/** A barbell on the rows of a table. */
function Barbell() {
  const plates = [[214, 88, 20], [240, 128, 24], [270, 176, 28]];
  return (
    <>
      {range(9).map((i) => (
        <L key={i} tone="faint" d={`M0 ${32 + i * 32}H768`} />
      ))}
      <L wide d="M120 160H648" />
      {plates.map(([x, h, w], i) => (
        <g key={x}>
          <path d={box(x, 160 - h / 2, w, h, 7)} data-pop className={i === 2 ? `${s.fill} ${s.blue}` : `${s.line} ${s.ink} ${s.wide} ${s.paper}`} />
          <path d={box(768 - x - w, 160 - h / 2, w, h, 7)} data-pop className={i === 2 ? `${s.fill} ${s.blue}` : `${s.line} ${s.ink} ${s.wide} ${s.paper}`} />
        </g>
      ))}
      <Dot x={120} y={160} r={7} />
      <Dot x={648} y={160} r={7} />
    </>
  );
}

/** A waveform played up to a point. Also stands in for any page without its own drawing. */
function Wave({ seed }: { seed: string }) {
  const start = [...seed].reduce((sum, c) => sum + c.charCodeAt(0), 0);
  return (
    <>
      {range(47).map((i) => {
        const h = r1(18 + hash(start + i) * 96 * (0.35 + Math.abs(Math.sin(i / 5))));
        return <L key={i} wide tone={i < 27 ? "blue" : "faint"} d={`M${16 + i * 16} ${160 - h}V${160 + h}`} />;
      })}
      <L wide d="M440 24V296" />
      <Dot x={440} y={24} r={8} />
    </>
  );
}

const ART: Record<string, () => ReactNode> = {
  "i-shipped-instead-of-grinding": Shipped,
  "the-agent-is-not-the-engineer": Agent,
  "test-the-api-not-the-function": Contract,
  "auth-is-the-part-you-cant-fake": Rings,
  "local-first-then-sync": Local,
  "why-i-built-an-exercise-api": Barbell,
};

/** The drawing for a slug. `thumb` thickens the lines so they hold up small. */
export function Art({ slug, thumb }: { slug: string; thumb?: boolean }) {
  const Drawing = ART[slug];
  return (
    <svg viewBox="0 0 768 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-art className={`${s.art} ${thumb ? s.thumb : ""}`}>
      {Drawing ? <Drawing /> : <Wave seed={slug} />}
    </svg>
  );
}

/**
 * How one sync of the exercise API stays correct: the watermark is taken before
 * page one, so a write that lands mid-sync waits for the next run.
 */
export function SyncDiagram() {
  return (
    <figure className={s.sync}>
      <svg viewBox="0 0 720 250" role="img" aria-label="Timeline of two syncs. The first takes its watermark before reading three pages. A record written while it reads page two arrives in the next sync, along with a tombstone for a deleted record." data-art className={s.art}>
        <L tone="faint" d="M0 176H720" />
        <rect x={150} y={56} width={228} height={120} rx={8} data-pop className={s.window} />
        <rect x={530} y={56} width={150} height={120} rx={8} data-pop className={s.window} />
        <text x={150} y={42}>Sync 1</text>
        <text x={530} y={42}>Sync 2</text>
        {[1, 2, 3].map((page) => (
          <g key={page}>
            <L d={box(96 + page * 70, 84, 56, 36)} />
            <text x={124 + page * 70} y={107} className={s.mid}>
              p{page}
            </text>
          </g>
        ))}
        <L d={box(548, 84, 114, 36)} />
        <text x={605} y={107} className={s.mid}>what changed</text>
        <L tone="blue" wide d="M150 56V204" />
        <L tone="blue" wide d="M530 56V204" />
        <text x={150} y={226} className={`${s.mid} ${s.em}`}>watermark</text>
        <text x={530} y={226} className={`${s.mid} ${s.em}`}>watermark</text>
        {[34, 92].map((x) => (
          <Dot key={x} x={x} y={176} />
        ))}
        <Dot tone="blue" x={268} y={176} r={8} />
        <text x={268} y={204} className={s.mid}>write mid-sync</text>
        <L tone="blue" d="M276 170C350 126 470 130 560 124" />
        <L wide d="M426 169L440 183M440 169L426 183" />
        <text x={433} y={204} className={s.mid}>deleted</text>
        <L d="M440 166C470 146 520 140 560 128" />
      </svg>
      <figcaption>The blue write lands while page two is being read. It is newer than the first watermark, so the next sync brings it, with a tombstone for the deleted record.</figcaption>
    </figure>
  );
}
