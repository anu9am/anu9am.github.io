const motion = matchMedia("(prefers-reduced-motion: reduce)");
const spacing = 4;
const size = 2;
const intervalMs = 100;
const changesPerSecond = 0.3;

function attachGrid(grid: HTMLElement) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;
  grid.append(canvas);

  let columns = 0;
  let count = 0;
  let visible = false;
  let timer: number | undefined;

  const paintDot = (index: number) => {
    const x = (index % columns) * spacing;
    const y = Math.floor(index / columns) * spacing;
    context.clearRect(x, y, size, size);
    context.globalAlpha = Math.random() * 0.3;
    context.fillRect(x, y, size, size);
  };

  const redraw = () => {
    const { clientWidth: width, clientHeight: height } = grid;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.scale(scale, scale);
    context.fillStyle = getComputedStyle(grid).color;
    columns = Math.floor(width / spacing);
    count = columns * Math.floor(height / spacing);
    for (let i = 0; i < count; i++) paintDot(i);
    grid.dataset.ready = "";
  };

  function updatePlayback() {
    window.clearInterval(timer);
    if (!visible || document.hidden || motion.matches) return;

    // Update only the dots that twinkle, preserving the rest of the canvas.
    timer = window.setInterval(() => {
      const updates = Math.round((count * changesPerSecond * intervalMs) / 1000);
      for (let i = 0; i < updates; i++) paintDot(Math.floor(Math.random() * count));
    }, intervalMs);
  }

  new ResizeObserver(redraw).observe(grid);
  new MutationObserver(redraw).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(grid);
  document.addEventListener("visibilitychange", updatePlayback);
  motion.addEventListener("change", updatePlayback);
}

document.querySelectorAll<HTMLElement>(".flickering-grid").forEach(attachGrid);
