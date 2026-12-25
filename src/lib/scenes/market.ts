import { HEIGHT, LAMP, random, type Scene } from "./kit";

// prettier-ignore
const BULL = [
  "............................h...h",
  "..........bbbbb.............hh.hh",
  ".......lllbbbbbbbbbb.........bbb.",
  "....lllllbbbbbbbbbbbbbbb...bbbbbb",
  "...llbbbbbbbbbbbbbbbbbbbbbbbbbebb",
  "...lbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  "...bbbbbbbbbbbbbbbbbbbbbbbbbbbbdd",
  "...bbbbbbbbbbbbbbbbbbbbbbb..bbbdd",
  "...bbbbbbbbbbbbbbbbbbbbbbb...bbb.",
  "...bbbbbbbbbbbbbbbbbbbbbb........",
  "...dbbbbbbbbbbbbbbbbbbbbd........",
  "...dbbbbbddddddddbbbbbbd.........",
  "..dbbbbd.........dbbbbbd.........",
  "..dbbbd............bbbbd.........",
  "..bbbd.............bbbd..........",
  "..bbbd.............bbbd..........",
  "..bbb..............bbb...........",
  "..dddd.............dddd..........",
];
// prettier-ignore
const BEAR = [
  "...bb...bb.....................",
  "...bbbbbbbb.......bbbbbb.......",
  "..bbbbbbbbbb..bbbbbbbbbbbb.....",
  ".bbebbbbbbbbbbbbbbbbbbbbbbbb...",
  "dllbbbbbbbbbbbbbbbbbbbbbbbbbb..",
  "dlllbbbbbbbbbbbbbbbbbbbbbbbbbb.",
  ".lllbbbbbbbbbbbbbbbbbbbbbbbbbb.",
  "...bbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  ".....bbbbbbbbbbbbbbbbbbbbbbbbbb",
  "......bbbbbbbbbbbbbbbbbbbbbbbbb",
  "......bbbbbbbbbbbbbbbbbbbbbbbbd",
  "......bbbbbbddddddddddbbbbbbbbd",
  "......bbbbbd..........dbbbbbbd.",
  ".....bbbbbd............bbbbbbd.",
  ".....bbbbd..............bbbbd..",
  ".....bbbbd..............bbbbd..",
  "....bbbbbd.............bbbbbd..",
  "....ddddd..............ddddd...",
];

