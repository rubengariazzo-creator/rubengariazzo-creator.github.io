// Fetches the rest of the site (same language) into the browser cache. While the
// opening sequence plays, only bare downloads (pages, 3D scripts): parsing pages
// and decoding images would make the drawing stutter, so they wait for its end.
// Then the other scripts, the images in the exact size
// this screen will ask for, then the 3D models on a wide screen only (4.7 MB is
// too much for a phone plan). Videos and PDFs stay on demand.
// Starts after the current page has loaded, and never on a data-saving or very
// slow connection. Every request is best effort.
const AT_ONCE = 5;
const MAX_PAGES = 40;

const langOf = (path) => (path.match(/^\/(en|zh)\//) || [])[1] || "fr";

async function inParallel(items, job) {
  const queue = [...items];
  await Promise.all(Array.from({ length: AT_ONCE }, async () => {
    while (queue.length) await job(queue.shift()).catch(() => {});
  }));
}

const fetchText = async (url) => {
  const response = await fetch(url, { priority: "low" });
  return response.ok ? response.text() : "";
};

// Copies the whole <picture>, so the browser picks the same format and size
// (WebP, width) as it will on the real page.
const loadImage = (img) => new Promise((resolve) => {
  img.removeAttribute("loading");
  img.setAttribute("fetchpriority", "low");
  const copy = document.importNode(img.closest("picture") || img, true);
  const target = copy.querySelector("img") || copy;
  if (target.complete) return resolve();
  target.onload = target.onerror = resolve;
});

export async function preloadSite(introEnd) {
  const net = navigator.connection;
  if (net && (net.saveData || /2g/.test(net.effectiveType || ""))) return;

  const lang = langOf(location.pathname);
  const pages = new Set([location.pathname]);
  const scripts = new Set(["/assets/app-dist/app.js"]);
  const images = new Map();
  const files = new Set(["/assets/fonts/fraunces-italic-latin.woff2"]);
  const models = new Set();

  const collect = (doc) => {
    const found = [];
    // Header and content only: the footer leads to pages nobody is about to open.
    doc.querySelectorAll('header a[href^="/"], main a[href^="/"]').forEach((a) => {
      const path = a.getAttribute("href").split(/[?#]/)[0];
      if (!path.endsWith("/") || langOf(path) !== lang || pages.has(path) || pages.size >= MAX_PAGES) return;
      pages.add(path);
      found.push(path);
    });
    return found;
  };

  let next = collect(document);
  await inParallel([...next, ...scripts], fetchText);
  await introEnd;

  // This page's below-the-fold images no longer wait for the scroll.
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = "eager"; });

  while (next.length) {
    const found = [];
    await inParallel(next, async (path) => {
      const doc = new DOMParser().parseFromString(await fetchText(path), "text/html");
      doc.querySelectorAll('script[src^="/"]').forEach((s) => scripts.add(s.getAttribute("src")));
      doc.querySelectorAll('img[src^="/"]').forEach((img) => images.set(img.getAttribute("src"), img));
      doc.querySelectorAll('video[poster^="/"]').forEach((v) => files.add(v.getAttribute("poster")));
      doc.querySelectorAll("[data-stl-src]").forEach((el) => models.add(el.dataset.stlSrc));
      found.push(...collect(doc));
    });
    next = found;
  }

  // app.js names the 3D chunks it loads later; their file names are hashed.
  await inParallel(scripts, async (src) => {
    const code = await fetchText(src);
    if (!src.endsWith("/app.js")) return;
    const chunks = new Set(code.match(/chunks\/[\w.-]+\.js/g));
    await Promise.all([...chunks].map((chunk) => fetchText(`/assets/app-dist/${chunk}`)));
  });
  await inParallel(files, fetchText);
  await inParallel(images.values(), loadImage);
  if (window.matchMedia("(min-width: 48.01rem)").matches) await inParallel(models, fetchText);
}
