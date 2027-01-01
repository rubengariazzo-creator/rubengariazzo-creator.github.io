// Opening sequence, played once per session on whichever page is opened first.
// The Icarus nose cone is constructed the way an ogive is drawn: two large
// compass arcs, tangent to the body, meeting at the tip. The view then pulls
// back to the whole rocket, which lifts off, opening the page behind it through an ogive-shaped hole.
// Every length is in millimetres, from Ruben's own drawing (plan-coiffe.pdf)
// and the StabTraj file: 190 mm cone, 83 mm diameter, 1143 mm rocket.
const BG = "#18291d";
const INK = "#dcd0a0";
const ACCENT = "#d8ea4a";

const R = 41.5;
const CONE = 190;
const TIP = 1143;
const BASE = TIP - CONE;
const RHO = (R * R + CONE * CONE) / (2 * R); // tangent ogive radius, about 456 mm
const CENTRE = RHO - R;
const TIP_ANGLE = Math.asin(CONE / RHO);
const MASS = TIP - 495; // centre of mass at lift-off, from the StabTraj file
const PRESSURE = TIP - 991; // centre of pressure, same source
const FIN = [[R, 130], [170, 30], [170, -50], [R, 0]];

// Marks on the drawing's own timeline, which is played in exactly DURATION_MS.
const DRAWN = 3.05; // nothing moves from here to IGNITION
const IGNITION = 3.5;
const LIFTOFF = 3.6;
const END = 4.6;
const DURATION_MS = 4000;

const clamp = (v) => Math.max(0, Math.min(1, v));
const seg = (t, a, b) => {
  const v = clamp((t - a) / (b - a));
  return v * v * (3 - 2 * v);
};
const arc = (side, a0, a1, n = 60) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [side * (RHO * Math.cos(a) - CENTRE), BASE + RHO * Math.sin(a)];
  });

let nameOffsets; // width of "", "I", "IC"... at 100px

