const INTERACTIVE = "a, button, [data-card], [data-cursor-grow]";
const LERP = 0.2;

let dot: HTMLElement | null = null;
let ring: HTMLElement | null = null;
let targetX = 0;
let targetY = 0;
let x = 0;
let y = 0;
let frame = 0;

function canHover() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** The dot sits on the point; the ring trails it by easing toward the same point. */
function paint() {
  if (dot) dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
  if (ring) ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
}

function follow() {
  x += (targetX - x) * LERP;
  y += (targetY - y) * LERP;
  paint();
  frame =
    Math.abs(targetX - x) < 0.1 && Math.abs(targetY - y) < 0.1 ? 0 : requestAnimationFrame(follow);
}

function show(visible: boolean) {
  document.documentElement.classList.toggle("cursor-on", visible);
}

function onMove(event: PointerEvent) {
  if (event.pointerType === "touch") return;
  targetX = event.clientX;
  targetY = event.clientY;
  // Reduced motion: the ring stays on the point instead of trailing it.
  if (reducedMotion()) {
    x = targetX;
    y = targetY;
  }
  show(true);
  paint();
  if (!frame) frame = requestAnimationFrame(follow);
}

function onOver(event: PointerEvent) {
  const target = event.target as Element | null;
  ring?.toggleAttribute("data-active", Boolean(target?.closest?.(INTERACTIVE)));
}

function init() {
  dot = document.querySelector<HTMLElement>("[data-cursor-dot]");
  ring = document.querySelector<HTMLElement>("[data-cursor-ring]");
  if (!dot || !ring || !canHover()) return;
  document.documentElement.classList.add("cursor-custom");
  paint();
}

window.addEventListener("pointermove", onMove, { passive: true });
window.addEventListener("pointerdown", () => ring?.setAttribute("data-pressed", ""), {
  passive: true,
});
window.addEventListener("pointerup", () => ring?.removeAttribute("data-pressed"), {
  passive: true,
});
document.addEventListener("pointerover", onOver, { passive: true });
document.addEventListener("pointerleave", () => show(false));
document.addEventListener("pointerenter", () => show(true));

init();
document.addEventListener("astro:page-load", init);

export {};
