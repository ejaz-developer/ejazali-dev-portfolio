import { animate, inView } from "motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const SELECTOR = "[data-reveal]";

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Delay in ms: explicit data-reveal-delay, else auto-stagger siblings. */
function revealDelay(el: HTMLElement): number {
  const explicit = el.getAttribute("data-reveal-delay");
  if (explicit) return Number(explicit) || 0;

  const stagger = Number(el.getAttribute("data-reveal-stagger")) || 80;
  const siblings = el.parentElement
    ? Array.from(el.parentElement.children).filter((c) => c.hasAttribute("data-reveal"))
    : [];
  const index = siblings.indexOf(el);
  return (index < 0 ? 0 : index) * stagger;
}

function reveal(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
    if (el.classList.contains("is-visible")) return;

    inView(
      el,
      () => {
        if (el.classList.contains("is-visible")) return;
        el.classList.add("is-visible");

        if (reducedMotion()) return;
        animate(el, { opacity: [0, 1], y: [16, 0] }, { duration: 0.5, ease: EASE, delay: revealDelay(el) / 1000 });
      },
      { amount: 0.15 },
    );
  });
}

function init() {
  reveal();
  // Astro View Transitions: re-run after each client-side navigation.
  document.addEventListener("astro:page-load", () => reveal());
  document.addEventListener("astro:after-swap", () => reveal());
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