function drawIntro(canvas, t) {
  const c = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  c.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Camera: from the cone alone to the whole rocket.
  const near = Math.min((h * 0.6) / CONE, (w * 0.42) / (2 * R));
  const wide = (h * 0.8) / 1193;
  const zoom = seg(t, 2.0, 2.9);
  const s = near * Math.pow(wide / near, zoom);
  const cy = 1040 - 494 * ((1 / s - 1 / near) / (1 / wide - 1 / near));
  const X = (x) => w / 2 + x * s;
  const Y = (y) => h / 2 - (y - cy) * s;

  // The opening: the same ogive, growing from the bottom edge, its tip pushing
  // the rocket up. At the end it is wider than the screen.
  const tail = h / 2 - 546 * wide;
  const full = ((0.66 * w + 0.3 * h) * CONE) / R;
  const rise = clamp((t - LIFTOFF) / (END - LIFTOFF - 0.05));
  const top = seg(t, IGNITION, LIFTOFF) * (tail + (full - tail) * rise ** 3);
  const lift = Math.max(0, top - tail);

  c.globalAlpha = 1;
  c.globalCompositeOperation = "source-over";
  c.clearRect(0, 0, w, h);
  c.fillStyle = BG;
  c.fillRect(0, 0, w, h);
  if (top > 0) {
    const q = top / CONE;
    const outline = [...arc(-1, 0, TIP_ANGLE), ...arc(1, 0, TIP_ANGLE).reverse()];
    c.beginPath();
    outline.forEach(([x, y]) => c.lineTo(w / 2 + x * q, h - (y - BASE) * q));
    c.globalCompositeOperation = "destination-out";
    c.fill();
    c.globalCompositeOperation = "source-over";
    c.strokeStyle = ACCENT;
    c.lineWidth = 1.4;
    c.stroke();
  }

  // Draws the first `part` (0 to 1) of a polyline.
  const line = (pts, part, color, width, alpha, up = 0) => {
    if (part <= 0 || alpha <= 0) return;
    const p = pts.map(([x, y]) => [X(x), Y(y) - up]);
    const len = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1]));
    let rest = len.reduce((a, b) => a + b, 0) * part;
    c.beginPath();
    c.moveTo(p[0][0], p[0][1]);
    for (let i = 0; i < len.length && rest > 0; i++) {
      const f = Math.min(1, rest / (len[i] || 1));
      c.lineTo(p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f);
      rest -= len[i];
    }
    c.globalAlpha = alpha;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineJoin = "round";
    c.stroke();
    c.globalAlpha = 1;
  };
  const dot = (x, y, r, alpha, filled, up = 0) => {
    c.globalAlpha = alpha;
    c.beginPath();
    c.arc(X(x), Y(y) - up, r, 0, 7);
    if (filled) {
      c.fillStyle = ACCENT;
      c.fill();
    } else {
      c.strokeStyle = INK;
      c.lineWidth = 1;
      c.stroke();
    }
    c.globalAlpha = 1;
  };

  // Construction lines.
  const far = 3000;
  const faint = (1 - 0.45 * zoom) * (1 - seg(t, LIFTOFF, LIFTOFF + 0.4));
  const guide = (pts, t0) => line(pts, seg(t, t0, t0 + 0.75), INK, 0.8, 0.45 * faint);
  guide([[0, far], [0, -far]], 0);
  guide([[-far, BASE], [far, BASE]], 0.12);
  guide([[far, TIP], [-far, TIP]], 0.24);
  guide([[R, -far], [R, far]], 0.3);
  guide([[-R, far], [-R, -far]], 0.36);

  // How the cone is found: the chord from base to tip, and the line square to
  // it through its middle, which leads to the compass centre.
  const along = ([x0, y0], [x1, y1], a, b) => [a, b].map((k) => [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k]);
  const aid = (pts, t0, alpha = 0.4, time = 0.55) =>
    line(pts, seg(t, t0, t0 + time), INK, 0.8, alpha * (1 - 0.3 * zoom) * (1 - seg(t, LIFTOFF, LIFTOFF + 0.4)));
  for (const g of [1, -1]) {
    const wait = g < 0 ? 0.5 : 0;
    aid(along([g * R, BASE], [0, TIP], -0.35, 1.3), 0.75 + wait);
    aid(along([(g * R) / 2, BASE + CONE / 2], [-g * CENTRE, BASE], -0.3, 1), 0.9 + wait, 0.3);
  }
  const ring = (y, radius) => Array.from({ length: 49 }, (_, i) =>
    [radius * Math.sin((i * Math.PI) / 24), y + radius * Math.cos((i * Math.PI) / 24)]);
  aid(ring(BASE, R), 1.0, 0.35);

  // The fins: root, span and sweep, every edge carried on past the part. On the
  // right the long lines stop short of the name.
  if (t > 1.9) {
    aid([[-170, 1300], [-170, -250]], 2.0, 0.6);
    aid([[170, -250], [170, 165]], 2.05, 0.6);
    [130, 30, 0, -50].forEach((y, i) => aid([[-420, y], [420, y]], 2.0 + i * 0.06, 0.6));
    for (const g of [1, -1]) {
      aid(along([g * R, 130], [g * 170, 30], -0.75, 2.1), 2.1, 0.65);
      aid(along([g * R, 0], [g * 170, -50], -0.75, 2.1), 2.16, 0.65);
      aid([[g * 105.75, 150], [g * 105.75, -80]], 2.25, 0.45);
    }
    aid(ring(0, 170), 2.1, 0.5, 0.7);

    // Centre of mass and centre of pressure, as marks on the axis.
    for (const [y, at] of [[MASS, 2.3], [PRESSURE, 2.4]]) {
      aid([[-330, y], [60, y]], at, 0.6);
      aid(ring(y, 17), at + 0.1, 0.9, 0.35);
    }
  }

  // The two compass arcs, each with its turning radius. The left one follows
  // the right one a moment later, in the yellow outline too.
  const late = (side) => (side < 0 ? 0.5 : 0);
  for (const g of [1, -1]) {
    const at = t - late(g);
    const sweep = seg(at, 0.55, 1.25);
    const angle = -0.3 + 1.25 * sweep;
    const compass = seg(at, 0.45, 0.6) * (1 - seg(at, 1.2, 1.4));
    line(arc(g, -0.3, 0.95), sweep, INK, 1.2, 0.85 * faint);
    line([[-g * CENTRE, BASE], arc(g, angle, angle, 1)[0]], 1, ACCENT, 1, 0.8 * compass);
    dot(-g * CENTRE, BASE, 3, 0.9 * compass, true);
  }

  // The rocket.
  for (const g of [1, -1]) {
    line(arc(g, 0, TIP_ANGLE), seg(t - late(g), 1.3, 1.7), ACCENT, 2.2, 1, lift);
    line([[g * R, BASE], [g * R, 0]], seg(t, 2.1, 2.6), INK, 1.5, 1, lift);
    line(FIN.map(([x, y]) => [g * x, y]), seg(t, 2.3, 2.85), ACCENT, 1.8, 1, lift);
    dot(g * 26, BASE - 10, Math.max(0.8, 2.8 * s), seg(t, 1.8, 2), false, lift);
  }
  line([[-R, BASE], [R, BASE]], seg(t, 1.6, 1.95), ACCENT, 2, 1, lift);
  line([[-R, 0], [R, 0]], seg(t, 2.5, 2.75), INK, 1.5, 1, lift);
  line([[0, 130], [0, -50]], seg(t, 2.4, 2.8), ACCENT, 1.8, 1, lift);

  // The two dimensions of the drawing, shown for a moment.
  const dims = seg(t, 1.5, 1.75) * (1 - seg(t, 2.1, 2.35));
  if (dims > 0) {
    const low = BASE - 36;
    line([[62, BASE], [62, TIP]], 1, INK, 0.8, 0.8 * dims);
    line([[-R, low], [R, low]], 1, INK, 0.8, 0.8 * dims);
    [[62, BASE], [62, TIP], [-R, low], [R, low]].forEach(([x, y]) =>
      line([[x - 2.5, y - 2.5], [x + 2.5, y + 2.5]], 1, INK, 1.2, dims));
    c.globalAlpha = dims;
    c.fillStyle = INK;
    c.font = "400 17px Fraunces, Georgia, serif";
    c.textAlign = "left";
    c.fillText("190", X(62) + 10, Y(1043));
    c.fillText("Ø 83", w / 2 + 10, Y(low) + 24);
    c.globalAlpha = 1;
  }

  // The name along the body, read upwards, one letter after the other. Always
  // the same font size, scaled by the transform: cheaper than a new size per frame.
  if (t > 2.3) {
    c.save();
    c.translate(X(R) + 34 * wide, Y(190) - lift);
    c.rotate(-Math.PI / 2);
    c.fillStyle = INK;
    c.textAlign = "left";
    c.textBaseline = "top";
    c.font = "500 100px Fraunces, Georgia, serif";
    nameOffsets ??= [..."ICARUS", ""].map((_, i) => c.measureText("ICARUS".slice(0, i)).width);
    // Sized to run from above the fins to just below the cone.
    const scale = (700 * s) / nameOffsets[6];
    c.scale(scale, scale);
    [..."ICARUS"].forEach((letter, i) => {
      c.globalAlpha = seg(t, 2.35 + i * 0.07, 2.65 + i * 0.07);
      c.fillText(letter, nameOffsets[i], 0);
    });
    c.restore();
  }
}

