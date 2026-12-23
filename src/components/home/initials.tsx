import art from "@/components/pages/art.module.css";
import s from "./home.module.css";

// "HB" in Lora Medium Italic, as outlines so the thread can pass behind them.
const H = "M54.5 26.9 54.3 29.8Q52.4 29.9 51.4 30.6Q50.4 31.3 49.9 32.7Q49.5 34.1 49.4 36.5L47.9 64.3Q47.9 66.0 47.7 67.5Q47.5 68.9 47.4 69.7Q48.6 69.6 49.9 69.6Q51.2 69.5 52.2 69.5L52.0 73.1H36.1L36.3 70.2Q38.4 70.1 39.4 69.3Q40.4 68.5 40.8 66.9Q41.1 65.3 41.2 62.9L41.9 51.3L19.9 51.5L19.3 64.3Q19.2 66.0 19.1 67.5Q19.0 68.9 18.8 69.7Q19.9 69.6 21.3 69.6Q22.7 69.5 23.6 69.5L23.4 73.1H7.5L7.7 70.2Q9.8 70.1 10.8 69.3Q11.8 68.5 12.1 66.9Q12.5 65.3 12.6 62.9L14.1 35.4Q14.2 34.0 14.3 32.6Q14.4 31.3 14.5 30.3Q13.4 30.3 12.1 30.4Q10.8 30.5 9.7 30.5L9.9 26.9H25.9L25.8 29.8Q23.8 29.9 22.8 30.6Q21.7 31.3 21.3 32.7Q20.9 34.1 20.7 36.6L20.1 47.9H42.0L42.7 35.4Q42.7 34.0 42.9 32.6Q43.0 31.3 43.2 30.3Q42.0 30.3 40.7 30.4Q39.4 30.5 38.3 30.5L38.5 26.9Z";
const B = "M74.4 26.8Q82.2 26.8 86.3 29.6Q90.5 32.4 90.0 38.3Q89.9 40.4 88.7 42.4Q87.4 44.4 85.1 45.9Q82.8 47.5 79.3 48.2V48.3Q86.2 48.7 89.5 52.0Q92.8 55.3 92.5 60.1Q92.3 64.2 90.1 67.1Q88.0 70.1 84.4 71.6Q80.8 73.1 76.3 73.1H56.1L56.3 70.2Q58.5 70.1 59.5 69.3Q60.4 68.5 60.8 66.8Q61.2 65.2 61.3 62.7L62.7 35.7Q62.8 34.0 62.9 32.5Q63.1 31.1 63.2 30.3Q62.0 30.3 60.7 30.4Q59.4 30.5 58.3 30.5L58.5 26.9Q62.5 26.9 66.4 26.8Q70.3 26.8 74.4 26.8ZM75.0 50.7Q73.1 50.7 71.7 50.8Q70.2 50.8 68.7 50.9L68.0 64.4Q67.9 66.2 67.8 67.5Q67.6 68.9 67.5 69.7Q68.6 69.8 69.9 69.8H74.3Q79.1 69.7 81.9 67.3Q84.7 64.8 84.9 60.3Q85.1 56.7 83.7 54.6Q82.4 52.5 80.0 51.6Q77.7 50.7 75.0 50.7ZM74.4 29.9Q72.7 29.9 71.6 30.4Q70.5 30.9 70.1 32.2Q69.6 33.5 69.5 36.0L68.9 47.6Q70.0 47.6 71.1 47.6Q72.3 47.6 73.2 47.5Q76.7 47.4 78.8 46.0Q80.8 44.6 81.8 42.4Q82.8 40.3 82.8 37.9Q83.0 34.6 81.7 32.9Q80.4 31.2 78.4 30.5Q76.4 29.9 74.4 29.9Z";
const THREAD = "M-6 63C10 63 17 38 31 38S45 63 57 63S69 38 79 38S92 60 106 60";

/** The initials beside the name, with the thread sewn through. It draws like the blog drawings, again on hover or tap (`data-replay`). */
export function Initials() {
  return (
    <span aria-hidden="true" className={s.photo} data-replay>
      <svg viewBox="0 0 100 100" data-art className={art.art}>
        <mask id="initials-weave" maskUnits="userSpaceOnUse" x="-10" y="0" width="120" height="100">
          <path fill="#fff" d="M-10 0H110V100H-10z" />
          <path d={H + B} />
          {/* Where it comes out in front: H's right stem and B's bowls. */}
          <path fill="#fff" d="M31 0H56V100H31zM78 0H110V100H78z" />
        </mask>
        <path d={H + B} fill="var(--fg)" />
        <path d={THREAD} pathLength={1} data-draw mask="url(#initials-weave)" fill="none" stroke="var(--blue)" strokeWidth={3.2} />
      </svg>
    </span>
  );
}
