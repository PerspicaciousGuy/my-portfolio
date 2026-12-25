/** What the pixel scenes share: the canvas, the sky, the page's edges and a few things to draw. All sizes are in art pixels. */
export const HEIGHT = 150;
/** How far the page bleeds into the scene on each side, thinning out pixel by pixel. */
const BLEED = 22;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

export const LAMP = "#ffd98a";
export const BLUE = "#2563eb";

export type Scene = {
  /** The sky's two colours, upper then lower, by day and by night. */
  sky: { day: [string, string]; night: [string, string] };
  /** Leaves out the moon, for a scene with something else up there. */
  moonless?: boolean;
  /** Paints what never changes and returns what draws the rest, given a time in seconds. */
  paint: (kit: Kit) => (t: number) => void;
};
export type Kit = ReturnType<typeof makeKit>;

/** The same number for the same seed, so a scene looks alike on every visit. */
export const random = (seed: number) => {
  const v = Math.sin(seed * 127.1) * 43758.5453;
  return v - Math.floor(v);
};
const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const dither = (x: number, y: number) => (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;

function makeKit(screen: CanvasRenderingContext2D, width: number, side: number, night: boolean) {
  let to = screen;

  /** Runs `paint` on a new layer and returns that layer. */
  const layer = (paint: (context: CanvasRenderingContext2D) => void) => {
    const element = document.createElement("canvas");
    element.width = width;
    element.height = HEIGHT;
    const before = to;
    to = element.getContext("2d")!;
    paint(to);
    to = before;
    return element;
  };
  const stamp = (picture: HTMLCanvasElement) => to.drawImage(picture, 0, 0);
  const pick = (day: string, dark: string) => (night ? dark : day);

  const rect = (x: number, y: number, w: number, h: number, color: string) => {
    to.fillStyle = color;
    to.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  /** Like `rect`, with the top edge given as its height above the bottom. */
  const up = (x: number, y: number, w: number, h: number, color: string) => rect(x, HEIGHT - y, w, h, color);

  const disc = (x: number, y: number, radius: number, color: string) => {
    for (let i = -radius; i <= radius; i++) {
      const w = Math.round(Math.sqrt(radius * radius - i * i));
      up(x - w, y - i, w * 2 + 1, 1, color);
    }
  };
  /** A dome with a small spike, standing on `y`. */
  const dome = (x: number, y: number, w: number, color: string, shine?: string) => {
    const h = Math.ceil(w * 0.55);
    for (let i = 0; i < h; i++) {
      const row = Math.round(w * Math.sqrt(1 - ((h - i - 0.5) / h) ** 2));
      up(x - row / 2, y + h - i, Math.max(1, row), 1, color);
      if (shine && row > 3) up(x - row / 2 + 1, y + h - i, 1, 1, shine);
    }
    up(x, y + h + 2, 1, 2, color);
  };
  /** A line of hills reaching `base` + `rise` at most. */
  const ridge = (base: number, rise: number, color: string, seed: number) => {
    for (let x = 0; x < width; x++) {
      const y = base + rise * (0.5 + 0.28 * Math.sin(x * 0.045 + seed) + 0.16 * Math.sin(x * 0.11 + seed * 2) + 0.06 * Math.sin(x * 0.31 + seed));
      up(x, y, 1, y, color);
    }
  };
  const pine = (x: number, y: number, h: number, color: string, shade: string) => {
    for (let i = 0; i < h; i++) {
      const w = 1 + 2 * Math.floor(((i % 5) + 1 + i * 0.42) / 1.7);
      up(x - (w - 1) / 2, y + h - i, w, 1, color);
      if (w > 2) up(x + (w - 1) / 2, y + h - i, 1, 1, shade);
    }
    up(x, y, 1, 2, "#5b4334");
  };
  /** A picture written as rows of letters, each letter a colour in `palette`. */
  const sprite = (rows: string[], x: number, y: number, palette: Record<string, string>) =>
    rows.forEach((row, j) => [...row].forEach((letter, i) => palette[letter] && up(x + i, y - j, 1, 1, palette[letter])));

  const bird = (x: number, y: number, raised: boolean, color: string) => {
    rect(x, y, 1, 1, color);
    if (raised) {
      rect(x - 2, y - 1, 2, 1, color);
      rect(x + 1, y - 1, 2, 1, color);
    } else {
      rect(x - 1, y, 3, 1, color);
      rect(x - 2, y + 1, 1, 1, color);
      rect(x + 2, y + 1, 1, 1, color);
    }
  };
  /** Three clouds drifting right, starting at these shares of the width. Daytime only. */
  const clouds = (t: number, starts: number[], speed: number) => {
    if (night) return;
    starts.forEach((start, i) => {
      const x = ((start * width + t * (speed + i * 0.4)) % (width + 40)) - 20;
      const y = 126 - i * 5;
      up(x, y, 16, 3, "#ffffff");
      up(x + 3, y + 2, 9, 2, "#ffffff");
      up(x + 5, y + 4, 4, 2, "#ffffff");
    });
  };

  const left = Math.round(side / 2);
  return { screen, width, side, night, left, right: width - left, layer, stamp, pick, rect, up, disc, dome, ridge, pine, sprite, bird, clouds };
}

/** Prepares `scene` on `canvas`, `side` being the width of each visible side. Returns what draws it at a time in seconds. */
export function stage(scene: Scene, canvas: HTMLCanvasElement, width: number, side: number, night: boolean) {
  const screen = canvas.getContext("2d")!;
  canvas.width = width;
  canvas.height = HEIGHT;
  const kit = makeKit(screen, width, side, night);
  const { layer, stamp, rect } = kit;

  // The sky fades in from the page in dithered steps.
  const [high, low] = scene.sky[night ? "night" : "day"].map(channels);
  const sky = screen.createImageData(width, HEIGHT);
  for (let y = 0; y < HEIGHT; y++) {
    const depth = (y / (HEIGHT * 0.8)) * 1.5;
    for (let x = 0; x < width; x++) {
      const alpha = Math.min(1, Math.floor(Math.min(1, depth) * 9 + dither(x, y)) / 9);
      const mix = Math.min(1, Math.max(0, Math.floor((depth - 0.6) * 6 + dither(x, y)) / 6));
      const at = (y * width + x) * 4;
      for (let k = 0; k < 3; k++) sky.data[at + k] = high[k] + (low[k] - high[k]) * mix;
      sky.data[at + 3] = alpha * 255;
    }
  }

  let draw!: (t: number) => void;
  const back = layer((context) => {
    context.putImageData(sky, 0, 0);
    if (night && !scene.moonless) {
      const x = kit.right + Math.round(side * 0.22);
      kit.disc(x, 104, 6, "#f4ecd0");
      rect(x - 2, 44, 2, 2, "#dcd2b0");
      rect(x + 2, 47, 2, 1, "#dcd2b0");
      rect(x - 1, 49, 1, 1, "#dcd2b0");
    }
    draw = scene.paint(kit);
  });
  // The page's edges: what is painted here is cut out of every frame.
  const edges = layer(() => {
    for (let y = 0; y < HEIGHT; y++) {
      for (let x = 0; x < BLEED; x++) {
        if (1 - x / BLEED <= dither(x, y)) continue;
        rect(Math.floor(side) - x, y, 1, 1, "#000000");
        rect(Math.ceil(width - side) - 1 + x, y, 1, 1, "#000000");
      }
    }
  });

  const stars = Array.from({ length: 70 }, (_, i) => [Math.floor(random(i + 1) * width), Math.floor(20 + random(i + 90) * 75), i % 5]);

  return (t: number) => {
    screen.clearRect(0, 0, width, HEIGHT);
    stamp(back);
    if (night) for (const [x, y, dim] of stars) if (y < 72 && Math.sin(t * 1.5 + x) > -0.5) rect(x, y, 1, 1, dim ? "#ffffffaa" : "#ffffff");
    draw(t);
    screen.globalCompositeOperation = "destination-out";
    stamp(edges);
    screen.globalCompositeOperation = "source-over";
  };
}
