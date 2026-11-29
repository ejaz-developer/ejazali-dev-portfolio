const HOLD_MS = 3200;

let timers: number[] = [];

/** Swap the live phrase; `data-live` drives the crossfade and marker draw in CSS. */
function init() {
  timers.forEach((id) => window.clearInterval(id));
  timers = [];

  document.querySelectorAll<HTMLElement>("[data-headline]").forEach((line) => {
    const phrases = Array.from(line.querySelectorAll<HTMLElement>("[data-headline-phrase]"));
    if (phrases.length < 2) return;

    let index = 0;
    timers.push(
      window.setInterval(() => {
        index = (index + 1) % phrases.length;
        phrases.forEach((phrase, i) => {
          phrase.toggleAttribute("data-live", i === index);
          phrase.setAttribute("aria-hidden", String(i !== index));
        });
      }, HOLD_MS),
    );
  });
}

init();
document.addEventListener("astro:page-load", init);

export {};
