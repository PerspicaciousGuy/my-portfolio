/**
 * The pixel sea behind the homepage: a lighthouse in the middle of the left side,
 * an island in the middle of the right one, and a boat passing between them behind
 * the page. Everything is measured up from the bottom edge, in art pixels.
 */
const HEIGHT = 150;
/** How far the page bleeds into the scene on each side, thinning out pixel by pixel. */
const BLEED = 22;

type Pair = readonly [day: string, night: string];

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const SKY = { day: ["#dff3fb", "#ffe3c2"], night: ["#12203f", "#1f3f66"] };
const WATER: Pair[] = [
  ["#6bbbe3", "#1d4470"],
  ["#4faedd", "#193c66"],
  ["#3a9bd0", "#15345a"],
  ["#2b88c0", "#112c4e"],
];
const IRON = "#39404f";
const LAMP = "#ffd98a";

/** The same number for the same seed, so the scene looks alike on every visit. */
const random = (seed: number) => {
  const v = Math.sin(seed * 127.1) * 43758.5453;
  return v - Math.floor(v);
};
const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Prepares the scene on `canvas`, `side` being the width of each visible side. Returns what draws it at a time in seconds. */
export function lighthouse(canvas: HTMLCanvasElement, width: number, side: number, night: boolean) {
  const screen = canvas.getContext("2d")!;
  canvas.width = width;
  canvas.height = HEIGHT;
  const layer = () => {
    const element = document.createElement("canvas");
    element.width = width;
    element.height = HEIGHT;
    return element.getContext("2d")!;
  };

  let to = screen;
  const pick = (day: string, dark: string) => (night ? dark : day);
  const rect = (x: number, y: number, w: number, h: number, color: string) => {
    to.fillStyle = color;
    to.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const left = Math.round(side / 2);
  const right = width - left;
  const horizon = HEIGHT - 40;

  // ── Sky and water, which never change. The sky fades in from the page in dithered steps.
  const back = layer();
  to = back;
  const [high, low] = SKY[night ? "night" : "day"].map(channels);
  const sky = back.createImageData(width, HEIGHT);
  for (let y = 0; y < HEIGHT; y++) {
    const depth = (y / (HEIGHT * 0.8)) * 1.5;
    for (let x = 0; x < width; x++) {
      const dither = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
      const alpha = Math.min(1, Math.floor(Math.min(1, depth) * 9 + dither) / 9);
      const mix = Math.min(1, Math.max(0, Math.floor((depth - 0.6) * 6 + dither) / 6));
      const at = (y * width + x) * 4;
      for (let k = 0; k < 3; k++) sky.data[at + k] = high[k] + (low[k] - high[k]) * mix;
      sky.data[at + 3] = alpha * 255;
    }
  }
  back.putImageData(sky, 0, 0);
  const moon = right + Math.round(side * 0.22);
  if (night) {
    for (let i = -6; i <= 6; i++) {
      const w = Math.round(Math.sqrt(36 - i * i));
      rect(moon - w, 46 + i, w * 2 + 1, 1, "#f4ecd0");
    }
    rect(moon - 2, 44, 2, 2, "#dcd2b0");
    rect(moon + 2, 47, 2, 1, "#dcd2b0");
    rect(moon - 1, 49, 1, 1, "#dcd2b0");
  } else {
    for (let i = -9; i <= 0; i++) {
      const w = Math.round(Math.sqrt(81 - i * i));
      rect(right + 16 - w, horizon + i, w * 2 + 1, 1, "#ffb35c");
    }
  }
  WATER.forEach((color, i) => rect(0, horizon + i * 10, width, 10, pick(...color)));

  // ── Rock, lighthouse and island, on their own layer because the boat and the waves pass behind.
  const land = layer();
  to = land;
  const tower = left - 12;
  for (let i = 0; i < 20; i++) {
    const w = 20 + i * 1.9 + random(i) * 4;
    rect(tower - w * 0.6, HEIGHT - 26 + i, w * 1.2, 1, i < 3 ? pick("#7fae6a", "#2c4d48") : pick("#8b8378", "#3a3a50"));
  }
  for (let i = 0; i < 46; i++) {
    const y = 3 + Math.floor(random(i + 7) * 16);
    const w = (20 + y * 1.9) * 0.55;
    rect(tower - w + random(i + 70) * w * 1.8, HEIGHT - 26 + y, 2 + random(i) * 5, 1 + (i % 2), i % 3 ? pick("#756d63", "#2d2d44") : pick("#a39b8f", "#4b4b64"));
  }
  for (let i = 0; i < 50; i++) {
    const w = 5 + Math.floor(i / 10);
    const red = Math.floor(i / 10) % 2;
    rect(tower - w, HEIGHT - 76 + i, w * 2 + 1, 1, red ? pick("#e5484d", "#8f3440") : pick("#ffffff", "#b9bfd2"));
    rect(tower + w - 1, HEIGHT - 76 + i, 2, 1, red ? pick("#bd343b", "#70283a") : pick("#d8dde6", "#8f96b0"));
  }
  rect(tower - 7, HEIGHT - 78, 15, 2, IRON);
  rect(tower - 4, HEIGHT - 85, 9, 7, pick("#cfe8f5", "#ffe9a8"));
  [-4, 0, 4].forEach((x) => rect(tower + x, HEIGHT - 85, 1, 7, IRON));
  for (let i = 0; i < 7; i++) {
    const w = Math.round(11 * Math.sqrt(1 - ((6.5 - i) / 7) ** 2));
    rect(tower - w / 2, HEIGHT - 92 + i, w, 1, pick("#e5484d", "#8f3440"));
  }
  rect(tower, HEIGHT - 94, 1, 2, pick("#e5484d", "#8f3440"));
  rect(tower - 1, HEIGHT - 33, 3, 6, IRON);
  rect(tower - 1, HEIGHT - 52, 2, 3, pick(IRON, LAMP));
  // The keeper's house
  rect(tower + 13, HEIGHT - 32, 15, 8, pick("#f5efe4", "#77809c"));
  for (let i = 0; i < 5; i++) rect(tower + 11 + i, HEIGHT - 32 - i, 19 - i * 2, 1, pick("#4b7fb0", "#34486e"));
  rect(tower + 16, HEIGHT - 29, 3, 3, pick("#5b7a94", LAMP));
  rect(tower + 23, HEIGHT - 29, 3, 5, "#4d4438");

  const island = right + 8;
  for (let i = 0; i < 10; i++) {
    const w = 26 + i * 6;
    rect(island - w / 2, HEIGHT - 20 + i, w, 1, i < 2 ? pick("#f7dfae", "#6d6a76") : pick("#edcf96", "#5a5868"));
  }
  const trunk = (x: number, y: number, height: number, lean: number) => {
    for (let i = 0; i < height; i++) rect(x + Math.round((i / height) ** 2 * lean), y - i, 2, 1, i % 3 ? pick("#9a6b43", "#3d3140") : pick("#7c5333", "#30263a"));
  };
  trunk(island - 6, HEIGHT - 19, 36, -8);
  trunk(island + 7, HEIGHT - 18, 27, 9);
  rect(island + 18, HEIGHT - 25, 12, 8, pick("#c98f56", "#55404c"));
  for (let i = 0; i < 6; i++) rect(island + 15 + i, HEIGHT - 25 - i, 18 - i * 2, 1, pick("#e2bd74", "#6f5a60"));
  rect(island + 22, HEIGHT - 23, 4, 6, pick("#6a4526", LAMP));

  // ── The page's edges: what is painted here is cut out of every frame.
  const edges = layer();
  to = edges;
  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < BLEED; x++) {
      if (1 - x / BLEED <= (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16) continue;
      rect(Math.floor(side) - x, y, 1, 1, "#000000");
      rect(Math.ceil(width - side) - 1 + x, y, 1, 1, "#000000");
    }
  }

  // ── What moves
  const stars = Array.from({ length: 70 }, (_, i) => [Math.floor(random(i + 1) * width), Math.floor(20 + random(i + 90) * 75), i % 5]);

  const cloud = (x: number, y: number) => {
    rect(x, y, 16, 3, "#ffffff");
    rect(x + 3, y - 2, 9, 2, "#ffffff");
    rect(x + 5, y - 4, 4, 2, "#ffffff");
  };
  const gull = (x: number, y: number, up: boolean) => {
    const color = "#5a6b80";
    rect(x, y, 1, 1, color);
    if (up) {
      rect(x - 2, y - 1, 2, 1, color);
      rect(x + 1, y - 1, 2, 1, color);
    } else {
      rect(x - 1, y, 3, 1, color);
      rect(x - 2, y + 1, 1, 1, color);
      rect(x + 2, y + 1, 1, 1, color);
    }
  };
  const boat = (x: number, y: number) => {
    rect(x - 9, y, 19, 2, pick("#8a4b2f", "#4d3440"));
    rect(x - 7, y + 2, 15, 2, pick("#6f3a24", "#3a2732"));
    rect(x, y - 22, 1, 22, "#5c4433");
    for (let i = 0; i < 19; i++) {
      const jib = Math.round(i * 0.38);
      rect(x + 2, y - 21 + i, Math.round(i * 0.55), 1, pick("#ffffff", "#c3cbe0"));
      rect(x - 1 - jib, y - 19 + i * 0.95, jib, 1, pick("#ff8a5c", "#a8604f"));
    }
  };
  const crown = (x: number, y: number, t: number) => {
    for (let frond = 0; frond < 4; frond++) {
      const way = frond % 2 ? 1 : -1;
      for (let i = 0; i < 12; i++) {
        const curve = (i / 12) ** 2;
        const drop = frond > 1 ? curve * 11 - 2 : curve * 6 - 4 * Math.sin((i / 12) * 3);
        rect(x + way * i, y + drop + Math.sin(t * 1.6 + i * 0.25 + frond) * i * 0.09, 1, 2, i % 3 ? pick("#3f9b57", "#1c4a42") : pick("#2f7f46", "#153a35"));
      }
    }
    rect(x - 1, y, 3, 2, pick("#8a5a2c", "#30263a"));
  };

  return (t: number) => {
    to = screen;
    screen.clearRect(0, 0, width, HEIGHT);
    screen.drawImage(back.canvas, 0, 0);
    if (night) {
      for (const [x, y, dim] of stars) if (y < HEIGHT - 78 && Math.sin(t * 1.5 + x) > -0.5) rect(x, y, 1, 1, dim ? "#ffffffaa" : "#ffffff");
    } else {
      [0.05, 0.54, 0.82].forEach((start, i) => cloud(((start * width + t * (2 + i * 0.5)) % (width + 40)) - 20, 52 + i * 5));
    }

    boat(Math.round(((t * 4 + 30 + left * 0.2) % (width + 60)) - 30), horizon + 6 + Math.round(Math.sin(t * 1.5)));
    for (let i = 0; i < width / 6; i++) {
      const depth = 3 + Math.floor(random(i) * 36);
      if (Math.sin(t * 1.8 + i * 2) > -0.2) rect((random(i + 60) * width + t * (2 + depth * 0.12)) % width, horizon + depth, 3 + depth / 8, 1, pick("#ffffff88", "#9fc3ea55"));
    }
    if (night) {
      for (let i = 0; i < 16; i++) if (Math.sin(t * 3 + i * 1.9) > -0.1) rect(moon - 4 + Math.sin(i * 2.1 + t) * 4, horizon + 1 + i * 2, 3 + i * 0.25, 1, "#f4ecd088");
    }

    screen.drawImage(land.canvas, 0, 0);
    crown(island - 13, HEIGHT - 55, t);
    crown(island + 17, HEIGHT - 45, t + 1);
    for (let i = 0; i < 24; i++) rect(island - 42 + i * 4, HEIGHT - 6 + Math.sin(t * 1.5 + i * 0.5) * 1.2, 3, 1, pick("#ffffffcc", "#b9d3ef66"));

    if (night) {
      // The beam shortens as it swings towards the viewer, then reaches out the other way.
      const swing = Math.cos(t * 0.3);
      screen.globalAlpha = 0.16 + 0.12 * Math.abs(swing);
      for (let i = 4; i < 170 * Math.abs(swing); i += 2) rect(tower + Math.sign(swing) * i, HEIGHT - 82 - i * 0.07, 2, 3 + i * 0.14, "#ffeeb0");
      screen.globalAlpha = 1;
    } else {
      for (let i = 0; i < 4; i++) {
        const turn = i * 1.6;
        gull(Math.round(left + 20 + Math.cos(t * 0.4 + turn) * (26 + i * 4)), Math.round(HEIGHT - 92 + Math.sin(t * 0.8 + turn) * 9), Math.floor((t + i * 0.3) * 5) % 2 === 1);
      }
    }

    screen.globalCompositeOperation = "destination-out";
    screen.drawImage(edges.canvas, 0, 0);
    screen.globalCompositeOperation = "source-over";
  };
}
