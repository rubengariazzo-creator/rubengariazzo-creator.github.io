// Opening sequence, played once per session on whichever page is opened first.
// The Icarus nose cone is constructed the way an ogive is drawn: two large
// compass arcs, tangent to the body, meeting at the tip. The view then pulls
// back to the whole rocket, which waits on its mark until the page is ready and
// lifts off, opening the page behind it through an ogive-shaped hole.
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
const FIN = [[R, 130], [170, 30], [170, -50], [R, 0]];

const HOLD = 3.1; // the rocket waits here until the page is ready
const LIFTOFF = 3.25;
const END = 4.3;
const MAX_WAIT_MS = 8000;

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
  const top = seg(t, HOLD, LIFTOFF) * (tail + (full - tail) * rise ** 3);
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
  const faint = (1 - 0.62 * zoom) * (1 - seg(t, LIFTOFF, LIFTOFF + 0.4));
  const guide = (pts, t0) => line(pts, seg(t, t0, t0 + 0.75), INK, 0.8, 0.45 * faint);
  guide([[0, far], [0, -far]], 0);
  guide([[-far, BASE], [far, BASE]], 0.12);
  guide([[far, TIP], [-far, TIP]], 0.24);
  guide([[R, -far], [R, far]], 0.3);
  guide([[-R, far], [-R, -far]], 0.36);

  // The two compass arcs, each with its turning radius.
  const sweep = seg(t, 0.75, 1.75);
  const angle = -0.3 + 1.25 * sweep;
  const compass = seg(t, 0.65, 0.8) * (1 - seg(t, 1.7, 1.95));
  for (const g of [1, -1]) {
    line(arc(g, -0.3, 0.95), sweep, INK, 1.2, 0.85 * faint);
    line([[-g * CENTRE, BASE], arc(g, angle, angle, 1)[0]], 1, ACCENT, 1, 0.8 * compass);
    dot(-g * CENTRE, BASE, 3, 0.9 * compass, true);
  }

  // The rocket.
  for (const g of [1, -1]) {
    line(arc(g, 0, TIP_ANGLE), seg(t, 1.55, 2.05), ACCENT, 2.2, 1, lift);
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

  // The name along the body, read upwards, one letter after the other.
  if (t > 2.3) {
    c.save();
    c.translate(X(R) + 34 * wide, Y(190) - lift);
    c.rotate(-Math.PI / 2);
    c.fillStyle = INK;
    c.textAlign = "left";
    c.textBaseline = "top";
    c.font = "500 100px Fraunces, Georgia, serif";
    // Sized to run from above the fins to just below the cone.
    const size = (100 * 700 * s) / c.measureText("ICARUS").width;
    c.font = `500 ${size}px Fraunces, Georgia, serif`;
    [..."ICARUS"].forEach((letter, i) => {
      c.globalAlpha = seg(t, 2.35 + i * 0.07, 2.65 + i * 0.07);
      c.fillText(letter, c.measureText("ICARUS".slice(0, i)).width, 0);
    });
    c.restore();
  }
}

// Resolves at lift-off, so the page's own entrance plays while it is uncovered.
// `ready` is a promise: the rocket does not leave before it settles (or before
// MAX_WAIT_MS on a connection that never finishes).
export function playIntro(ready) {
  return new Promise((resolve) => {
    const canvas = document.createElement("canvas");
    canvas.className = "intro-overlay";
    // Decoration only: the page underneath stays in the accessibility tree.
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    let go = false;
    let over = false;
    let t = 0;
    let last = 0;

    const release = () => {
      window.removeEventListener("keydown", skip);
      canvas.style.pointerEvents = "none";
      resolve();
    };
    const finish = () => {
      over = true;
      canvas.remove();
      release();
    };
    // A click or a key press fades the whole thing out at once.
    function skip() {
      if (over) return;
      over = true;
      release();
      canvas.classList.add("is-skipped");
      setTimeout(() => canvas.remove(), 260);
    }
    const frame = (now) => {
      if (over) return;
      // Capped step: a busy moment while loading slows the drawing down
      // instead of making it jump.
      const step = last ? Math.min(0.07, (now - last) / 1000) : 0;
      last = now;
      const before = t;
      t += step;
      if (!go && t > HOLD) t = HOLD;
      if (before <= HOLD && t > HOLD) release();
      if (t >= END) return finish();
      drawIntro(canvas, t);
      requestAnimationFrame(frame);
    };

    Promise.race([ready, new Promise((r) => setTimeout(r, MAX_WAIT_MS))]).then(() => { go = true; });
    // Last resort if the animation loop stalls.
    setTimeout(() => { if (!over) finish(); }, MAX_WAIT_MS + 7000);
    canvas.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip);

    drawIntro(canvas, 0);
    document.documentElement.classList.remove("intro-pending");
    requestAnimationFrame(frame);
  });
}
