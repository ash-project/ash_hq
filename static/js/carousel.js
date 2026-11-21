// Previous and next buttons for a list that scrolls sideways (templates/components/carousel.html).
// Each scrolls the list by its width, and the list's scroll snapping lines up the first item in
// view. They're disabled at either end, and hidden while the whole list fits. Without this script
// they stay hidden, and the list still scrolls.
//
// Nothing is announced: the buttons only scroll. Screen readers read the whole list, and tabbing
// through its links scrolls each into view.

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

for (const carousel of document.querySelectorAll("[data-carousel]")) {
  const list = carousel.querySelector(":scope > ul");
  const nav = carousel.querySelector("[data-carousel-nav]");
  if (!list || !nav) continue;

  const previous = nav.querySelector("[data-carousel-previous]");
  const next = nav.querySelector("[data-carousel-next]");

  // aria-disabled rather than disabled, so a button keeps focus when it reaches the end
  const setDisabled = (button, disabled) => {
    if (disabled) button.setAttribute("aria-disabled", "true");
    else button.removeAttribute("aria-disabled");
  };

  // Within a pixel, as scroll positions can be fractional
  const update = () => {
    const end = list.scrollWidth - list.clientWidth;
    nav.hidden = end < 1;
    setDisabled(previous, list.scrollLeft < 1);
    setDisabled(next, list.scrollLeft > end - 1);
  };

  const step = (direction) => {
    list.scrollBy({
      left: direction * list.clientWidth,
      behavior: reduceMotion.matches ? "auto" : "smooth",
    });
  };

  previous.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  list.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(list);
  update();
}
