// Motion adapted from the eeCanvasHdr routine at https://www.ee.iitb.ac.in/.
// Phase advances per display frame, including on high-refresh-rate screens.
const turn = 2 * Math.PI;

function attachWaves(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = matchMedia("(width > 48rem)");
  const hero = canvas.closest(".signal-hero");
  const image = hero?.querySelector(".hero-identity img");
  let center = 0;
  let width = 0;
  let height = 0;
  let phase = 0;
  let visible = false;
  let frame: number | undefined;
  let signal: string;
  let carrier: string;
  let marker: string;

  const draw = () => {
    if (!width || !height) return;
    const amplitude = height * 0.16;
    ctx.clearRect(0, 0, width, height);

    ctx.beginPath();
    ctx.lineWidth = 1;
    ctx.strokeStyle = carrier;
    for (let x = 0; x <= width; x++) {
      const angle = phase + 2 * turn * (x / width);
      ctx.lineTo(x, center + 0.4 * amplitude * Math.cos(angle));
    }
    ctx.stroke();

    // The main trace accumulates phase at each pixel, sweeping from 3 to 10 cycles.
    ctx.beginPath();
    ctx.lineWidth = 1.75;
    ctx.strokeStyle = signal;
    let angle = 0;
    for (let x = 0; x <= width; x++) {
      angle += ((3 + 7 * (x / width)) * turn) / width;
      ctx.lineTo(x, center + amplitude * Math.sin(angle + phase));
    }
    ctx.stroke();

    // The moving dots use the continuous integral of the same frequency sweep.
    const lead = (0.95 * phase * width) / turn;
    ctx.fillStyle = marker;
    for (let i = 0; i < 3; i++) {
      const x = (lead - 60 * i + 10 * width) % width;
      const t = x / width;
      const angle = turn * (3 * t + 3.5 * t * t);
      const y = center + amplitude * Math.sin(angle + phase);
      ctx.globalAlpha = i === 0 ? 1 : 0.4 - 0.15 * i;
      ctx.beginPath();
      ctx.arc(x, y, i === 0 ? 3.5 : 2, 0, turn);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const tick = () => {
    phase += 0.014;
    draw();
    frame = requestAnimationFrame(tick);
  };

  const updatePlayback = () => {
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
    if (visible && !document.hidden && !reducedMotion.matches) {
      frame = requestAnimationFrame(tick);
    }
  };

  const resize = () => {
    width = canvas.offsetWidth;
    height = canvas.offsetHeight;
    // Measure only on layout changes. Keep the mobile wave in its original position.
    center = height / 2;
    if (desktop.matches && image) {
      const bounds = image.getBoundingClientRect();
      center = bounds.top + bounds.height / 2 - canvas.getBoundingClientRect().top;
    }
    const scale = window.devicePixelRatio || 1;
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.scale(scale, scale);
    draw();
  };

  const readColors = () => {
    const style = getComputedStyle(canvas);
    signal = style.getPropertyValue("--signal").trim();
    carrier = style.getPropertyValue("--carrier").trim();
    marker = style.getPropertyValue("--marker").trim();
    draw();
  };

  readColors();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  if (image) {
    observer.observe(image);
    hero?.querySelectorAll(".hero-kicker, .hero-identity").forEach((el) => observer.observe(el));
  }
  new MutationObserver(readColors).observe(document.documentElement, {
    attributeFilter: ["class"],
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(canvas);
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", updatePlayback);
  reducedMotion.addEventListener("change", updatePlayback);
}

document.querySelectorAll<HTMLCanvasElement>(".signal-waves").forEach(attachWaves);
