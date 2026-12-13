// Automatically show a new promotional banner every five seconds.
const slides = document.querySelectorAll(".promotion-slide");
const indicators = document.querySelectorAll(".slide-indicator");
const carousel = document.querySelector(".promotion-carousel");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let currentSlide = 0;
let timer;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    const active = i === currentSlide;
    slide.classList.toggle("active", active);
    slide.setAttribute("aria-hidden", String(!active));
    slide.inert = !active;
    indicators[i].classList.toggle("active", active);
  });
}

function startSlideshow() {
  clearInterval(timer);
  if (!reduceMotion.matches && !document.hidden &&
      !carousel.contains(document.activeElement)) {
    timer = setInterval(() => showSlide(currentSlide + 1), 5000);
  }
}

showSlide(0);
startSlideshow();

// Keep the active product link stable while using a keyboard.
carousel.addEventListener("focusin", () => clearInterval(timer));
carousel.addEventListener("focusout", event => {
  if (!carousel.contains(event.relatedTarget)) startSlideshow();
});
document.addEventListener("visibilitychange", startSlideshow);
reduceMotion.addEventListener("change", startSlideshow);

// The header search reuses the existing product list and search function.
document.getElementById("header-search").addEventListener("submit", event => {
  event.preventDefault();
  search.value = document.getElementById("quick-search").value;
  selectCategory("All");
  document.getElementById("products").scrollIntoView();
});
