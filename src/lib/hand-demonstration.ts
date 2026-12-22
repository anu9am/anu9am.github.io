const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll("[data-hand-demo]").forEach((figure) => {
  const poster = figure.querySelector("source");
  const button = figure.querySelector("button");
  if (!poster || !button) return;

  const showStill = (still: boolean) => {
    poster.media = still ? "all" : "not all";
    button.toggleAttribute("data-still", still);
    const label = still ? "Play hand demonstration" : "Show still image";
    button.setAttribute("aria-label", label);
    button.title = label;
  };

  showStill(reducedMotion.matches);
  button.hidden = false;
  button.addEventListener("click", () => showStill(!button.hasAttribute("data-still")));
  reducedMotion.addEventListener("change", () => showStill(reducedMotion.matches));
});
