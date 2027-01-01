import { createRoot } from "react-dom/client";
import { createElement } from "react";

const ISLANDS = {
  "stl-viewer": () => import("./islands/StlViewer.jsx"),
};

// Starting a 3D scene freezes the page for up to a second, so it waits for the
// opening sequence (page-entrance.js). The delay covers that script failing.
const introDone = document.documentElement.classList.contains("intro-pending")
  ? new Promise((resolve) => {
      window.addEventListener("intro-end", resolve, { once: true });
      setTimeout(resolve, 8000);
    })
  : Promise.resolve();

document.querySelectorAll("[data-react-island]").forEach(async (el) => {
  const name = el.dataset.reactIsland;
  const load = ISLANDS[name];
  if (!load) return;
  try {
    await introDone;
    const { default: Island } = await load();
    const onReady = () => el.classList.add("is-ready");
    createRoot(el).render(createElement(Island, { ...el.dataset, onReady }));
  } catch (err) {
    // Progressive enhancement: a failed mount leaves the (empty) div in place,
    // never a broken page.
  }
});
