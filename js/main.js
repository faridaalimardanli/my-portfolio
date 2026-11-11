document.querySelectorAll(".card-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const reveal = document.getElementById(trigger.getAttribute("aria-controls"));
    const isExpanded = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-expanded", String(!isExpanded));
    reveal.hidden = isExpanded;
  });
});

document.querySelectorAll(".project-carousel").forEach((carousel) => {
  const viewport = carousel.querySelector(".carousel-window");
  const slides = [...carousel.querySelectorAll(".project-slide")];
  const dots = [...carousel.querySelectorAll(".carousel-dot")];
  const count = carousel.querySelector(".carousel-count");
  const previous = carousel.querySelector('[data-direction="previous"]');
  const next = carousel.querySelector('[data-direction="next"]');
  let activeIndex = 0;

  const updateControls = () => {
    const slideWidth = slides[0].getBoundingClientRect().width;
    activeIndex = Math.max(0, Math.min(slides.length - 1, Math.round(viewport.scrollLeft / slideWidth)));
    count.textContent = `${activeIndex + 1} of ${slides.length}`;
    previous.disabled = activeIndex === 0;
    next.disabled = activeIndex === slides.length - 1;

    dots.forEach((dot, index) => {
      const current = index === activeIndex;
      dot.classList.toggle("is-current", current);
      if (current) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  };

  const goToSlide = (index) => {
    slides[index].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  previous.addEventListener("click", () => goToSlide(Math.max(0, activeIndex - 1)));
  next.addEventListener("click", () => goToSlide(Math.min(slides.length - 1, activeIndex + 1)));
  dots.forEach((dot, index) => dot.addEventListener("click", () => goToSlide(index)));
  viewport.addEventListener("scroll", updateControls, { passive: true });
  viewport.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" && activeIndex > 0) {
      event.preventDefault();
      goToSlide(activeIndex - 1);
    }
    if (event.key === "ArrowRight" && activeIndex < slides.length - 1) {
      event.preventDefault();
      goToSlide(activeIndex + 1);
    }
  });
  window.addEventListener("resize", updateControls);
  updateControls();
});