import { animate, scroll, type AnimationPlaybackControls } from "motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const GLIDE_MIN_SECONDS = 0.45;
const GLIDE_MAX_SECONDS = 0.95;
const GLIDE_SECONDS_PER_PX = 1 / 1400;
const HERO_DRIFT_PX = 56;

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** The sticky header's resting height, read from `html { scroll-padding-top }`. */
function scrollOffset() {
  const padding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  return Number.isFinite(padding) ? padding : 88;
}

function hashTarget(hash: string) {
  return hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
}

function targetTop(el: HTMLElement) {
  return el.getBoundingClientRect().top + window.scrollY - scrollOffset();
}

let glide: AnimationPlaybackControls | null = null;

/** Ease the window to a scroll position instead of jumping. */
function glideTo(top: number) {
  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const target = Math.min(Math.max(top, 0), max);
  const start = window.scrollY;
  const distance = target - start;
  if (Math.abs(distance) < 2) return;

  glide?.stop();
  glide = animate(0, 1, {
    duration: Math.min(GLIDE_MAX_SECONDS, Math.max(GLIDE_MIN_SECONDS, Math.abs(distance) * GLIDE_SECONDS_PER_PX)),
    ease: EASE,
    // `instant` beats the global `scroll-behavior: smooth`, which would smooth
    // every frame of the glide and make it stutter.
    onUpdate: (progress) => window.scrollTo({ top: start + distance * progress, behavior: "instant" }),
  });
}

/** Glide to in-page anchors, then write the hash so Back returns the reader here. */
function onClick(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const anchor = (event.target as Element | null)?.closest?.("a[href]");
  if (!anchor) return;

  const url = new URL((anchor as HTMLAnchorElement).href, window.location.href);
  if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;

  const target = hashTarget(url.hash);
  if (!target) return;

  event.preventDefault();
  // Reduced motion keeps the browser's instant jump and its own history entry.
  if (reducedMotion()) return;
  glideTo(targetTop(target));

  // Re-clicking the same target should not pile up duplicate history entries.
  window.history[window.location.hash === url.hash ? "replaceState" : "pushState"](
    null,
    "",
    url.hash,
  );
}

/** Back and forward land on a hash: put the reader at that section. */
function onPopState() {
  if (reducedMotion()) return;
  const target = hashTarget(window.location.hash);
  if (target) glideTo(targetTop(target));
}

let stopHeroScroll: VoidFunction | null = null;

/** Hero content drifts and softens as the page scrolls past it. */
function initHeroScroll() {
  stopHeroScroll?.();
  stopHeroScroll = null;

  const content = document.querySelector<HTMLElement>("[data-hero-content]");
  if (!content || reducedMotion()) return;

  stopHeroScroll = scroll(
    animate(content, { y: [0, -HERO_DRIFT_PX], opacity: [1, 0.55] }, { ease: "linear" }),
    { target: content, offset: ["start start", "end start"] },
  );
}

document.addEventListener("click", onClick, true);
window.addEventListener("popstate", onPopState);
for (const type of ["wheel", "touchstart", "keydown"] as const) {
  window.addEventListener(type, () => glide?.stop(), { passive: true });
}

function init() {
  initHeroScroll();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

// Astro View Transitions: the hero is a new element after each navigation.
document.addEventListener("astro:page-load", init);
