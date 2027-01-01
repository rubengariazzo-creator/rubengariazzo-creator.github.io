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
const DRAWN = 3.25; // nothing moves from here to IGNITION
const IGNITION = 3.55;
const LIFTOFF = 3.65;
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
  const zoom = seg(t, 1.9, 2.5);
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

  // Construction lines. Each one runs through two points and on to both edges
  // of the screen, whatever the camera shows, so none stops halfway.
  const faint = (1 - 0.3 * zoom) * (1 - seg(t, LIFTOFF, LIFTOFF + 0.4));
  const halfW = w / 2 / s + 5;
  const halfH = h / 2 / s + 5;
  const across = ([x0, y0], [x1, y1]) => {
    const dx = x1 - x0;
    const dy = y1 - y0;
    let from = -Infinity;
    let to = Infinity;
    for (const [d, lo, hi] of [[dx, -halfW - x0, halfW - x0], [dy, cy - halfH - y0, cy + halfH - y0]]) {
      if (Math.abs(d) < 1e-9) {
        if (lo > 0 || hi < 0) return null;
      } else {
        from = Math.max(from, Math.min(lo / d, hi / d));
        to = Math.min(to, Math.max(lo / d, hi / d));
      }
    }
    return from < to ? [[x0 + dx * from, y0 + dy * from], [x0 + dx * to, y0 + dy * to]] : null;
  };
  const guide = (p, q, t0, alpha = 0.42, time = 0.7) => {
    const pts = t > t0 && across(p, q);
    if (pts) line(pts, seg(t, t0, t0 + time), INK, 0.8, alpha * faint);
  };
  const ring = (y, radius, t0, alpha, time) =>
    line(Array.from({ length: 49 }, (_, i) =>
      [radius * Math.sin((i * Math.PI) / 24), y + radius * Math.cos((i * Math.PI) / 24)]),
    seg(t, t0, t0 + time), INK, 0.8, alpha * faint);

  guide([0, TIP], [0, BASE], 0);
  guide([-R, BASE], [R, BASE], 0.12);
  guide([R, TIP], [-R, TIP], 0.24);
  guide([R, BASE], [R, TIP], 0.3);
  guide([-R, TIP], [-R, BASE], 0.36);

  // The left half of the cone follows the right one a moment later, in the
  // yellow outline too.
  const late = (side) => (side < 0 ? 0.5 : 0);
  ring(BASE, R, 1.0, 0.4, 0.55);
  for (const g of [1, -1]) {
    const at = t - late(g);
    // How the compass centre is found: the chord from base to tip, and the
    // line square to it through its middle.
    guide([g * R, BASE], [0, TIP], 0.75 + late(g), 0.36, 0.55);
    guide([(g * R) / 2, BASE + CONE / 2], [-g * CENTRE, BASE], 0.9 + late(g), 0.3, 0.55);
    // The arc with its turning radius. It then grows both ways into the half
    // circle facing the rocket, and leaves straight for the edge of the screen.
    const sweep = seg(at, 0.55, 1.25);
    const angle = -0.3 + 1.25 * sweep;
    const compass = seg(at, 0.45, 0.6) * (1 - seg(at, 1.2, 1.4));
    line(arc(g, -0.3, 0.95), sweep, INK, 1.2, 0.85 * faint);
    const edge = -g * Math.max(halfW, CENTRE);
    for (const [a0, a1] of [[0.95, Math.PI / 2], [-0.3, -Math.PI / 2]]) {
      const half = arc(g, a0, a1);
      line([...half, [edge, half[60][1]]], seg(at, 1.2, 2.1), INK, 1.2, 0.85 * faint);
    }
    line([[-g * CENTRE, BASE], arc(g, angle, angle, 1)[0]], 1, ACCENT, 1, 0.8 * compass);
    dot(-g * CENTRE, BASE, 3, 0.9 * compass, true);
  }

  // Once the whole rocket is in view: centre of mass, centre of pressure, then
  // the fins with their root, tip, span, mid-span and every edge.
  guide([-R, MASS], [R, MASS], 2.25, 0.5, 0.45);
  ring(MASS, 17, 2.35, 0.9, 0.35);
  guide([R, PRESSURE], [-R, PRESSURE], 2.35, 0.5, 0.45);
  ring(PRESSURE, 17, 2.45, 0.9, 0.35);
  [130, 30, 0, -50].forEach((y, i) => guide([-R, y], [R, y], 2.3 + i * 0.05, 0.5, 0.45));
  for (const g of [1, -1]) {
    guide([g * 170, TIP], [g * 170, 0], 2.35, 0.5, 0.45);
    guide([g * 105.75, TIP], [g * 105.75, 0], 2.45, 0.25, 0.45);
    guide([g * R, 130], [g * 170, 30], 2.4, 0.55, 0.45);
    guide([g * R, 0], [g * 170, -50], 2.45, 0.55, 0.45);
  }
  ring(0, 170, 2.45, 0.5, 0.5);

  // The rocket.
  for (const g of [1, -1]) {
    line(arc(g, 0, TIP_ANGLE), seg(t - late(g), 1.3, 1.7), ACCENT, 2.2, 1, lift);
    line([[g * R, BASE], [g * R, 0]], seg(t, 2.15, 2.7), INK, 1.5, 1, lift);
    line(FIN.map(([x, y]) => [g * x, y]), seg(t, 2.65, 3.2), ACCENT, 1.8, 1, lift);
    dot(g * 26, BASE - 10, Math.max(0.8, 2.8 * s), seg(t, 1.8, 2), false, lift);
  }
  line([[-R, BASE], [R, BASE]], seg(t, 1.6, 1.95), ACCENT, 2, 1, lift);
  line([[-R, 0], [R, 0]], seg(t, 2.65, 2.9), INK, 1.5, 1, lift);
  line([[0, 130], [0, -50]], seg(t, 2.7, 3.1), ACCENT, 1.8, 1, lift);

  // The two dimensions of the drawing, shown for a moment.
  const dims = seg(t, 1.5, 1.75) * (1 - seg(t, 1.95, 2.15));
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

  // The name beside the rocket, clear of the fin-tip line, read upwards, one letter after the other. Always
  // the same font size, scaled by the transform: cheaper than a new size per frame.
  if (t > 2.5) {
    c.save();
    c.fillStyle = INK;
    c.textAlign = "left";
    c.textBaseline = "top";
    c.font = "500 100px Fraunces, Georgia, serif";
    nameOffsets ??= [..."ICARUS", ""].map((_, i) => c.measureText("ICARUS".slice(0, i)).width);
    // Sized to run from above the fins to just below the cone.
    const scale = (700 * s) / nameOffsets[6];
    // Kept inside the right edge on a narrow phone.
    c.translate(Math.min(X(170) + 16 * wide, Math.max(X(R) + 8, w - 100 * scale - 14)), Y(190) - lift);
    c.rotate(-Math.PI / 2);
    c.scale(scale, scale);
    [..."ICARUS"].forEach((letter, i) => {
      c.globalAlpha = seg(t, 2.55 + i * 0.07, 2.85 + i * 0.07);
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
