import type { Quality } from "./motion";

// A small 3D point cloud projected onto one 2D canvas. No shaders or WebGL context.
export function startStarField(canvas: HTMLCanvasElement, quality: Quality) {
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx || quality === "still") return () => {};
  const host = canvas.parentElement!;
  let width = 0, height = 0, ratio = 1, frame = 0, visible = false, last = 0, elapsed = 0;
  let pointerX = 0, pointerY = 0, slowFrames = 0, observations = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let count = quality === "full" ? 100 : quality === "mobile" ? 32 : 62;
  let frameInterval = quality === "mobile" ? 50 : 1000 / 30;
  let seed = 13;
  const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const points = Array.from({ length: count }, () => ({
    x: (random() - .5) * 2.3, y: (random() - .5) * 2.3, z: .25 + random() * 1.9,
    r: .35 + random() * .75, alpha: .14 + random() * .45,
  }));
  const resize = () => {
    width = host.clientWidth; height = host.clientHeight;
    ratio = Math.min(devicePixelRatio || 1, quality === "full" ? 1.5 : 1.25);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  const draw = (now: number) => {
    if (!visible || document.hidden) { frame = 0; return; }
    frame = 0;
    const delta = now - last;
    if (last) {
      elapsed += Math.min(delta, 100);
      // Degrade once when sustained delivered frame cadence is poor, not on one long task.
      observations++;
      if (delta > 85) slowFrames++;
      if (observations === 80 && slowFrames > 25) {
        count = Math.min(count, 24); frameInterval = 1000 / 15;
        canvas.dataset.adapted = "true";
      }
    }
    last = now;
    ctx.clearRect(0, 0, width, height);
    const angle = Math.sin(elapsed / 90000) * .025;
    for (let i = 0; i < count; i++) {
      const point = points[i];
      const x = point.x * Math.cos(angle) - point.z * Math.sin(angle);
      const z = point.z * Math.cos(angle) + point.x * Math.sin(angle);
      const perspective = 1.4 / (1.4 + z);
      const sx = width / 2 + x * width * perspective + pointerX * 7 * perspective;
      const sy = height / 2 + point.y * height * perspective + pointerY * 5 * perspective;
      ctx.beginPath();
      ctx.arc(sx, sy, point.r * perspective + .25, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(225,216,193,${point.alpha})`;
      ctx.fill();
    }
    if (!canvas.dataset.rendered) canvas.dataset.rendered = "true";
    // Sleep between useful frames instead of waking on every display refresh.
    timer = setTimeout(() => { frame = requestAnimationFrame(draw); }, Math.max(0, frameInterval - (performance.now() - now)));

  };
  const restart = () => {
    clearTimeout(timer); cancelAnimationFrame(frame); frame = 0; last = 0;
    if (visible && !document.hidden) frame = requestAnimationFrame(draw);
  };
  const pointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || quality === "mobile") return;
    const rect = host.getBoundingClientRect();
    pointerX = (event.clientX - rect.left) / width - .5;
    pointerY = (event.clientY - rect.top) / height - .5;
  };
  const resetPointer = () => { pointerX = 0; pointerY = 0; };
  const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; restart(); });
  const observer = new ResizeObserver(resize);
  resize(); observer.observe(host); intersection.observe(host);
  document.addEventListener("visibilitychange", restart);
  host.addEventListener("pointermove", pointer, { passive: true });
  host.addEventListener("pointerleave", resetPointer);
  return () => {
    clearTimeout(timer); cancelAnimationFrame(frame); intersection.disconnect(); observer.disconnect();
    document.removeEventListener("visibilitychange", restart);
    host.removeEventListener("pointermove", pointer); host.removeEventListener("pointerleave", resetPointer);
    ctx.clearRect(0, 0, width, height); delete canvas.dataset.rendered;
  };
}
