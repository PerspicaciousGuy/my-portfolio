import s from "./home.module.css";

const PARTS = [
  ["Intro", "#top"],
  ["Experience", "#experience"],
  ["Projects", "#work"],
  ["Services", "#services"],
  ["Skills", "#skills"],
  ["Education", "#education"],
  ["Contact", "#closing"],
];
const GAP = 52;
const knot = (i: number) => 20 + i * GAP;
// One bend per part, to alternating sides. All bends are the same length, so a share of the path is a share of the parts.
const THREAD = PARTS.slice(1).reduce((path, _, i) => {
  const x = i % 2 ? 28 : 4;
  return `${path}C${x} ${knot(i) + 16} ${x} ${knot(i) + 36} 16 ${knot(i + 1)}`;
}, `M16 ${knot(0)}`);

/** A map of the homepage in the empty space left of the column. The thread fills as the page is read (`[data-trail]` in motion.tsx). */
export function Trail() {
  return (
    <nav aria-label="On this page" className={s.trail} data-trail>
      <div>
        <svg width="32" height={knot(PARTS.length - 1) + 20} aria-hidden="true">
          <path d={THREAD} />
          <path d={THREAD} pathLength={1} data-fill />
          {PARTS.map(([name], i) => (
            <circle key={name} cx="16" cy={knot(i)} r="4.5" />
          ))}
        </svg>
        <ol>
          {PARTS.map(([name, href]) => (
            <li key={name}>
              <a href={href}>{name}</a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
