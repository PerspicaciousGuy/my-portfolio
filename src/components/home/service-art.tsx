import type { ReactNode } from "react";
import { box, circle, Dot, L } from "@/components/pages/art";
import art from "@/components/pages/art.module.css";
import s from "./home.module.css";

/** One small drawing per service, in the blog drawings' style: 320 x 120, drawn again on hover (`data-replay` on the card). */
const DRAWINGS = {
  /** A dashboard whose chart leaves the window. */
  web: (
    <>
      <L d={box(84, 18, 152, 92, 8)} />
      <L tone="faint" d="M84 36H236M118 36V110M94 52H108M94 64H108M94 76H108" />
      <L tone="blue" wide d="M130 94C150 94 152 70 170 72S192 84 206 62S250 34 320 30" />
      <Dot tone="blue" x={206} y={62} r={5} />
    </>
  ),
  /** A request goes through the API to the database. */
  api: (
    <>
      <L d={box(122, 34, 60, 52, 8)} />
      <L d="M144 48C136 48 142 60 134 60C142 60 136 72 144 72M160 48C168 48 162 60 170 60C162 60 168 72 160 72" />
      <L d="M224 42a24 8 0 1 1 48 0a24 8 0 1 1-48 0V80a24 8 0 0 0 48 0V42" />
      <L tone="faint" d="M224 61a24 8 0 0 0 48 0" />
      <L tone="blue" wide d="M0 60H122M182 60H224" />
      <Dot tone="blue" x={62} y={60} r={5} />
    </>
  ),
  /** Two phones, one app. */
  mobile: (
    <>
      <L tone="faint" d={box(180, 22, 52, 92, 11)} />
      <L tone="faint" d="M194 44H218M194 56H210" />
      <L d={box(116, 10, 58, 104, 12)} />
      <L d="M137 20H153" />
      <L tone="blue" wide d={circle(145, 58, 17)} />
      <L tone="blue" wide d="M137 58L143 64L154 52" />
      <L tone="faint" d="M130 90H160M130 100H148" />
    </>
  ),
  /** A message goes out every time the clock comes round. */
  bots: (
    <>
      <L d={circle(112, 60, 34)} />
      <L d="M112 40V60L126 68" />
      <L tone="blue" wide d="M146 60C164 60 164 44 184 44" />
      <L d="M192 26H244a8 8 0 0 1 8 8V56a8 8 0 0 1-8 8H206L194 76V64H192a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8z" />
      <Dot tone="blue" x={204} y={45} r={4} />
      <Dot tone="blue" x={218} y={45} r={4} />
      <Dot tone="blue" x={232} y={45} r={4} />
      <L tone="faint" d="M216 92H262M216 102H244" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type ServiceDrawing = keyof typeof DRAWINGS;

export function ServiceArt({ name }: { name: ServiceDrawing }) {
  return (
    <svg viewBox="0 0 320 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-art className={`${art.art} ${s.serviceArt}`}>
      {DRAWINGS[name]}
    </svg>
  );
}