// Resolves when the overlay is gone, and fires "intro-end" on window for the
// other scripts: nothing heavy may run before that, or the drawing stutters.
// Runs on the real clock and never waits for the page: Ruben wants 4 seconds
// flat, whatever has or has not loaded by then.
export function playIntro() {
  return new Promise((resolve) => {
    const canvas = document.createElement("canvas");
    canvas.className = "intro-overlay";
    // Decoration only: the page underneath stays in the accessibility tree.
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    let over = false;
    // The page stays hidden while the rocket is drawn: its first paint takes
    // up to half a second, so it happens under the still picture instead.
    const showPage = () => document.documentElement.classList.remove("intro-pending");
    let start;
    let end;

    const finish = () => {
      over = true;
      window.removeEventListener("keydown", skip);
      showPage();
      canvas.remove();
      window.dispatchEvent(new Event("intro-end"));
      resolve();
    };
    // A click or a key press fades the whole thing out at once.
    function skip() {
      if (over) return;
      over = true;
      clearTimeout(end);
      canvas.style.pointerEvents = "none";
      showPage();
      canvas.classList.add("is-skipped");
      setTimeout(finish, 260);
    }
    const frame = () => {
      if (over) return;
      const t = ((performance.now() - start) / DURATION_MS) * END;
      if (t >= IGNITION) canvas.style.pointerEvents = "none";
      drawIntro(canvas, t);
      if (t >= DRAWN) showPage();
      requestAnimationFrame(frame);
    };

    canvas.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip);
    // The clock starts once the first picture is really on screen, so a slow
    // phone does not miss the beginning. The end is a timer, not a frame: it
    // also fires if the tab goes to the background meanwhile.
    drawIntro(canvas, 0);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (over) return;
      start = performance.now();
      end = setTimeout(finish, DURATION_MS);
      frame();
    }));
  });
}
