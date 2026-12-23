import plan from "./visual-plan.json";

const shots = plan.scenes.flatMap((s) => s.shots);
const ink = "#402c26",
  paper = "#fff9eb",
  gold = "#eeac21",
  rust = "#b84b34",
  blue = "#318ba1",
  jade = "#337b71",
  green = "#829649",
  shade = "#716987",
  clay = "#c98959",
  stone = "#d9be88",
  skin = "#b96c43";
const sin = Math.sin,
  cos = Math.cos,
  PI = Math.PI;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const rand = (i: number) => {
  const v = sin(i * 173.73 + 76.53) * 31738.83;
  return v - Math.floor(v);
};
const each = (n: number, fn: (i: number) => void) => {
  for (let i = 0; i < n; i++) fn(i);
};

export function sketch(
  c: CanvasRenderingContext2D,
  index: number,
  frame: number,
) {
  const { id, start_frame, end_frame } = shots[index];
  const len = end_frame - start_frame,
    p = frame / len;
  const go = (start: number, dur: number) => ease((frame - start) / dur);
  const pose = Math.floor((frame * 12) / plan.fps);
  c.lineJoin = "round";
  c.lineCap = "round";
  function group(
    x: number,
    y: number,
    s: number,
    draw: () => void,
    angle = 0,
    sy = s,
  ) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(s, sy);
    draw();
    c.restore();
  }
  function alpha(v: number, draw: () => void) {
    c.save();
    c.globalAlpha *= clamp(v);
    draw();
    c.restore();
  }
  function mask(path: Path2D | string, draw: () => void) {
    c.save();
    c.clip(typeof path === "string" ? new Path2D(path) : path);
    draw();
    c.restore();
  }
  function line(d: string | Path2D, w = 2, a = 1, col = ink) {
    c.save();
    c.strokeStyle = col;
    c.lineWidth = w;
    c.globalAlpha *= clamp(a);
    c.stroke(typeof d === "string" ? new Path2D(d) : d);
    c.restore();
  }
  function fill(d: string | Path2D, col: string, a = 1) {
    c.save();
    c.fillStyle = col;
    c.globalAlpha *= clamp(a);
    c.fill(typeof d === "string" ? new Path2D(d) : d);
    c.restore();
  }
  function oval(
    x: number,
    y: number,
    rx: number,
    ry: number,
    col: string,
    a = 1,
    angle = 0,
    w = 0,
  ) {
    const d = new Path2D();
    d.ellipse(x, y, Math.abs(rx), Math.abs(ry), angle, 0, PI * 2);
    fill(d, col, a);
    if (w) line(d, w);
  }
  function pen(
    x: number,
    y: number,
    X: number,
    Y: number,
    w = 1.8,
    a = 0.89,
    t = 1,
    col = ink,
  ) {
    if (t <= 0) return;
    const dx = X - x,
      dy = Y - y,
      l = Math.hypot(dx, dy) || 1,
      seed = x * 29 + y + Y * 0.27;
    const n = Math.max(2, Math.ceil(l / 14)),
      d = new Path2D();
    d.moveTo(x - (3 * dx) / l, y - (3 * dy) / l);
    for (let i = 1; i <= n; i++) {
      const z = Math.min(t, i / n),
        j = (rand(seed + i) - 0.5) * 2.3;
      const xx = x + ((l + 3) * z * dx) / l + (j * dy) / l,
        yy = y + ((l + 3) * z * dy) / l - (j * dx) / l;
      if (i === 3 && n > 8 && rand(seed) < 0.26) d.moveTo(xx, yy);
      else d.lineTo(xx, yy);
      if (z === t) break;
    }
    line(d, w, a, col);
  }
  function trace(d: string, w: number, t: number, total = 1800) {
    if (t <= 0) return;
    c.save();
    if (t < 1) {
      c.setLineDash([total, total]);
      c.lineDashOffset = total * (1 - t);
    }
    line(d, w);
    c.restore();
  }
  function hatch(
    x: number,
    y: number,
    n: number,
    h: number,
    gap = 7,
    tilt = 0.6,
  ) {
    each(n, (i) => {
      const b = x + i * gap,
        u = h * (0.5 + rand(i + x) * 0.62);
      pen(b, y + rand(i) * 4, b + tilt * u, y - u, 1.25, 0.56);
    });
  }
  // Irregular pigment pools with a second, offset dried edge.
  function pool(
    x: number,
    y: number,
    rx: number,
    ry: number,
    key = 1,
    rough = 0.13,
  ) {
    const d = new Path2D();
    each(73, (i) => {
      const a = (2 * PI * i) / 72,
        r =
          1 +
          rough *
            (rand((i % 72) + key) -
              0.5 +
              0.34 * sin(a * 5 + key) +
              0.22 * sin(a * 9));
      const X = x + rx * r * cos(a),
        Y = y + ry * r * sin(a);
      if (!i) d.moveTo(X, Y);
      else d.lineTo(X, Y);
    });
    d.closePath();
    return d;
  }
  function wash(
    x: number,
    y: number,
    rx: number,
    ry: number,
    col: string,
    a = 0.42,
    key = 1,
  ) {
    const d = pool(x, y, rx, ry, key, 0.21);
    fill(d, col, a * 0.71);
    line(d, 1.8, a * 0.39, col);
    fill(
      pool(x + rx * 0.07, y + ry * 0.09, 0.92 * rx, 0.88 * ry, key + 15, 0.23),
      col,
      a * 0.48,
    );
  }
  function shape(d: string, col = stone, a = 0.52, w = 2) {
    const path = new Path2D(d);
    fill(path, paper);
    if (a) {
      group(2.8, -1.7, 1, () => {
        fill(path, col, a);
        line(path, 3, a * 0.42, col);
      });
    }
    if (w) {
      line(path, w);
      group(-1, 2, 1, () => line(path, 0.88, 0.33));
    }
  }
  function note(
    msg: string,
    x: number,
    y: number,
    size: number,
    t = 1,
    angle = -0.065,
  ) {
    group(
      x,
      y,
      1,
      () => {
        c.font = "bold " + size + 'px "Segoe Print", "Segoe UI", sans-serif';
        const width = c.measureText(msg).width;
        const d = new Path2D();
        d.rect(-8, -size * 1.5, (width + 20) * t, size * 2.2);
        mask(d, () => {
          c.fillStyle = ink;
          c.fillText(msg, 0, 0);
        });
        pen(0, 13, width * 0.84, 9, 1.4, 0.7, clamp(3 * t - 2));
      },
      angle,
    );
  }
  function flecks(
    x: number,
    y: number,
    w: number,
    h: number,
    n: number,
    col: string = ink,
    key = 0,
  ) {
    each(n, (i) => {
      const j = i + key + 51;
      oval(
        x + w * (rand(j) - 0.5),
        y + h * (rand(j * 7) - 0.5),
        0.7 + 4 * rand(j * 3),
        0.7 + 1.6 * rand(j + 1),
        col,
        0.23 + 0.43 * rand(j * 5),
        rand(j) * 2 - 1,
      );
    });
  }
  function breeze(x: number, y: number, t: number) {
    group(x, y, 1, () => {
      c.save();
      c.setLineDash([115, 600]);
      c.lineDashOffset = 115 - t * 510;
      line(
        "M0 3 Q59 -15 120 8 C220 43 238 -23 191 -20 Q151 -16 198 4 T342 1",
        1.7,
        0.63,
      );
      c.restore();
    });
  }
  function sky() {
    wash(288, 302, 370, 165, blue, 0.19, 8);
    wash(524, 264, 204, 117, blue, 0.16, 9);
    fill(
      "M-50 388 Q75 263 161 336 Q197 282 241 305 Q276 270 369 342 Q126 337 -30 430",
      paper,
      0.86,
    );
    line(
      "M-1 352 Q59 303 98 322 M171 323 Q203 286 234 305 Q269 276 300 306 M526 176 q18 -10 29 5 q8 -23 29 -17 M570 216 q14 -9 25 0 l16 -16",
      1.7,
      0.67,
    );
  }
  function grove(x: number, y: number, r: number, k: number) {
    group(x, y, r / 100, () => {
      wash(0, 0, 103, 84, green, 0.56, k);
      wash(-12, 23, 88, 62, jade, 0.51, k + 8);
      each(60, (i) => {
        const a = i * 2.4,
          b = Math.sqrt(rand(i + k)),
          u = 104 * b * cos(a),
          v = 87 * b * sin(a);
        oval(
          u,
          v,
          4 + rand(i + 9) * 15,
          3 + rand(i) * 6,
          i % 8 === 2 ? paper : v < -35 ? green : jade,
          0.31 + rand(i + 73) * 0.39,
          a * 0.5,
        );
        if (i % 4 === 0)
          line("M" + u + " " + v + "q-11 -13 2 -14 q9 -10 18 1", 1.4, 0.7);
      });
      line(
        "M-5 125 L-1 49 -32 5 M12 131 L9 68 55 5 M6 75 L7 -25 M-94 16 q-21 -19 2 -34 q-12 -28 17 -26 M24 -73 q16 -18 29 3 q28 -6 27 22",
        2.4,
      );
      hatch(-64, 89, 13, 47, 9);
    });
  }
  function temple(x: number, y: number, s: number, wide = false, tint = 1) {
    group(x, y, s, () => {
      const w = wide ? 337 : 194,
        h = wide ? 259 : 351,
        top = wide ? 102 : 60;
      const u = (z: number) => w - (w - top) * z;
      each(9, (i) => {
        const a = u(i / 9),
          v = (-i * h) / 9,
          q = v - h / 9;
        const path =
          "M" +
          -a +
          " " +
          v +
          " L" +
          (-a + 9) +
          " " +
          q +
          " " +
          (a - 10) +
          " " +
          (q - 4) +
          " " +
          a +
          " " +
          (v - 1) +
          "Z";
        shape(path, stone, 0.47 * tint, 1.8);
        pen(-a, q + 7, a - 8, q + 4, 1.6);
        fill(
          "M" + -a + " " + v + " l11 " + -h / 9 + " L-5 " + (q - 1) + " V" + v,
          shade,
          0.29 * tint,
        );
        hatch(-a + 7, v - 4, 5, h / 12, 7, 0.35);
        each(7, (j) => {
          const X = (rand(j * 12 + i) * 1.9 - 0.95) * a;
          pen(X, v - 6, X + 1, v - 15, 1, 0.53);
        });
        pen(a - 29, q + 14, a - 6, q + 12, 1, 0.68);
      });
      shape(
        "M-68 1 L-30 " + (-h - 6) + " L29 " + (-h - 5) + " L77 -2 Z",
        paper,
        1,
        2.6,
      );
      each(39, (i) => {
        const a = i / 39,
          y = -a * h;
        pen(-55 + 36 * a, y, 60 - 39 * a, y - 1, 1.2 + rand(i), 0.78);
      });
      pen(-55, 0, -20, -h, 2.6);
      pen(62, 0, 20, -h, 2.4);
      group(0, -h, wide ? 1.28 : 1, () => {
        if (!wide) {
          shape(
            "M-54 -77 L-49 -115 -35 -117 -31 -164 32 -166 43 -128 51 -124 58 -78",
            stone,
            0.78 * tint,
          );
          hatch(-34, -110, 9, 47, 8, 0.1);
          pen(-49, -121, 49, -124);
        }
        shape("M-65 0 L-61 -83 60 -87 64 -2Z", stone, 0.68 * tint);
        shape("M-72 -64 L-76 -90 73 -93 70 -70Z", clay, 0.55 * tint);
        pen(-70, -80, 71, -84);
        hatch(-58, -4, 6, 56, 6, 0.22);
        each(wide ? 3 : 1, (i) => {
          const a = wide ? i * 33 - 33 : 0;
          group(a, 0, 1, () => {
            shape("M-12 0 L-11 -50 12 -52 13 0Z", ink, 0.87);
            pen(-5, -43, -6, -7, 1.7, 0.6, 1, paper);
          });
        });
      });
    });
  }
  // Feet are planted for half of each stride. The travelling phase is distance-based.
  function figure(
    x: number,
    y: number,
    s: number,
    i: number,
    distance = 0,
    colour = 1,
    dir = 1,
  ) {
    group(
      x + distance * dir,
      y,
      s * dir,
      () => {
        const r = distance / s / 48 + (distance ? rand(i) : 0.25),
          bob = distance ? 2.1 * cos(4 * PI * r) : 0;
        const coat = [rust, jade, stone, shade, gold][i % 5];
        oval(0, 1, 29, 4, shade, 0.25);
        each(2, (j) => {
          const u = (r + j * 0.5) % 1,
            v = clamp((u - 0.5) * 2);
          const X = distance
              ? u < 0.5
                ? 12 - 48 * u
                : -12 + 24 * ease(v)
              : j
                ? 7
                : -8,
            Y = -9 * sin(v * PI);
          const knee = X * 0.4 + sin(v * PI) * 9;
          const d =
            "M" +
            (j ? 5 : -4) +
            " " +
            (-38 + bob) +
            " Q" +
            knee +
            " -21 " +
            X +
            " " +
            Y +
            " l6 0";
          line(d, 5);
          line(d, 2.6, 0.94, clay);
        });
        group(0, bob, 1, () => {
          line("M-6 -66 L-9 -46 -1 -39", 6);
          shape(
            i % 2
              ? "M-8 -76 L9 -75 13 -56 18 -20 Q0 -14 -15 -21 L-9 -54Z"
              : "M-10 -75 L9 -74 16 -42 11 -34 -12 -35Z",
            coat,
            0.77 * colour,
            2.1,
          );
          pen(-11, -49, 12, -48);
          pen(-9, -45, 11, -44, 2, 0.9, 1, rust);
          const swing = distance ? 12 * cos(2 * PI * r) : 7;
          line(
            "M0 -66 l" + swing * 0.46 + " 16 " + (swing * 0.54 + 4) + " 9",
            6,
          );
          line(
            "M0 -66 l" + swing * 0.46 + " 16 " + (swing * 0.54 + 4) + " 9",
            3,
            1,
            stone,
          );
          group(
            0,
            -83,
            1,
            () => {
              shape(
                "M-7 6 Q-13 -10 0 -11 Q8 -12 9 -3 L12 2 9 3 Q8 11 2 10 L1 14 -5 11Z",
                skin,
                0.66 * colour,
              );
              fill(
                "M-10 7 Q-15 -15 -1 -13 Q9 -14 10 -6 L1 -5 -5 6 -6 14 -12 12Z",
                ink,
              );
              if (i % 3 === 0) oval(-8, -10, 6, 6, ink);
              if (i % 4 === 2) pen(-10, -4, 8, -6, 3, 1, 1, rust);
            },
            0.08 * sin(i + pose * 0.09),
          );
        });
      },
      0,
      s,
    );
  }
  function pavement(y: number) {
    wash(326, y + 161, 418, 158, stone, 0.27);
    each(9, (i) =>
      pen(330 + (i - 4) * 53, y - 8, 309 + (i - 4) * 222, y + 476, 1.7, 0.57),
    );
    each(6, (i) => {
      const j = y + 13 * i * i;
      pen(-49, j, 740, j - 14, 1.6, 0.61);
      pen(i * 99, j + 3, i * 99 + 54, j + 2, 1.2, 0.61);
    });
    flecks(347, y + 174, 700, 316, 78);
  }
  function plaza(north = false, loss = 0) {
    sky();
    wash(321, 528, 493, 132, green, 0.27);
    each(6, (i) =>
      grove(133 * i, 567 + rand(i) * 43, 77 + rand(i + 5) * 40, 5 * i),
    );
    pavement(658);
    const arrival = north ? go(3, 58) : 1;
    temple(north ? 335 : 405, 670, north ? 1.04 : 1, north, arrival);
    if (!north) stele(139, 758, 0.64);
    each(30, (i) => {
      const x = 34 + rand(i * 2 + 71) * 645,
        y = 677 + i * 7.4;
      const start = north ? (x / 720) * 39 + 6 : 0;
      const t = north ? go(start, 12) : 1;
      const opacity = 1 - ease((loss - rand(i + 90) * 0.69) / 0.29);
      if (opacity > 0)
        alpha(opacity, () =>
          figure(
            x,
            y,
            0.54 + i * 0.049,
            i,
            (i % 3 === 1 || north) && !loss
              ? Math.max(0, frame - start) * 0.81
              : 0,
            t,
            i % 2 ? 1 : -1,
          ),
        );
    });
  }

  function hand(carved = false) {
    const d =
      "M-280 -95 Q-150 -66 -11 -64 C29 -65 45 -122 109 -137 L159 -155 Q190 -155 181 -136 L136 -108 Q123 -95 165 -95 L229 -113 301 -159 Q325 -168 324 -148 L313 -139 Q339 -148 334 -126 L322 -114 Q341 -119 334 -100 L317 -82 Q325 -77 315 -64 L248 -10 Q230 4 201 13 L86 52 Q45 65 -13 51 L-269 78";
    shape(d, carved ? stone : skin, carved ? 0.33 : 0.65, 3);
    fill(
      "M-233 44 Q-23 8 16 29 Q87 50 218 -11 L319 -82 Q317 -57 228 0 L100 50 -214 77Z",
      carved ? shade : rust,
      0.25,
    );
    line(
      "M313 -139 L249 -90 184 -70 M322 -114 L263 -71 204 -49 M317 -82 L265 -48 206 -24 M70 -56 Q121 -70 143 -42 M119 7 L153 -13 M-26 -56 Q-14 -20 -32 17 M-14 -48 L-19 -27 M161 -150 q-8 13 7 16",
      2.4,
    );
    hatch(19, 37, 12, 23, 6);
    hatch(196, -22, 7, 14, 6);
    shape("M-115 -91 L-54 -82 -61 65 -120 73Z", carved ? jade : rust, 0.74, 3);
    each(6, (i) => {
      const y = -70 + 23 * i;
      line("M-113 " + y + " l25 -9 21 14 -24 8Z", 2, 1, carved ? ink : paper);
    });
  }
  function kernel(x: number, y: number, s: number, k: number, t: number) {
    group(
      x,
      y,
      s,
      () => {
        shape(
          "M-13 -6 Q-17 -17 -2 -16 Q15 -17 14 -5 L9 11 Q7 16 -4 13 Q-12 12 -13 -6Z",
          k % 3 ? gold : "#db8024",
          0.89 * t,
          1.8,
        );
        line("M-8 -4 q-2 -8 9 -7", 2.8, 1, paper);
        pen(2, 10, 5, 6, 1, 0.55);
      },
      rand(k) * 2 - 1,
    );
  }
  function bowl(t: number, drop = false) {
    shape(
      "M-216 1 Q-184 152 -85 177 L-79 193 Q-7 214 78 193 L79 179 Q180 159 216 3Z",
      rust,
      0.8 * t,
      3.6,
    );
    fill("M-211 13 Q-162 165 57 168 L-76 188 -153 142Z", shade, 0.34);
    line(
      "M-191 64 Q0 157 190 65 M-188 77 Q0 166 184 77 M-161 113 Q0 194 159 116",
      4,
      0.91,
      paper,
    );
    each(13, (i) =>
      group(
        (i - 6) * 24,
        132 - 33 * ((i - 6) / 6) ** 2,
        1,
        () => line("M-11 -8 L0 7 11 -8", 3, 0.86, paper),
        -0.08 * (i - 6),
      ),
    );
    oval(0, 0, 216, 62, paper, 1, 0, 2);
    wash(0, 0, 190, 52, gold, t * 0.87);
    each(85, (i) => {
      const y = -67 + Math.floor(i / 13) * 16,
        x = ((i % 13) - 6) * (23 + 6 * sin((i / 84) * PI)) + rand(i) * 14;
      kernel(x, y + rand(i + 8) * 13, 0.88 + rand(i + 7) * 0.32, i, t);
    });
    trace(
      "M-220 -3 C-216 83 215 87 217 -1 C217 -80 -204 -86 -217 -9",
      4,
      drop ? go(-3, 14) : 1,
      962,
    );
    line("M-207 17 Q-151 70 10 69 Q154 67 207 15", 2);
    if (drop)
      each(14, (i) => {
        const u = clamp((frame - i * 1.24 + 6) / 15);
        if (u > 0)
          kernel(
            -58 + rand(i) * 125 + 64 * u,
            -536 + 475 * u * u,
            1.19,
            i + 6,
            0.9,
          );
      });
  }
  function market(today: boolean) {
    sky();
    wash(230, 401, 382, 166, jade, 0.28);
    line("M-50 356 L120 197 203 268 294 238 421 379 596 217 755 370", 2, 0.7);
    each(2, (i) => {
      const x = 45 + 500 * i;
      pen(x, 102, x - 14, 876, 6);
      pen(x + 8, 110, x, 859, 2);
    });
    each(10, (i) => {
      group(
        84 * i - 40,
        74,
        1,
        () => {
          shape(
            "M0 0 L80 -15 98 128 Q63 164 10 139Z",
            i % 2 ? rust : gold,
            0.61,
          );
          pen(13, 126, 94, 117);
        },
        -0.054,
      );
    });
    each(10, (i) =>
      figure(
        i * 83,
        665 + rand(i) * 88,
        2 + rand(i * 5),
        i,
        frame * 0.46,
        1,
        i % 2 ? -1 : 1,
      ),
    );
    group(today ? 286 : 107, today ? 390 : 273, today ? 1 : 1.47, () => {
      shape(
        "M-63 8 Q-129 -68 -45 -133 Q43 -163 82 -81 L87 30 54 99 -66 83Z",
        ink,
        0.91,
      );
      shape(
        "M-51 42 L-41 116 -111 149 32 214 74 127 22 104 27 53Z",
        skin,
        0.75,
      );
      group(
        0,
        0,
        1,
        () => {
          shape(
            "M-51 -63 Q-16 -47 13 -96 L60 -52 60 -10 74 14 62 20 Q54 75 18 80 Q-20 77 -46 33 Q-80 16 -62 -6 L-49 1Z",
            skin,
            0.63,
            3,
          );
          line(
            "M-5 -7 q16 -9 29 -1 M34 -6 l14 18 -9 4 M16 37 Q30 44 43 34 M-53 9 l5 10",
            2.8,
          );
          oval(-45, 30, 9, 14, gold, 0.97, 0, 2);
          shape(
            "M-85 -73 Q-39 -126 59 -102 L68 -82 Q-18 -101 -76 -41Z",
            rust,
            0.91,
          );
          line("M-71 -71 Q-14 -112 55 -92", 4, 0.86, paper);
        },
        today ? 0.05 + 0.13 * go(7, 43) : 0.14,
      );
      shape(
        "M-44 110 Q1 158 53 116 L164 162 239 350 143 382 150 561 -174 564 -153 363 -241 347 -175 168Z",
        rust,
        0.81,
        3,
      );
      each(7, (i) =>
        group(-142, 182 + i * 48, 1, () => {
          line("M-15 0 H284 M-10 33 L289 34", 3, 1, i % 2 ? gold : paper);
          each(8, (j) =>
            group(17 + 35 * j, 17, 1, () => {
              shape("M-15 0 L0 -14 15 0 1 15Z", i % 2 ? jade : gold, 0.91, 1.4);
              oval(0, 0, 4, 5, rust);
            }),
          );
        }),
      );
    });
    group(
      today ? 389 : 179 + 46 * go(11, 23),
      today ? 833 : 779 - 35 * go(14, 21),
      today ? 0.71 : 1.09,
      () => {
        hand();
        group(113, -280, 1, () => bowl(today ? 1 : go(3, 22), !today));
      },
    );
  }
  function head(t = 1) {
    // Profile and ornaments carved in low relief. No invented readable inscription.
    each(11, (i) =>
      group(
        -11,
        -44,
        0.95,
        () => {
          const l = 68 + 27 * rand(i),
            d = "M0 0 Q-19 -38 -1 -" + l + " Q17 -47 0 0";
          if (t > 0.06 * i)
            shape(d, i % 3 ? jade : stone, clamp(t * 2 - i * 0.11) * 0.52, 1.7);
          pen(0, 1, -2, -l + 2, 1.35, 0.94, clamp(2 * t - i * 0.085));
        },
        -1.04 + i * 0.184,
      ),
    );
    shape(
      "M-39 4 L-42 -32 Q-12 -62 30 -36 L42 -13 58 6 45 10 44 17 37 20 44 24 Q43 46 15 42 L12 57 -28 43Z",
      stone,
      0.69,
    );
    line(
      "M3 -11 Q18 -19 33 -10 Q21 0 3 -11 M13 -19 L31 -17 45 2 35 6 M21 21 l16 -1 M20 31 l14 -1 M-11 14 Q-4 30 11 31",
      2.3,
    );
    oval(19, -10, 4, 4, ink);
    shape("M-56 -25 L-51 -57 42 -53 39 -29Z", jade, 0.58 * t);
    each(5, (i) => oval(-40 + i * 17, -41, 6, 7, stone, 1, 0, 1.6));
    oval(-31, 8, 23, 23, paper, 1, 0, 2.4);
    oval(-31, 8, 16, 17, jade, 0.47 * t, 0, 2);
    oval(-31, 8, 6, 6, ink);
    line(
      "M-47 28 L-42 56 -30 68 -24 32 M-39 36 L-34 54 M-4 40 Q21 55 23 46",
      2,
    );
  }
  function stele(x: number, y: number, s: number, detail = true) {
    group(x, y, s, () => {
      shape(
        "M-102 0 L-106 -374 -87 -403 64 -409 91 -388 109 -350 110 -7 91 7Z",
        shade,
        0.53,
        2.7,
      );
      shape(
        "M-101 4 L-105 -364 -85 -397 48 -401 74 -364 83 -254 74 -233 83 -218 87 0Z",
        stone,
        0.56,
        3,
      );
      pen(-86, -24, -90, -357);
      pen(66, -32, 59, -349);
      hatch(87, -91, 4, 182, 5, 0.015);
      flecks(-4, -206, 167, 372, 72);
      if (detail) {
        shape(
          "M-32 -242 L32 -228 24 -139 53 -83 19 -79 32 -42 56 -34 52 -25 7 -26 -10 -74 -25 -32 -13 -23 -67 -23 -68 -35 -50 -39 -40 -112 -60 -197Z",
          clay,
          0.31,
        );
        group(-6, -280, 0.75, () => head());
        each(8, (i) =>
          oval(
            -44 + i * 10,
            -225 + 13 * sin((i / 7) * PI),
            6,
            7,
            jade,
            0.63,
            0,
            1.6,
          ),
        );
        group(-32, -172, 0.27, () => hand(true));
        shape("M-55 -153 L37 -148 42 -125 -61 -128Z", jade, 0.59);
        each(7, (i) => pen(-49 + 13 * i, -124, -55 + 15 * i, -81, 2));
        line(
          "M-59 -142 L-39 -130 -20 -144 0 -131 22 -140 M-54 -69 L-24 -65 M4 -60 L25 -61",
          2,
        );
      }
    });
  }
  function studies() {
    const f = frame + (id === "centuries" ? 119 : 0);
    each(3, (i) => {
      group(
        80,
        327 + i * 245,
        1,
        () => {
          wash(
            232,
            -18,
            296,
            51,
            i === 0 ? jade : i === 1 ? green : stone,
            0.28,
            i,
          );
          temple(77, -13, i === 1 ? 0.38 : 0.31, i === 1);
          pen(-12, 0, 555, 5);
          hatch(24, 22, 18, 13, 8);
          each(i === 0 ? 2 : i === 1 ? 4 : 3, (j) => {
            const v = ease((f - 8 * i - [0, 22, 55, 91][j]) / 17);
            if (v)
              group(214 + [0, 64, 157, 297][j], 0, 0.31, () =>
                mask("M-122 15h244v-" + 438 * v + "h-244Z", () =>
                  stele(0, 0, 1, false),
                ),
              );
          });
        },
        i === 1 ? 0.026 : -0.03,
      );
    });
    if (id === "centuries") note("VIII  –  X", 331, 175, 56, go(0, 48));
  }

  function shoe(x: number, y: number, a: number) {
    group(
      x,
      y,
      1,
      () => {
        shape(
          "M-68 67 Q-95 -45 -61 -135 Q-16 -204 56 -153 Q86 -121 68 -33 L47 80Z",
          shade,
          0.62,
          3.4,
        );
        shape(
          "M-45 225 L-43 11 Q-84 -105 -50 -132 Q-31 -146 -17 -130 Q-6 -155 9 -139 Q25 -157 34 -135 Q65 -153 59 -88 L44 -24 54 213",
          skin,
          0.63,
          3,
        );
        line(
          "M-21 -130 L-24 -104 M-2 -136 L-4 -117 M27 -131 L29 -93 M38 -123 q8 -10 16 3 M-40 -120 L-31 -121",
          2,
        );
        line("M-66 -12 L33 -96 65 -26 M-58 -10 Q-1 18 55 -1", 14, 0.91);
        line("M-66 -12 L33 -96 65 -26 M-58 -10 Q-1 18 55 -1", 8, 1, clay);
        hatch(-34, 82, 7, 58);
      },
      a,
    );
  }
  function ground() {
    wash(417, 460, 437, 317, stone, 0.28, 11);
    each(5, (i) => {
      const y = 116 + i * 187;
      pen(-56, y + 65, 771, y - 68, 2.8);
      pen(61, y + 54, 621, y - 39, 1.4);
      hatch(i * 87, y + 49 - 14 * i, 9, 22);
    });
    line(
      "M170 143 L243 319 M475 276 L570 442 M52 549 L101 717 M385 462 L428 658 M315 689 L345 852",
      3.4,
    );
    flecks(339, 488, 678, 771, 166);
    shoe(176, 889, -0.21);
    shoe(543, 870, 0.18);
  }
  function rain() {
    ground();
    const t = go(0, 20),
      u = go(20, 25);
    if (frame < 20)
      group(378, 93 + 380 * t * t, 1, () => {
        shape("M0 -75 Q-56 24 -1 26 Q49 19 0 -75Z", blue, 0.81, 2.5);
        line("M-13 -13 Q-21 9 -10 12", 6, 1, paper);
      });
    if (frame >= 20) {
      wash(379, 470, 22 + 149 * u, 10 + 52 * u, blue, 0.75);
      each(13, (i) => {
        const b = clamp((frame - 20) / (17 + rand(i) * 12));
        if (b < 1)
          oval(
            377 + cos(i * 2.4) * 160 * b,
            470 +
              65 * b * sin(i * 2.4) -
              4 * b * (1 - b) * (35 + rand(i * 4) * 94),
            4,
            10 * (1 - b) + 2,
            blue,
            0.91,
            i * 0.7,
            1.1,
          );
      });
      each(3, (i) => {
        const q = go(20 + i * 7, 25);
        if (q > 0)
          line(pool(379, 470, 161 * q, 53 * q, 4, 0.04), 2.3, 1 - q, paper);
      });
      const v = go(33, 32);
      line("M378 470 l" + 57 * v + " " + 177 * v, 7 + 19 * v, 0.53 * v, blue);
      pen(391, 478, 441, 651, 4, 0.87, v, paper);
    }
  }
  function runoff() {
    const t = go(0, 73);
    group(106 - 134 * t, 119 - 241 * t, 1.1, () => {
      wash(323, 435, 440, 426, stone, 0.32);
      each(8, (i) => {
        pen(-46, i * 117, 811, i * 117 - 139, 2.2);
        hatch(50 + i * 78, i * 105 - 7, 11, 24);
      });
      each(5, (i) => pen(i * 178 - 125, -20, 171 * i + 152, 764, 2, 0.67));
      shape(
        "M98 -30 L300 388 236 529 486 776 581 745 319 514 382 386 164 -43",
        shade,
        0.41,
      );
      line("M122 -2 L322 392 263 520 516 757", 2);
      wash(507, 826, 328, 106, blue, 0.51);
      const path = "M133 -6 L343 391 278 519 529 774";
      c.save();
      c.setLineDash([990, 990]);
      c.lineDashOffset = 990 * (1 - t);
      line(path, 52, 0.44, blue);
      line(path, 34, 0.67, blue);
      line(path, 3, 0.9, paper);
      c.restore();
      c.save();
      c.setLineDash([8, 23, 39, 67]);
      c.lineDashOffset = -frame * 6;
      if (t > 0.05)
        mask("M0 -10h740v" + 900 * t + "H0Z", () =>
          group(10, 0, 1, () => line(path, 4, 0.93, paper)),
        );
      c.restore();
      each(8, (i) => {
        const u = go(51 + 2 * i, 15);
        if (u) line(pool(523, 783, 149 * u, 36 * u, i), 1.6, 0.8, paper);
      });
    });
  }
  function pot(x: number, y: number, s: number) {
    group(x, y, s, () => {
      shape(
        "M-49 -123 L-42 -93 C-148 -16 -63 45 -46 51 Q0 64 52 50 Q130 -30 44 -91 L52 -126Z",
        rust,
        0.71,
        3,
      );
      fill("M-48 -86 Q-104 -17 -28 51 L-52 41 Q-117 -18 -48 -86", shade, 0.7);
      oval(0, -124, 52, 12, paper, 1, 0, 3);
      oval(-1, -122, 43, 7, ink, 0.91);
      line(
        "M-57 -79 Q-6 -61 57 -79 M-74 -58 Q0 -31 75 -58 M-71 16 Q6 40 72 16",
        4,
        0.9,
        paper,
      );
      each(8, (i) =>
        group(-61 + 17 * i, -32, 1, () => line("M-7 0 L0 13 9 0", 2.5)),
      );
      hatch(-48, 32, 7, 35, 5, -0.37);
    });
  }
  function reservoir() {
    const low = id === "bank",
      t = low ? go(6, 85) : go(0, 77);
    sky();
    each(6, (i) => grove(i * 133, 345, 85 + rand(i) * 28, i + 3));
    temple(low ? 506 : 218, 371, low ? 0.48 : 0.57);
    shape(
      "M-30 272 L106 356 291 391 612 342 761 273 764 906 -34 899",
      stone,
      0.72,
    );
    each(10, (i) => {
      const y = 332 + i * 49;
      line(
        "M-16 " + (y - 58) + " Q298 " + (y + 132) + " 749 " + (y - 47),
        1.8,
        0.77,
      );
      hatch(126 + 43 * i, y + 18, 13, 26, 8, 0.8);
    });
    line("M-32 350 Q319 582 791 342", 10, 0.47, shade);
    const h = low ? 428 + 368 * t : 594 - 153 * t;
    const d =
      "M-45 " +
      (h - 56) +
      " Q303 " +
      (h + 75) +
      " 780 " +
      (h - 41) +
      " V995 H-45Z";
    shape(d, blue, 0.66, 2);
    mask(d, () => {
      wash(387, 720, 500, 194, jade, 0.49);
      each(64, (i) => {
        const x = rand(i) * 731 + 12 * sin(frame * 0.065 + i),
          y = h + rand(i * 5) * 472;
        pen(
          x,
          y,
          x + 22 + rand(i + 21) * 104,
          y + 2,
          1 + rand(i) * 4,
          0.68,
          1,
          i % 4 === 0 ? shade : paper,
        );
      });
    });
    if (!low) {
      shape("M324 965 Q404 776 552 747 L755 718 742 969", green, 0.72);
      each(12, (i) => {
        const x = 576 + rand(i) * 142;
        line(
          "M" +
            x +
            " 803 q-16 -85 " +
            (-90 + rand(i) * 155) +
            " " +
            -211 * rand(i + 9),
          3,
          0.79,
        );
      });
      pot(505, 772, 1.61);
    } else {
      flecks(371, 583, 636, 237, 87);
      breeze(97, 200, p);
    }
  }
  function beds() {
    group(0, -420 * go(4, 122), 1, () => {
      wash(352, 291, 458, 182, blue, 0.51);
      each(21, (i) => {
        const y = 389 + i * 53 + 17 * sin(i * 2);
        const edge = "M-31 " + y + " q142 -49 354 -5 T780 " + (y - 30);
        const z = edge + " v148 H-31Z";
        shape(
          z,
          [clay, stone, shade, stone, rust][i % 5],
          0.19 + rand(i) * 0.2,
          0,
        );
        line(edge, 2.7);
        group(12, 5, 1, () => line(edge, 1.1, 0.81));
        flecks(354, y + 14, 671, 49, 36, ink, i * 53);
        each(9, (j) => {
          const x = j * 86;
          pen(
            x,
            y + 14 + 22 * sin(x * 0.009 - 3),
            x + rand(i + j) * 78,
            y + 21 + 21 * sin(x * 0.009 - 3),
            1.2,
            0.57,
          );
        });
        if (i % 4 === 1) hatch(52 + rand(i) * 309, y + 23, 21, 17);
      });
      each(8, (i) =>
        line(
          "M" +
            (i * 16 + 65) +
            " 364 q-44 -81 " +
            (rand(i) * 96 - 48) +
            " -206",
          2,
          0.92,
        ),
      );
      each(10, (i) =>
        oval(
          349 + rand(i) * 212,
          338 - rand(i * 9) * 172,
          3 + i * 0.75,
          4 + i * 0.75,
          paper,
          0.61,
          0,
          1.2,
        ),
      );
    });
  }
  function cracks() {
    each(11, (i) =>
      group(
        330,
        619,
        1,
        () => {
          const x = 118 + rand(i) * 96;
          group(
            x,
            0,
            1,
            () => {
              trace(
                "M0 0 L64 -21 95 -7 111 -21 203 -10 233 -56 M95 -7 L120 31 164 37",
                2.6,
                go(i * 2, 36),
                354,
              );
              hatch(98, -9, 6, 12);
            },
            0,
          );
        },
        i * 0.571,
      ),
    );
  }
  function leaf(x: number, y: number, s: number, a: number, fold: number) {
    group(
      x,
      y,
      s,
      () => {
        const h = 188 + fold * 125;
        shape(
          "M0 0 Q-20 -98 71 -164 Q194 -221 233 " +
            (h - 183) +
            " Q147 -168 89 -108 Q61 -94 0 0",
          stone,
          0.9,
          2.4,
        );
        line("M5 -8 Q92 -284 228 " + (h - 199), 2.1);
        each(7, (i) =>
          pen(60 + i * 12, -150 - i * 3, 92 + i * 9, -117 - i * 4, 1.5, 0.71),
        );
      },
      a,
      Math.abs(s),
    );
  }
  function maize() {
    wash(461, 397, 311, 250, gold, 0.27);
    oval(535, 262, 109, 105, gold, 0.28);
    each(12, (i) =>
      alpha(0.33, () =>
        group(i * 76 - 63, 876, 0.43 + rand(i) * 0.34, () => {
          pen(0, 65, 4, -591, 7);
          leaf(0, -302, i % 2 ? 1 : -1, 0.12, 1);
          leaf(0, -93, i % 2 ? -1 : 1, 0.18, 1);
        }),
      ),
    );
    const t = go(2, 55);
    group(277, 915, 1, () => {
      shape("M-14 0 L-10 -683 5 -685 18 -4", green, 0.68, 3);
      pen(-6, 0, 1, -739);
      each(9, (i) =>
        pen(0, -645, -69 + rand(i) * 133, -752 + rand(i + 9) * 73, 2),
      );
      leaf(0, -431, -1, -0.11 - 0.33 * t, t);
      leaf(0, -525, 1.24, 0.27 * t, t);
      group(
        4,
        -257,
        1,
        () => {
          shape("M0 0 Q-76 -132 0 -266 Q48 -252 55 -107 L19 7Z", clay, 0.59);
          each(11, (i) =>
            each(4, (j) => {
              if (rand(i * 13 + j) > 0.22)
                kernel(j * 19 - 25, -44 - i * 17, 0.66, i + j, 0.73);
            }),
          );
          shape(
            "M-16 27 Q-58 -18 -71 -253 Q-10 -174 10 -55 Q62 -128 92 -169 Q66 -16 8 19Z",
            stone,
            0.91,
          );
          hatch(-15, -8, 7, 124, 4, -0.29);
          each(12, (i) =>
            line(
              "M6 -237 q" +
                (rand(i) * 93 - 42) +
                " -97 " +
                (rand(i + 9) * 166 - 61) +
                " -53",
              1.7,
            ),
          );
        },
        0.44 + 0.18 * t,
      );
      leaf(0, -134, -1.26, -0.22 - 0.44 * t, t);
      leaf(0, -101, 1.33, 0.49 * t, t);
    });
    breeze(351, 315, p);
    flecks(393, 445, 581, 541, 53, clay);
  }

  function spear(x: number, y: number, a: number) {
    group(
      x,
      y,
      1,
      () => {
        shape("M-9 740 L-6 0 7 0 10 740Z", clay, 0.96, 3);
        shape("M-29 -26 L0 -143 29 -27 8 0 -10 -2Z", shade, 0.9, 3);
        pen(0, -136, 0, -8, 3);
        hatch(1, -24, 5, 49, 5, -0.16);
        each(6, (i) => pen(-10, 4 + i * 6, 10, 8 + i * 6, 3));
      },
      a,
    );
  }
  function battle() {
    const a = go(9, 37);
    wash(362, 557, 291, 214, rust, 0.21 + 0.23 * a);
    each(2, (i) => {
      const q = i ? -1 : 1;
      group(
        i ? 737 : -17,
        0,
        q,
        () => {
          temple(148, 501, 0.54, true);
          spear(210 + a * 247, 289, 0.38 + 0.39 * a);
          group(a * 91, 718, 1, () => {
            oval(0, 0, 194, 249, paper, 1, 0, 4);
            wash(0, 0, 171, 221, i ? jade : rust, 0.84, i);
            each(3, (j) =>
              oval(0, 0, 173 - j * 17, 229 - j * 22, paper, 0, 0, 3),
            );
            each(19, (j) =>
              group(
                0,
                0,
                1,
                () => line("M-9 -90 L0 -151 10 -90", 3, 0.96, paper),
                (j * PI * 2) / 19,
              ),
            );
            oval(0, 0, 54, 66, stone, 0.94, 0, 3);
          });
        },
        0,
        1,
      );
    });
  }
  function basket(x: number, y: number, s: number) {
    group(x, y, s, () => {
      const b = "M-171 0 L-118 264 Q-3 315 122 262 L169 0Z";
      shape(b, stone, 0.81, 3.1);
      mask(b, () => {
        each(26, (i) => {
          const u = i * 14 - 175;
          line(
            "M" + u + " 7 l" + -u * 0.29 + " 289",
            i % 3 === 0 ? 4 : 1.9,
            0.78,
          );
        });
        each(16, (i) => {
          group(0, i * 16, 1, () => {
            line("M-175 -4 Q-21 99 175 -3", 5, 0.63, i % 4 ? clay : rust);
            line("M-175 0 Q-21 105 175 1", 1.7, 0.86);
            c.save();
            c.setLineDash([10, 11]);
            line("M-175 3 Q-21 109 175 3", 4, 0.79, paper);
            c.restore();
          });
        });
        fill("M-174 -20 Q-103 182 -39 318 L-206 313Z", shade, 0.32);
      });
      oval(0, 0, 175, 69, paper, 1, 0, 4);
      oval(1, 1, 164, 58, clay, 0.46, 0, 2.6);
      const inside = new Path2D();
      inside.ellipse(1, 1, 162, 56, 0, 0, 2 * PI);
      mask(inside, () => {
        wash(-7, -34, 164, 45, shade, 0.62);
        hatch(-151, 20, 36, 81, 9, -0.28);
        oval(22, 44, 127, 37, paper, 1, 0, 1.9);
        oval(19, 48, 119, 33, stone, 0.53, 0, 1.2);
      });
      each(46, (i) => {
        const a = (i * PI) / 23;
        pen(
          165 * cos(a),
          58 * sin(a),
          174 * cos(a + 0.024),
          69 * sin(a + 0.024),
          1.35,
        );
      });
      line("M-173 -7 Q-183 29 -146 41 M114 -51 Q159 -44 175 -7", 3);
    });
  }
  function fork() {
    const f = id === "stay" ? 88 + frame : frame;
    const z = ease((f - 61) / 52);
    group(-106 * z, -159 * z, 1 + 0.29 * z, () => {
      sky();
      wash(286, 585, 464, 225, green, 0.31);
      each(6, (i) =>
        grove(120 * i, 379 + rand(i) * 63, 92 + rand(i + 15) * 49, i + 2),
      );
      shape(
        "M86 383 Q190 483 312 531 L471 526 Q499 454 658 413 L716 431 Q539 523 530 606 L729 925 0 949 Q307 718 320 592 Q216 511 15 415",
        stone,
        0.41,
      );
      line(
        "M183 880 Q457 623 353 563 L130 434 M484 604 Q507 540 568 508 M570 806 L479 667",
        2,
        0.71,
      );
      flecks(359, 665, 586, 351, 88);
      each(4, (i) => {
        const t = f - i * 5;
        const forward = clamp(t / 24),
          turn = clamp((t - 24) / 8),
          back = Math.max(0, Math.min(72, t - 32));
        const x = 370 + i * 48 + forward * 23;
        const scale = 0.86 + i * 0.15;
        alpha(0.75, () => {
          if (turn === 0)
            figure(
              x - 23 * forward,
              491 + i * 23,
              scale,
              i,
              23 * forward,
              1,
              1,
            );
          else if (turn < 1)
            group(
              x,
              491 + i * 23,
              1,
              () => figure(0, 0, scale, i, 0, 0.88, turn < 0.5 ? 1 : -1),
              0,
              1,
            );
          else figure(x, 491 + i * 23, scale, i, back * 1.05, 0.79, -1);
        });
      });
      // Foreground back view, still as the others turn.
      group(246, 585, 1, () => {
        shape(
          "M-34 -10 L-36 29 Q-128 52 -151 116 L-164 369 155 374 138 113 Q110 39 39 27 L36 -15Z",
          jade,
          0.79,
          3,
        );
        shape(
          "M-48 -12 Q-94 -120 -4 -124 Q76 -127 56 -35 L37 18 -28 10Z",
          ink,
          0.94,
          3,
        );
        oval(-21, -126, 39, 28, ink);
        shape("M-61 -92 Q4 -58 61 -91 L62 -75 Q4 -42 -63 -76Z", rust, 0.93);
        line("M-107 70 Q-73 22 -9 95 M56 91 Q96 25 128 87", 13, 0.85, paper);
        line("M-107 70 Q-73 22 -9 95 M56 91 Q96 25 128 87", 6, 0.93, clay);
        basket(0, 145, 0.82);
      });
    });
  }
  function compass() {
    wash(367, 488, 288, 366, blue, 0.26);
    const coast =
      "M12 735 Q140 710 182 588 L218 423 Q210 320 274 281 Q396 238 565 245 L611 261 590 280 644 273 605 373 569 428 574 507 550 488 536 532 521 504 485 565 458 667 472 767 545 800 632 828 689 910 32 891";
    shape(coast, green, 0.32, 3.2);
    group(-5, -4, 1, () => line(coast, 1.5, 0.63));
    wash(291, 623, 148, 116, jade, 0.26);
    hatch(156, 825, 14, 94, 15);
    flecks(318, 546, 211, 437, 52, green);
    line("M115 305 L116 160 94 209 116 195 136 210 116 160", 3);
    note("Bắc", 72, 138, 29);
    each(2, (i) => {
      const x = i ? 438 : 359,
        y = i ? 334 : 689,
        t = go(i ? 17 : -1, 14);
      if (t) {
        wash(x, y, 19 * t, 20 * t, rust, 0.89);
        oval(x, y, 8 * t, 8 * t, ink);
        note(
          i ? "Chichén Itzá" : "Tikal",
          i ? 251 : 257,
          y + 64,
          36,
          go(i ? 21 : 2, 23),
        );
      }
    });
  }
  function home() {
    sky();
    grove(566, 458, 164, 11);
    grove(92, 492, 128, 8);
    group(449, 707, 1, () => {
      shape("M-149 4 L-136 -145 142 -158 155 8Z", stone, 0.81);
      each(19, (i) => pen(-126 + i * 15, -126, -129 + i * 15, 2, 1.7));
      shape("M-38 2 L-40 -107 29 -108 37 1", ink, 0.83);
      shape(
        "M-203 -129 L-83 -291 99 -297 195 -137 Q81 -114 -203 -129Z",
        clay,
        0.72,
      );
      each(46, (i) => {
        const x = rand(i) * 168 - 84;
        pen(x, -287, x * 2.09, -122 - rand(i + 1) * 49, 1.6, 0.71);
      });
      pen(-178, -137, 179, -144);
    });
    wash(371, 783, 447, 87, stone, 0.47);
    stele(78 - 233 * go(2, 66), 946, 1.99);
  }
  function hearth() {
    wash(347, 481, 409, 367, clay, 0.36);
    wash(345, 503, 342, 224, shade, 0.54);
    each(7, (i) => pen(22 + i * 102, 78, i * 111, 517, 3, 0.54));
    pot(366, 562, 2.51);
    wash(345, 742, 247, 106, ink, 0.56);
    each(5, (i) => {
      group(
        369,
        763,
        1,
        () => shape("M-18 -9 L252 -23 266 17 14 26Z", ink, 0.81),
        0.25 + i * 0.63,
      );
    });
    const t = 1 - 0.88 * go(32, 28);
    wash(365, 680, 119, 156 * t, gold, 0.91 * t);
    each(9, (i) => {
      group(
        236 + i * 31,
        762,
        1,
        () => {
          const h = (85 + rand(i * 7) * 130 + 35 * sin(0.36 * frame + i)) * t;
          shape(
            "M-27 0 Q-37 -51 1 -" + h + " Q70 11 -27 0",
            i % 2 ? gold : rust,
            0.94,
            1.1,
          );
        },
        0.18 * sin(frame * 0.21 + i),
      );
    });
    each(2, (i) => {
      const d = pool(135 + i * 451, 703, 124, 103, i + 36);
      fill(d, paper);
      fill(d, shade, 0.61);
      line(d, 3);
      hatch(63 + i * 445, 766, 16, 64, 7);
    });
    flecks(337, 813, 300, 45, 53, rust);
  }
  function excavate() {
    const t = go(16, 44);
    wash(354, 534, 371, 384, stone, 0.5);
    wash(489, 694, 328, 180, clay, 0.42, 14);
    each(5, (i) => {
      const a = (2 * PI * i) / 5;
      const x = 360 + 332 * cos(a),
        y = 518 + 320 * sin(a);
      const d = pool(x, y, 102, 80, i + 4, 0.36);
      fill(d, paper);
      fill(d, shade, 0.38);
      line(d, 2.8);
      hatch(x - 56, y + 47, 13, 27);
    });
    flecks(345, 536, 683, 698, 182);
    const x = 74 + t * 782;
    mask("M22 277 H" + x + " V856 H22Z", () => {
      wash(455, 627, 157, 51, "#655f60", 0.62, 7);
      each(21, (i) => {
        const y = 589 + rand(i) * 69;
        pen(405 + rand(i + 5) * 88, y, 525 + rand(i) * 94, y - 7, 1.35, 0.55);
      });
      flecks(505, 618, 209, 80, 86, ink);
      group(
        296,
        520,
        1.2,
        () => {
          const shard =
            "M-107 -61 Q-8 -121 100 -86 L78 -44 85 -21 33 13 11 83 -56 62 -60 27 -91 18Z";
          line(shard, 27, 1, paper);
          shape(shard, rust, 0.73, 3.4);
          line(
            "M-104 -50 Q-23 -97 92 -73 M-90 -9 Q-2 -46 82 -35 M-84 6 Q-11 -31 80 -21",
            4,
          );
          line(
            "M-86 -48 L-55 -30 -40 -64 -12 -41 9 -71 44 -50 61 -72",
            5,
            0.94,
            paper,
          );
          line("M10 79 L-46 54 -53 24 M-14 32 L-2 12 -17 -1", 2.2);
          hatch(-42, 48, 7, 14);
          flecks(-3, -6, 96, 83, 25);
        },
        -0.25,
      );
    });
    if (t < 1)
      group(
        x + 44,
        521,
        1,
        () => {
          wash(29, 6, 79, 179, clay, 0.54);
          shape(
            "M-32 -118 L103 -50 106 59 -38 126 Q-18 43 -46 -22Z",
            stone,
            0.93,
            3,
          );
          each(52, (i) => {
            const a = rand(i) - 0.5;
            pen(104, a * 103, -57 + rand(i + 5) * 52, a * 249, 1.6, 0.81);
          });
          shape("M91 -61 L177 -65 186 66 83 65Z", shade, 0.71, 3);
          shape(
            "M178 -48 Q265 -11 469 -42 L489 31 Q244 11 183 51Z",
            clay,
            0.88,
            3,
          );
          pen(108, -64, 104, 65, 4);
          pen(161, -62, 164, 65, 4);
        },
        -0.81 + 0.24 * t,
      );
  }

  function paint() {
    switch (id) {
      case "maize":
        market(false);
        break;
      case "palm": {
        const t = go(7, 49),
          s = 4.04 - 2.24 * t;
        wash(433, 524, 351, 378, clay, 0.34);
        stele(225 + 32 * s + 96 * t, 744 + 172 * s - 137 * t, s);
        break;
      }
      case "tikal":
        plaza();
        note("Tikal", 70, 178, 51, go(4, 39));
        note("Guatemala", 77, 228, 27, go(66, 41));
        break;
      case "portrait":
        sky();
        grove(98, 577, 143, 3);
        grove(669, 480, 121, 8);
        stele(350, 967 + 296 * go(1, 74), 2.76);
        break;
      case "record":
        wash(361, 452, 358, 383, stone, 0.61);
        group(358, 626, 3.84, () => head(go(-3, 92)));
        break;
      case "cities":
      case "centuries":
        studies();
        break;
      case "vacant":
        plaza(false, go(-9, 108));
        break;
      case "shoes": {
        const v = go(19, 75);
        group(0, -904 * v, 1, () => {
          plaza(false, 1);
          group(0, 904, 1, ground);
        });
        break;
      }
      case "rain":
        rain();
        break;
      case "runoff":
        runoff();
        break;
      case "store":
      case "bank":
        reservoir();
        break;
      case "silt":
        beds();
        break;
      case "low": {
        wash(317, 526, 437, 329, stone, 0.59);
        cracks();
        each(5, (i) =>
          line(pool(327, 542, 144 + 56 * i, 91 + i * 42, 6), 2, 0.76),
        );
        const t = 1 - 0.63 * go(0, 42);
        wash(321, 555, 262 * t, 154 * t, blue, 0.84, 6);
        break;
      }
      case "crop":
        maize();
        break;
      case "clash":
        battle();
        break;
      case "empty":
        wash(369, 519, 366, 297, clay, 0.37);
        basket(344, 349, 1.91);
        break;
      case "fork":
      case "stay":
        fork();
        break;
      case "pressure": {
        sky();
        grove(121, 485, 118, 12);
        grove(655, 494, 141, 2);
        temple(376, 547, 0.79);
        wash(380, 686, 369, 167, clay, 0.46);
        cracks();
        const t = go(16, 72);
        alpha(0.5, () => {
          spear(92 + 159 * t, 540, 0.61);
          spear(648 - 154 * t, 485, -0.52);
        });
        break;
      }
      case "north":
        compass();
        break;
      case "chichen":
        plaza(true);
        note("Chichén Itzá", 119, 185, 44, go(12, 53));
        break;
      case "endline": {
        wash(327, 471, 311, 386, shade, 0.29);
        mask(
          "M0 0 H740 V599 L607 602 522 555 421 703 348 685 331 769 196 641 64 685 0 642Z",
          () => stele(351, 1794, 4.36),
        );
        line("M64 685 L196 641 331 769 348 685 421 703 522 555 607 602", 4);
        hatch(286, 713, 8, 58);
        break;
      }
      case "today":
        market(true);
        break;
      case "last":
        home();
        break;
      case "fire":
        hearth();
        break;
      case "brush":
        excavate();
        break;
    }
  }
  // A torn wash boundary preserves a quiet, unpainted lower caption margin.
  const edge = new Path2D();
  each(168, (i) => {
    const a = (2 * PI * i) / 168;
    const x =
      358 +
      346 * Math.sign(cos(a)) * Math.pow(Math.abs(cos(a)), 0.54) +
      (rand(i) - 0.5) * 28;
    const y =
      505 +
      438 * Math.sign(sin(a)) * Math.pow(Math.abs(sin(a)), 0.55) +
      (rand(i + 33) - 0.5) * 32;
    if (i) edge.lineTo(x, y);
    else edge.moveTo(x, y);
  });
  edge.closePath();
  mask(edge, paint);
  each(175, (i) => {
    const a = (2 * PI * i) / 175;
    const x =
      358 +
      345 * Math.sign(cos(a)) * Math.pow(Math.abs(cos(a)), 0.54) +
      (rand(i) - 0.5) * 45;
    const y =
      505 +
      433 * Math.sign(sin(a)) * Math.pow(Math.abs(sin(a)), 0.55) +
      (rand(i + 33) - 0.5) * 42;
    oval(
      x,
      y,
      2 + rand(i + 29) * 10,
      2 + rand(i) * 5,
      i % 6 ? paper : stone,
      i % 6 ? 0.87 : 0.63,
      a,
    );
  });
}