/** TraderLark: a skyline that is a candlestick chart, a bull on the left, a bear on the right, and a lark crossing with a line behind it. */
export const scene: Scene = {
  sky: { day: ["#e2f0ef", "#ffdcae"], night: ["#141f3a", "#43305f"] },
  paint: ({ width, night, left, right, layer, stamp, pick, rect, up, dome, ridge, sprite, clouds }) => {
    const bull = left - 7;
    const bear = right + 7;
    const lamps: number[][] = [];

    ridge(36, 20, pick("#b9cfc6", "#2a2a52"), 2.1);

    // A tower is green when it tops the one before it, and its mast is the candle's wick.
    let price = 30;
    for (let x = -2, seed = 11; x < width; x += 9, seed++) {
      const before = price;
      price = Math.max(20, Math.min(64, price + (random(seed) - 0.5) * 34 + (42 - price) * 0.22));
      const rose = price >= before;
      const face = rose ? pick("#a5d6c1", "#21504f") : pick("#f2b9ae", "#5c3048");
      const shade = rose ? pick("#86c2a9", "#1a4244") : pick("#e29f94", "#4b273d");
      const h = Math.round(price) + 12;
      up(x + 3, h + 6 + Math.floor(random(seed + 4) * 7), 1, 16, shade);
      up(x, h, 7, h, face);
      up(x + 6, h, 1, h, shade);
      up(x, h, 7, 1, pick("#ffffff66", "#ffffff22"));
      for (let y = h - 4; y > 18; y -= 5) {
        for (let q = 1; q < 6; q += 2) {
          if (!night) up(x + q, y, 1, 2, "#ffffff77");
          else if (random(seed * 7 + y * 3 + q) > 0.45) {
            up(x + q, y, 1, 2, LAMP);
            if (random(y + q) > 0.7) lamps.push([x + q, y, y + q]);
          }
        }
      }
    }

    const bronze = night ? { b: "#7d5a48", l: "#a98068", d: "#4e362f", h: "#d9cfc4", e: LAMP } : { b: "#a8703a", l: "#d79c5c", d: "#744820", h: "#4a2e16", e: "#1c1208" };
    const brown = night ? { b: "#5b4650", l: "#927682", d: "#382a34", e: LAMP } : { b: "#7a5644", l: "#c79d7c", d: "#4d3428", e: "#120c08" };
    const park = layer(() => {
      ridge(8, 12, pick("#6fb07a", "#1d3f45"), 1);
      for (let i = 0; i < width / 11; i++) {
        const x = i * 11 + random(i + 5) * 7;
        if (Math.min(Math.abs(x - bull), Math.abs(x - bear)) <= 27) continue;
        up(x, 17, 2, 6, pick("#7a5a40", "#2a2338"));
        dome(x + 1, 16, 9 + Math.floor(random(i) * 4), pick("#4f9560", "#17353a"), pick("#79bd80", "#24504c"));
      }
      for (const x of [bull, bear]) {
        up(x - 21, 19, 42, 3, pick("#efe7da", "#8d88a6"));
        up(x - 19, 16, 38, 16, pick("#d6cbbb", "#6a6584"));
        up(x + 16, 16, 3, 16, pick("#bdb09e", "#544f6c"));
        up(x - 9, 11, 18, 5, pick("#b08a4a", "#8a6d49"));
      }
      sprite(BULL, bull - 17, 37, bronze);
      sprite(BEAR, bear - 16, 37, brown);
    });

    const flight = (x: number) => HEIGHT - 96 - 10 * Math.sin(x * 0.035) - (x / width) * 14;
    const lark = (x: number, raised: boolean) => {
      const y = flight(x);
      const [body, wing, dark] = [pick("#8a6a48", "#b59a80"), pick("#5d452d", "#7d654e"), pick("#6e5236", "#94795f")];
      rect(x - 1, y - 1, 5, 3, body);
      rect(x + 3, y - 2, 3, 2, body);
      rect(x + 2, y - 4, 2, 2, dark);
      rect(x + 6, y - 1, 1, 1, "#f2b84b");
      rect(x - 3, y, 2, 1, dark);
      rect(x, y + 1, 4, 1, pick("#f1e3cd", "#ddcdbb"));
      if (raised) rect(x, y - 4, 2, 4, wing);
      else rect(x - 1, y + 1, 3, 3, wing);
    };

    return (t) => {
      clouds(t, [0.04, 0.86, 0.6], 1.2);
      for (const [x, y, seed] of lamps) if (Math.sin(t * 0.35 + seed * 5) > 0.93) up(x, y, 1, 2, "#3a2440");
      stamp(park);

      // The bull swings its tail and snorts, the bear blinks.
      for (let i = 0; i < 4; i++) up(bull - 15 - i - (i > 1 ? 1 : 0), 34 - i * 2 - Math.round(Math.sin(t * 2 + i * 0.8) * 1.2), 1, 2, bronze.d);
      const breath = (t * 0.35) % 1;
      if (Math.floor(t * 0.35) % 3 === 0) {
        up(bull + 18 + breath * 6, 31 + breath * 3, 2, 1, `rgba(255,255,255,${0.8 - breath * 0.8})`);
        up(bull + 20 + breath * 8, 29 + breath * 2, 1, 1, `rgba(255,255,255,${0.6 - breath * 0.6})`);
      }
      if (Math.sin(t * 1.1) > 0.97) up(bear - 13, 34, 1, 1, brown.b);

      const x = ((t * 8 + 20) % (width + 70)) - 20;
      for (let i = 4; i < 64; i++) if (i % 3 < 2) rect(x - i, flight(x - i), 1, 1, `rgba(59,130,246,${1 - i / 64})`);
      lark(x, Math.floor(t * 5) % 2 === 1);
    };
  },
};
