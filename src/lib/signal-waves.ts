import { CartPole, step } from "./cart-pole";

const turn = 2 * Math.PI;
const rippleDuration = 1.25;

type PointerSample = { x: number; y: number; time: number };
type Ripple = {
  origin: number;
  start: number;
  strength: number;
  contact?: { x: number; y: number };
};

// Sweep the whole mouse segment so a quick pass can't skip over the chassis.
function entryFraction(
  from: PointerSample,
  to: PointerSample,
  x: number,
  y: number,
  length: number,
) {
  const halfWidth = length / 2 + 3;
  const halfHeight = length * 0.21 + 3;
  if (Math.abs(from.x - x) <= halfWidth && Math.abs(from.y - y) <= halfHeight) return;

  let enter = 0,
    exit = 1;
  for (const [offset, delta, radius] of [
    [from.x - x, to.x - from.x, halfWidth],
    [from.y - y, to.y - from.y, halfHeight],
  ]) {
    if (delta === 0) {
      if (Math.abs(offset) > radius) return;
      continue;
    }
    const middle = -offset / delta;
    const span = radius / Math.abs(delta);
    enter = Math.max(enter, middle - span);
    exit = Math.min(exit, middle + span);
    if (enter > exit) return;
  }
  return enter;
}

function attachWaves(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  const hero = canvas.closest<HTMLElement>(".signal-hero");
  const identity = hero?.querySelector(".hero-identity");
  const title = identity?.querySelector("h1");
  if (!ctx || !hero || !identity || !title) return;

  const image = identity.querySelector("img");
  const kicker = hero.querySelector(".hero-kicker");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const compact = matchMedia("(max-width: 48rem)");
  const cart = new CartPole();
  let width = 0,
    height = 0,
    center = 0,
    amplitude = 0;
  let left = 0,
    right = 0,
    length = 0,
    travel = 0;
  let visible = false;
  let frame: number | undefined;
  let lastTime = 0,
    remainder = 0;
  let signal: string, guide: string, ink: string, accent: string, surface: string;
  const ripples: Ripple[] = [];
  let pointer: PointerSample | undefined;
  let lastHit = -Infinity;

  const cartX = () => {
    // A resize can shorten the track before the controller has time to respond.
    const limit = (right - left - length) / 2;
    return (left + right) / 2 + Math.max(-limit, Math.min(limit, cart.x * length));
  };

  const onPointerMove = (event: PointerEvent) => {
    if (frame === undefined || event.pointerType !== "mouse" || event.buttons || length <= 0) {
      pointer = undefined;
      return;
    }
    const bounds = canvas.getBoundingClientRect();
    const from = pointer;
    pointer = {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
      time: event.timeStamp,
    };
    if (!from || cart.time - lastHit < 0.36) return;

    const origin = cartX();
    const t = entryFraction(from, pointer, origin, center - length * 0.21, length);
    if (t === undefined) return;
    const dx = pointer.x - from.x;
    const dy = pointer.y - from.y;
    const contact = { x: from.x + t * dx, y: from.y + t * dy };
    // A vertical brush pushes away from the point of contact along the rail.
    const direction = Math.sign(Math.abs(dx) >= Math.abs(dy) * 0.3 ? dx : origin - contact.x);
    if (!direction) return;
    const speed = Math.hypot(dx, dy) / Math.max(8, pointer.time - from.time);
    const strength = 0.5 + 0.5 * Math.min(1, speed / 1.2);
    cart.push(direction * 6 * strength);
    lastHit = cart.time;
    ripples.push({ origin, start: cart.time, strength, contact });
  };

  const line = (x: number, y: number, endX: number, endY: number) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  };

  const disc = (x: number, y: number, radius: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, turn);
    ctx.fill();
  };

  const drawResponse = () => {
    // The envelope grows briefly, then decays smoothly into the cart's rail.
    const end = left + (right - left) * 0.22;
    const cycles = Math.max(3.7, Math.min(end / 118, 6.5));
    const phase = cart.time * 2.3;
    const span = Math.min(130, width * 0.14);
    const packets = ripples.map(({ origin, start, strength }) => {
      const age = cart.time - start;
      const radius = age * Math.max(380, width * 0.7);
      const height =
        length * 0.16 * strength * Math.min(1, age / 0.055) * (1 - age / rippleDuration) ** 2;
      return { origin, radius, height };
    });
    const position = cartX();
    const response = (x: number) => {
      const u = Math.min(1, x / end);
      const envelope = (0.8 + 1.5 * u) * (1 - u * u) ** 3;
      let y = center + amplitude * envelope * Math.sin(turn * cycles * u - phase);
      for (const packet of packets) {
        const d = (Math.abs(x - packet.origin) - packet.radius) / span;
        if (Math.abs(d) >= 1) continue;
        // Keep the rail beneath the wheels level as the two pulses travel out.
        const clearance = Math.min(1, Math.max(0, Math.abs(x - position) / length - 0.45) * 2);
        y += clearance * packet.height * (1 - d * d) ** 2 * Math.sin(turn * 1.5 * d);
      }
      return y;
    };

    ctx.lineWidth = 1;
    ctx.strokeStyle = guide;
    ctx.setLineDash([5, 6]);
    line(0, center, end, center);
    ctx.setLineDash([]);
    ctx.beginPath();
    const traceEnd = packets.length ? width : end;
    for (let x = 0; x < traceEnd; x += 1.5) ctx.lineTo(x, response(x));
    ctx.lineTo(traceEnd, response(traceEnd));
    if (traceEnd < width) ctx.lineTo(width, center);
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = signal;
    ctx.stroke();

    // Highlight a travelling sample without a jump at the start of the trace.
    const sample = (cart.time / 5 + 0.24) % 1;
    ctx.globalAlpha = Math.min(1, sample * 12, (1 - sample) * 8);
    disc(end * sample, response(end * sample), 3, accent);
    ctx.globalAlpha = 1;
  };

  const drawCart = () => {
    const x = cartX();
    const scale = length / 80;
    const wheelAngle = (cart.x * 80) / 9;

    // Rail ticks and an upright reference make small corrections legible.
    ctx.save();
    for (const { contact, start } of ripples) {
      const progress = (cart.time - start) / 0.32;
      if (!contact || progress >= 1) continue;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.8;
      ctx.globalAlpha = 0.8 * (1 - progress) ** 2;
      ctx.beginPath();
      ctx.arc(contact.x, contact.y, scale * (5 + 36 * progress), 0, turn);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.strokeStyle = guide;
    ctx.lineWidth = 1;
    for (let i = -10; i <= 10; i++) {
      const tick = (left + right) / 2 + (i * (right - left)) / 20;
      line(tick, center + 4, tick, center + (i % 5 ? 7 : 11));
    }
    ctx.translate(x, center);
    ctx.scale(scale, scale);
    ctx.lineCap = "round";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 5]);
    line(0, -32, 0, -119);
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(0, -30, 80, -Math.PI / 2 - 0.4, -Math.PI / 2 + 0.4);
    ctx.stroke();

    for (const offset of [-24, 24]) {
      disc(offset, -9, 9, ink);
      disc(offset, -9, 5.5, surface);
      disc(offset, -9, 2.5, ink);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.8;
      line(offset, -9, offset + 6 * Math.cos(wheelAngle), -9 + 6 * Math.sin(wheelAngle));
    }

    ctx.beginPath();
    ctx.roundRect(-40, -33, 80, 19, 5);
    ctx.fillStyle = ink;
    ctx.fill();
    ctx.strokeStyle = surface;
    ctx.lineWidth = 2;
    for (const start of [-31, 15]) line(start, -24, start + 16, -24);
    ctx.translate(0, -30);
    ctx.rotate(cart.angle);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.5;
    line(0, 0, 0, -80);
    disc(0, 0, 10, ink);
    disc(0, 0, 6.5, surface);
    disc(0, 0, 3.8, accent);
    ctx.globalAlpha = 0.14;
    disc(0, -80, 16, accent);
    ctx.globalAlpha = 1;
    disc(0, -80, 9.5, accent);
    disc(0, -80, 3.5, surface);
    ctx.restore();
  };

  const draw = () => {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    drawResponse();
    if (image && length > 0) drawCart();
  };

  const tick = (now: number) => {
    // Fixed physics steps keep the control loop stable across refresh rates.
    if (lastTime) remainder += Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    while (remainder >= step) {
      const disturbed = cart.advance(travel);
      if (disturbed && image && length > 0) {
        ripples.push({ origin: cartX(), start: cart.time, strength: 0.48 });
      }
      remainder -= step;
    }
    while (ripples.length && cart.time - ripples[0].start >= rippleDuration) ripples.shift();
    draw();
    frame = requestAnimationFrame(tick);
  };

  const updatePlayback = () => {
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
    pointer = undefined;
    lastTime = 0;
    if (visible && !document.hidden && !reducedMotion.matches) {
      frame = requestAnimationFrame(tick);
    } else {
      ripples.length = 0;
      draw();
    }
  };

  const resize = () => {
    pointer = undefined;
    ripples.length = 0;
    width = canvas.offsetWidth;
    height = canvas.offsetHeight;
    const bounds = canvas.getBoundingClientRect();
    const row = identity.getBoundingClientRect();
    const photo = image?.getBoundingClientRect();
    if (photo && compact.matches) {
      center = row.bottom - bounds.top + 70;
      left = width * 0.46;
      right = width * 0.94;
      amplitude = 28;
      length = Math.min(41, width * 0.114);
    } else if (photo) {
      center = photo.top + photo.height / 2 - bounds.top;
      left = title.getBoundingClientRect().right - bounds.left + 12;
      right = photo.left - bounds.left - 12;
      const headroom = center + bounds.top - (kicker?.getBoundingClientRect().bottom ?? row.top);
      length = Math.min(82, headroom * 0.58, (right - left) / 3.8);
      amplitude = Math.min(105, headroom * 0.8, height * 0.165);
    } else {
      center = height * 0.45;
      left = width * 0.75;
      right = width;
      amplitude = height * 0.14;
      length = 1;
    }
    travel = Math.min(1.85, Math.max(0.6, (right - left) / (2 * Math.max(1, length)) - 1.15));
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.scale(scale, scale);
    draw();
  };

  const readColors = () => {
    const style = getComputedStyle(canvas);
    const color = (key: string) => style.getPropertyValue(key).trim();
    signal = color("--signal");
    guide = color("--carrier");
    ink = color("--cart");
    accent = color("--pendulum");
    surface = color("--background");
    draw();
  };

  readColors();
  const observer = new ResizeObserver(resize);
  for (const element of [canvas, identity, title, kicker, image]) {
    if (element) observer.observe(element);
  }
  new MutationObserver(readColors).observe(document.documentElement, {
    attributeFilter: ["class"],
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(canvas);
  window.addEventListener("resize", resize);
  if (image) {
    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerleave", () => {
      pointer = undefined;
    });
  }
  document.addEventListener("visibilitychange", updatePlayback);
  reducedMotion.addEventListener("change", updatePlayback);
}

document.querySelectorAll<HTMLCanvasElement>(".signal-waves").forEach(attachWaves);
