import { animate } from "motion";

const MAX_TILT_DEG = 6;
const SPRING = { type: "spring", stiffness: 320, damping: 26 } as const;

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Cards lean toward the pointer and carry a spotlight at it. The tilt is a
 * Motion spring; the spotlight is CSS fed by two custom properties, so it still
 * responds when reduced motion switches the lean off.
 */
function bindCard(card: HTMLElement) {
  if (card.dataset.cardBound) return;
  card.dataset.cardBound = "";

  const tilt = !reducedMotion();

  card.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;

    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.setProperty("--card-x", `${x}px`);
    card.style.setProperty("--card-y", `${y}px`);

    if (!tilt) return;
    animate(
      card,
      {
        transformPerspective: 900,
        rotateX: (0.5 - y / rect.height) * MAX_TILT_DEG,
        rotateY: (x / rect.width - 0.5) * MAX_TILT_DEG,
        scale: 1.01,
      },
      SPRING,
    );
  });

  card.addEventListener("pointerleave", () => {
    card.style.removeProperty("--card-x");
    card.style.removeProperty("--card-y");
    if (!tilt) return;
    animate(card, { rotateX: 0, rotateY: 0, scale: 1 }, SPRING);
  });
}

function init() {
  if (!window.matchMedia("(hover: hover)").matches) return;
  document.querySelectorAll<HTMLElement>("[data-card]").forEach(bindCard);
}

init();
document.addEventListener("astro:page-load", init);
