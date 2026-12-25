import { BLUE, HEIGHT, LAMP, random, type Scene } from "./kit";

const RED = "#ef4444";
const TOWER = "#c2413b";
const EMBERS = ["#ffb35c", "#f97316", "#ffe2a8"];
/** Seconds from one launch to the next: fuelling until 17, lift-off at 20, gone by 27, a new rocket from 30 to 35. */
const CYCLE = 36;

/** ClaudeCodeThemes: a rocket pad on the left and an observatory on the right. By night a ringed planet and the black hole from one of the themes. */
export const scene: Scene = {
  sky: { day: ["#e6e9fb", "#fbd3c4"], night: ["#0f1230", "#3a2358"] },
  moonless: true,
  paint: ({ screen, width, night, left, right, pick, up, disc, ridge, clouds }) => {
    const pad = left - 7;
    const dome = right + 5;
    const glass = pick("#7fa6bd", LAMP);

    const planet = pad - 14;
    if (night) {
      for (let i = -7; i <= 7; i++) {
        const w = Math.round(Math.sqrt(49 - i * i));
        up(planet - w, 112 - i, w * 2 + 1, 1, i % 4 ? "#e0a884" : "#c98a6a");
        up(planet + Math.round(w * 0.4), 112 - i, Math.round(w * 0.6) + 1, 1, "#a96c5c");
      }
      for (let k = 0; k < 72; k++) {
        const a = (k / 72) * Math.PI * 2;
        const [x, y] = [Math.cos(a) * 14, Math.sin(a) * 3 - Math.cos(a) * 3.9];
        if (Math.sin(a) >= 0 || x * x + y * y > 56) up(planet + x, 112 - y, 1, 1, "#f1dcc0");
      }
    } else disc(planet, 112, 7, "#ffffffaa");

    ridge(30, 26, pick("#e3b7ae", "#33254f"), 1.2);
    ridge(20, 18, pick("#d79a86", "#2a2046"), 3.4);
    up(0, 16, width, 16, pick("#e8b68f", "#3d3059"));
    for (let i = 0; i < width / 2; i++) up(random(i) * width, 15 - random(i + 5) * 14, 3, 1, pick("#d9a27a", "#322749"));
    for (let i = 0; i < width / 26; i++) {
      const [x, y] = [random(i + 40) * width, 10 - random(i) * 6];
      up(x, y, 7, 2, pick("#cf9168", "#291f40"));
      up(x + 1, y - 2, 6, 1, pick("#f6cfad", "#524277"));
    }

    up(pad - 24, 18, 44, 4, pick("#8d93a6", "#6d7596"));
    up(pad - 20, 14, 36, 3, pick("#6b7185", "#4d5476"));
    for (let y = 74; y > 18; y -= 8) {
      up(pad + 13, y, 1, 8, TOWER);
      up(pad + 20, y, 1, 8, TOWER);
      up(pad + 13, y, 8, 1, TOWER);
      for (let i = 0; i < 7; i++) up(pad + 13 + i, y - 7 + i, 1, 1, pick("#d9756f", "#8f3440"));
    }
    up(pad + 15, 82, 1, 8, TOWER);
    up(pad - 38, 26, 10, 10, pick("#f3f5fa", "#8b93b2"));
    up(pad - 37, 23, 3, 3, pick("#5b7a94", LAMP));
    up(pad - 33, 34, 1, 8, "#6b7185");

    for (let i = 0; i < 14; i++) up(dome - 24 - i, 28 - i, 48 + i * 2, 1, pick("#c98a6c", "#352a50"));
    up(dome - 18, 46, 36, 18, pick("#f5f2ec", "#9aa0bd"));
    up(dome + 13, 46, 5, 18, pick("#dcd6cc", "#7a80a0"));
    up(dome - 20, 48, 40, 3, pick("#c9cedb", "#6d7596"));
    for (let i = 0; i < 19; i++) {
      const w = Math.round(19 * Math.sqrt(1 - ((18.5 - i) / 19) ** 2));
      up(dome - w, 67 - i, w * 2, 1, pick("#dfe4ee", "#7d85a6"));
      up(dome + Math.round(w * 0.5), 67 - i, Math.round(w * 0.5), 1, pick("#c3cad9", "#636b8d"));
    }
    up(dome - 3, 38, 6, 10, "#4a4f63");
    up(dome - 13, 40, 5, 5, glass);
    up(dome + 7, 40, 5, 5, glass);

    /** Stands with its fins at height `y`. */
    const rocket = (y: number) => {
      for (let i = 0; i < 9; i++) {
        const w = Math.round(4 * Math.sqrt(i / 8));
        up(pad - w, y + 44 - i, w * 2 + 1, 1, RED);
      }
      up(pad - 4, y + 35, 9, 28, pick("#ffffff", "#dfe4f2"));
      up(pad + 3, y + 35, 2, 28, pick("#d5dbe8", "#a9b1cc"));
      up(pad - 1, y + 30, 3, 3, BLUE);
      up(pad - 4, y + 20, 9, 2, BLUE);
      up(pad - 4, y + 9, 9, 2, "#3d4256");
      for (let i = 0; i < 8; i++) {
        const fin = 1 + Math.floor(i / 2);
        up(pad - 4 - fin, y + 12 - i, fin, 1, RED);
        up(pad + 5, y + 12 - i, fin, 1, "#c93a3a");
      }
      up(pad - 2, y + 7, 5, 3, "#3d4256");
    };
    const flames = (y: number, t: number) => {
      const flicker = Math.floor(t * 12) % 3;
      up(pad - 2, y + 4, 5, 6 + flicker * 2, "#ffd166");
      up(pad - 1, y + 4, 3, 9 + flicker * 3, "#fff3cf");
      up(pad - 3, y + 4, 1, 4 + flicker, "#f97316");
      up(pad + 3, y + 4, 1, 4 + flicker, "#f97316");
    };
    /** One half of the glowing ring: the far one goes behind the hole, the near one in front. */
    const ring = (x: number, t: number, near: boolean) => {
      for (let k = 0; k < 90; k++) {
        const a = (k / 90) * Math.PI * 2 + t * 0.25;
        if (Math.sin(a) >= 0 !== near) continue;
        const radius = 11 + ((k * 7) % 6);
        up(x + Math.cos(a) * radius * 1.35, 110 - Math.sin(a) * radius * 0.36, 2, 1, EMBERS[k % 3]);
      }
    };

    return (t) => {
      clouds(t, [0.1, 0.9, 0.55], 1.2);
      if (night) {
        const hole = dome + 12;
        ring(hole, t, false);
        disc(hole, 110, 9, "#ffcf8a");
        disc(hole, 110, 7, "#07060f");
        ring(hole, t, true);
      }

      // The slit turns with the sky.
      const turn = Math.round(Math.sin(t * 0.25) * 9);
      const drop = Math.abs(turn) > 6 ? 2 : 0;
      up(dome + turn - 2, 65 - drop, 4, 15, "#2b2f45");
      up(dome + turn - 1, 68 - drop, 3, 5, pick("#8d93a6", "#c3cad9"));

      const clock = (t + 16) % CYCLE;
      screen.save();
      if (clock < 30) {
        const y = 18 + Math.round(clock > 20 ? (clock - 20) ** 2.2 * 1.6 : 0);
        screen.globalAlpha = Math.max(0, Math.min(1, (HEIGHT - y - 14) / 34)); // fades before it reaches the top edge
        rocket(y);
        if (clock > 19) flames(y, t);
      } else {
        // The next one is raised from under the pad.
        screen.beginPath();
        screen.rect(0, 0, width, HEIGHT - 18);
        screen.clip();
        rocket(18 - Math.round((1 - Math.min(1, (clock - 30) / 5)) * 46));
      }
      screen.restore();

      if (clock > 17 && clock < 27) {
        const thick = Math.min(1, (clock - 17) / 2) * Math.min(1, (27 - clock) / 3);
        for (let i = 0; i < 26; i++) {
          const age = ((clock - 17) * 1.1 + random(i) * 2) % 3;
          const drift = (i % 2 ? 1 : -1) * age * (5 + random(i + 3) * 7);
          up(pad + drift - 2, 17 + age * 2 + random(i + 8) * 4, 4 + age * 2, 3 + age, `rgba(${night ? "205,205,230" : "255,255,255"},${Math.max(0, (0.85 - age * 0.22) * thick)})`);
        }
      }
      if (Math.floor(t * 1.2) % 2) up(pad + 15, 83, 1, 1, "#ff5a5a");
    };
  },
};
