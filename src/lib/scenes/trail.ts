import { BLUE, HEIGHT, LAMP, random, type Scene } from "./kit";

const HAIR = "#2b1d18";
const SHORTS = "#23263a";
const RED = "#e5484d";
const SHOE = "#fbbf24";
/** Four steps of a run: the near leg's knee and foot, then the far one's. */
const STRIDE = [
  [-5, -3, 3, 5],
  [-1, -2, 1, 0],
  [3, 5, -5, -3],
  [1, 0, -1, -2],
];

/** GymPlanner: a morning session by day and an evening one by night. A camp on the left, a pull-up bar on the right, and a runner on the path between. */
export const scene: Scene = {
  sky: { day: ["#dcedfb", "#ffe4bd"], night: ["#132143", "#2c4a72"] },
  paint: ({ screen, width, night, left, right, pick, up, disc, ridge, pine, bird, clouds }) => {
    const camp = left - 7;
    const gym = right + 7;
    const [snow, snowShade] = [pick("#ffffff", "#c8d6ee"), pick("#dbe7f3", "#93a6c9")];

    const peak = (x: number, base: number, h: number, color: string, shade: string) => {
      const cap = Math.ceil(h * 0.32);
      for (let i = 0; i < h; i++) {
        const w = Math.round(i * 1.05 + Math.sin(i * 0.7) * 1.2);
        const fold = Math.round(i * 0.2) + (i < cap ? i % 3 : 0);
        up(x - w, base + h - i, w * 2 + 1, 1, i < cap ? snow : color);
        up(x + fold, base + h - i, Math.max(0, w - fold) + 1, 1, i < cap ? snowShade : shade);
      }
      // The snow ends in drips.
      const w = Math.round(cap * 1.05);
      for (let q = 1 - w; q < w; q += 3) up(x + q, base + h - cap, 2, 1 + Math.floor(random(q + x) * 5), q > cap * 0.2 ? snowShade : snow);
    };

    if (!night) disc(gym + 20, 86, 10, "#ffcf6b");
    for (let x = -20, i = 0; x < width + 40; x += 44, i++) peak(Math.round(x + random(i + 3) * 18), 24, 40 + random(i + 7) * 22, pick("#a9bfd8", "#2f466f"), pick("#8fa9c7", "#263a60"));
    peak(camp + 10, 22, 84, pick("#7f9fc2", "#3a5482"), pick("#6687ac", "#2c426c"));
    peak(gym - 16, 22, 62, pick("#7f9fc2", "#3a5482"), pick("#6687ac", "#2c426c"));
    up(camp + 10, 114, 1, 9, "#5c4433");

    ridge(24, 18, pick("#7fb58a", "#1f3f4a"), 0.4);
    for (let i = 0; i < width / 7; i++) {
      pine(Math.round(i * 7 + random(i) * 5), 30 + Math.round(random(i + 3) * 6), 10 + Math.floor(random(i + 9) * 6), pick("#4f8a6b", "#18333f"), pick("#3f7559", "#122833"));
    }
    up(0, 20, width, 20, pick("#78b366", "#1f423c"));
    for (let i = 0; i < width * 0.8; i++) up(random(i) * width, 19 - random(i + 5) * 18, 1, 2, pick("#96c97d", "#2a544b"));
    up(0, 12, width, 6, pick("#e2c391", "#5a5068"));
    for (let i = 0; i < width / 4; i++) up(random(i + 80) * width, 12 - random(i + 9) * 5, 2, 1, pick("#cda974", "#494058"));
    if (!night) for (let i = 0; i < width / 14; i++) up(random(i + 400) * width, 19 - random(i + 20) * 5, 1, 1, ["#fde047", "#f472b6", "#ffffff"][i % 3]);

    const tent = camp - 16;
    for (let i = 0; i < 17; i++) {
      const fold = Math.round(i * 0.35);
      up(tent - i, 33 - i, i * 2 + 1, 1, pick("#ef7d4b", "#8f4a45"));
      up(tent + fold, 33 - i, i - fold + 1, 1, pick("#d3622f", "#733a3c"));
    }
    for (let i = 0; i < 10; i++) up(tent - Math.round(i * 0.35), 26 - i, Math.round(i * 0.7) + 1, 1, pick("#7a3a22", LAMP));
    up(tent, 35, 1, 3, "#5c4433");
    up(camp + 13, 17, 9, 2, pick("#8b8378", "#4b4b64"));

    const bar = gym - 9;
    up(bar - 11, 47, 2, 32, pick("#5b6478", "#8b93b2"));
    up(bar + 11, 47, 2, 32, pick("#5b6478", "#8b93b2"));
    up(bar - 12, 48, 26, 2, pick("#3b4157", "#aab2cf"));

    const [post, plank] = [pick("#8a6b50", "#4a3c4c"), pick("#c99763", "#7a6260")];
    up(gym + 20, 32, 2, 17, post);
    up(gym + 14, 32, 14, 5, plank);
    up(gym + 28, 31, 2, 3, plank);
    up(gym + 16, 30, 9, 1, post);
    up(gym + 16, 25, 13, 4, plank);
    up(gym + 14, 24, 2, 2, plank);

    const skin = pick("#c98a63", "#a77a68");
    const climber = (t: number) => {
      const head = Math.round(38 + Math.max(0, Math.sin(t * 1.5)) * 7);
      for (const arm of [-3, 5]) up(bar + arm, 47, 1, Math.max(2, 50 - head), skin);
      up(bar - 1, head, 5, 4, skin);
      up(bar - 1, head + 1, 5, 2, HAIR);
      up(bar - 3, head - 4, 9, 8, pick(BLUE, "#3f6fd0"));
      up(bar - 2, head - 12, 7, 4, SHORTS);
      for (const leg of [-2, 3]) {
        up(bar + leg, head - 16, 2, 5, skin);
        up(bar + leg, head - 21, 2, 1, RED);
      }
    };
    const runner = (x: number, step: number) => {
      const foot = 9 + (step % 2);
      const [knee, near, farKnee, far] = STRIDE[step];
      up(x - 1, foot + 19, 4, 4, skin);
      up(x - 2, foot + 20, 5, 2, HAIR);
      up(x - 2, foot + 15, 5, 7, pick(RED, "#c94a56"));
      up(x - 2, foot + 8, 5, 2, SHORTS);
      up(x + (knee > 0 ? 1 : -2), foot + 6, 3, 2, skin);
      up(x + near, foot + 5, 2, 4, skin);
      up(x + near, foot + 1, 3, 1, SHOE);
      up(x + (farKnee > 0 ? 1 : -1), foot + 6, 2, 3, skin);
      up(x + far, foot + 4, 2, 3, skin);
      up(x + far, foot + 1, 3, 1, SHOE);
      const swing = step < 2 ? 1 : -1;
      up(x + swing * 3, foot + 13, 2, 2, skin);
      up(x + swing * 4, foot + 15, 1, 2, skin);
      up(x - swing * 3, foot + 13, 2, 2, skin);
    };

    return (t) => {
      clouds(t, [0.05, 0.84, 0.5], 1.6);
      up(camp + 11, 114, 6 - (Math.floor(t * 3) % 2), 4, "#ef4444");
      climber(t);

      const flame = Math.floor(t * 8) % 3;
      if (night) {
        screen.globalAlpha = 0.1;
        for (const radius of [14, 10, 6]) disc(camp + 17, 19, radius, "#ffb35c");
        screen.globalAlpha = 1;
      }
      up(camp + 15, 21 + flame, 4, 4 + flame, "#f97316");
      up(camp + 16, 20, 2, 3, "#fde047");

      runner(Math.round(((t * 15 + 30) % (width + 30)) - 12), Math.floor(t * 7) % 4);

      if (night) {
        for (let i = 0; i < 16; i++) if (Math.sin(t * 2 + i * 1.7) > 0.1) up(random(i) * width + Math.sin(t * 0.6 + i) * 6, 14 + random(i + 4) * 20, 1, 1, "#e8ff8a");
      } else {
        for (let i = 0; i < 3; i++) bird(Math.round(((t * 8 + i * 9 + width * 0.7) % (width + 40)) - 20), HEIGHT - 104 + i * 4, Math.floor((t + i * 0.3) * 5) % 2 === 1, "#44566e");
      }
    };
  },
};
