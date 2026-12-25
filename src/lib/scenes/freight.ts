import { BLUE, LAMP, random, type Scene } from "./kit";

const INK = "#23263a";
const STEEL = "#3d4256";
const FRAME = "#4a4f63";
const SILOS = [
  [-17, 34, 17],
  [17, 30, 17],
  [0, 48, 19],
];

/** ExerciseDB API: silos of data on the left, a gym on the right, a freight train taking equipment across, and requests and answers on the wire above. */
export const scene: Scene = {
  sky: { day: ["#e3effb", "#f7dcc4"], night: ["#121b38", "#3a3160"] },
  paint: ({ width, night, left, right, pick, up, dome, ridge, pine, clouds }) => {
    const store = left - 7;
    const gym = right + 7;
    const glass = pick("#bfe3f2", LAMP);

    ridge(44, 30, pick("#c3cfe2", "#2b2c56"), 0.7);
    ridge(30, 18, pick("#9dbf9c", "#23404e"), 2.6);
    for (let i = 0; i < width / 6; i++) {
      pine(Math.round(i * 6 + random(i) * 4), 34 + Math.round(random(i + 3) * 5), 9 + Math.floor(random(i + 9) * 7), pick("#5f9a78", "#1a3642"), pick("#4b8263", "#132a35"));
    }
    up(0, 26, width, 26, pick("#8cba7a", "#21433f"));
    for (let i = 0; i < width / 2; i++) up(random(i) * width, 25 - random(i + 5) * 24, 2, 1, pick("#a5cd8c", "#2b534c"));

    const poles = [store - 37, store + 31, Math.round(width * 0.32), width >> 1, Math.round(width * 0.68), gym - 33, gym + 37];
    for (const x of poles) {
      up(x, 87, 2, 67, pick("#8a6b50", "#3a3049"));
      up(x - 4, 84, 10, 1, pick("#8a6b50", "#3a3049"));
    }

    for (const [offset, h, w] of SILOS) {
      const x = store + offset;
      up(x - w / 2, 20 + h, w, h, pick("#dfe5ee", "#6d7596"));
      up(x - w / 2, 20 + h, 2, h, pick("#f7f9fc", "#8b93b2"));
      up(x + w / 2 - 3, 20 + h, 3, h, pick("#b9c3d3", "#525a7c"));
      dome(x, 20 + h, w, pick("#cdd6e2", "#5f6788"), pick("#ffffff", "#8b93b2"));
      for (let y = 14 + h; y > 24; y -= 11) up(x - w / 2, y, w, 1, pick("#9aa7bb", "#464d6e"));
    }
    up(store - 26, 21, 52, 2, pick("#a59a8c", "#4b4762"));

    // The gym: brick, a long window with a machine behind it, a door, and a dumbbell on the roof.
    up(gym - 27, 52, 54, 32, pick("#d9694f", "#7d3c4a"));
    for (let row = 0; row < 8; row++) {
      const shift = row % 2 ? 0 : 4;
      for (let x = shift; x < 54 - 3; x += 8) up(gym - 27 + x, 50 - row * 4, Math.min(4, 54 - x), 1, pick("#c65a42", "#6c3342"));
    }
    up(gym - 29, 54, 58, 3, pick("#f4e3cf", "#9c8a98"));
    up(gym - 22, 46, 26, 17, glass);
    up(gym - 22, 46, 26, 1, FRAME);
    for (const x of [-22, -14, -6, 3]) up(gym + x, 46, 1, 17, FRAME);
    up(gym + 10, 41, 11, 21, STEEL);
    up(gym + 12, 39, 7, 8, glass);
    up(gym - 19, 31, 7, 2, STEEL);
    up(gym - 16, 36, 1, 5, STEEL);
    up(gym - 8, 31, 8, 2, STEEL);
    up(gym - 7, 60, 1, 6, FRAME);
    up(gym + 6, 60, 1, 6, FRAME);
    up(gym - 12, 63, 24, 3, pick("#3b4157", "#aab2cf"));
    for (const [x, h] of [[-14, 11], [-10, 7], [8, 7], [12, 11]]) up(gym + x, 62 + h / 2, 3, h, pick(BLUE, "#60a5fa"));

    up(0, 13, width, 5, pick("#b6a48f", "#4d475f"));
    for (let x = 0; x < width; x += 5) up(x, 12, 3, 3, pick("#7f6750", "#36304a"));
    up(0, 13, width, 1, pick("#6b7385", "#9aa3c2"));

    // The wire hangs from pole to pole.
    const wire = Array.from({ length: width + 1 }, (_, x) => {
      const ends = [-30, ...poles, width + 30];
      const i = ends.findIndex((end) => end >= x);
      const [from, to] = [ends[i - 1], ends[i]];
      return 84 - Math.sin(((x - from) / (to - from)) * Math.PI) * (to - from) * 0.07;
    });
    const spark = (x: number, color: string) => up(x - 1, wire[Math.floor(x)] + 1, 3, 3, color);

    const wheel = (x: number) => {
      up(x - 1, 15, 3, 3, INK);
      up(x, 14, 1, 1, "#8b93b2");
    };
    const engine = (x: number) => {
      up(x - 26, 27, 20, 12, pick(BLUE, "#2f5fc0"));
      up(x - 26, 32, 10, 6, pick(BLUE, "#2f5fc0"));
      up(x - 28, 34, 14, 2, INK);
      up(x - 24, 30, 6, 4, pick("#dff1ff", LAMP));
      up(x - 9, 33, 4, 7, INK);
      up(x - 10, 34, 6, 2, STEEL);
      up(x - 26, 19, 22, 2, "#f2b84b");
      up(x - 6, 24, 3, 7, INK);
      [-23, -16, -9].forEach((offset) => wheel(x + offset));
    };
    const wagon = (x: number, i: number) => {
      up(x, 17, 24, 2, STEEL);
      up(x + 24, 16, 3, 1, INK);
      wheel(x + 4);
      wheel(x + 19);
      if (i % 2) {
        up(x + 2, 27, 10, 10, pick("#c98f56", "#6f5148"));
        up(x + 2, 22, 10, 1, pick("#8f5f34", "#4d3834"));
        up(x + 13, 24, 9, 7, pick("#d8a46c", "#80604f"));
        up(x + 16, 24, 2, 7, pick("#a87443", "#5d443c"));
      } else {
        up(x + 3, 25, 18, 2, pick("#8b93a8", "#aab2cf"));
        for (const [plate, h] of [[1, 13], [4, 9], [17, 9], [20, 13]]) up(x + plate, 24 + h / 2, 3, h, i ? pick("#e5484d", "#b0414e") : pick("#10b981", "#1f8f70"));
      }
    };

    return (t) => {
      clouds(t, [0.08, 0.88, 0.55], 1.4);

      for (let x = 0; x < width; x++) up(x, wire[x], 1, 1, pick("#5b6478", "#6b74a0"));
      for (let i = 0; i < 9; i++) {
        const along = t * 26 + (i * width) / 9;
        spark(along % width, pick(BLUE, "#60a5fa"));
        spark(width - ((along + 20) % width), pick("#10b981", "#34d399"));
      }
      SILOS.forEach(([offset, h], k) => {
        for (let y = 11 + h, row = 0; y > 25; y -= 11, row++) {
          for (let light = 0; light < 3; light++) {
            const on = Math.sin(t * 3 + k * 2 + row * 1.7 + light * 2.3) > 0;
            up(store + offset - 4 + light * 4, y, 2, 2, on ? ["#34d399", "#60a5fa", "#fbbf24"][light] : pick("#aab4c5", "#3c4364"));
          }
        }
      });

      const x = ((t * 13 + 58) % (width + 170)) - 10;
      engine(x);
      for (let i = 0; i < 4; i++) wagon(x - 54 - i * 27, i);
      for (let i = 0; i < 7; i++) {
        const age = (t * 0.9 + i) % 7;
        up(x - 8 - age * 5, 37 + age * 2.6, 2 + age * 0.7, 2 + age * 0.5, `rgba(${night ? "190,200,225" : "150,155,170"},${0.7 - age * 0.1})`);
      }
    };
  },
};
