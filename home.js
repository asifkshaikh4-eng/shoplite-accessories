// Each banner uses an existing product, so prices and links stay in sync.
const banners = [
  {
    productId: 1, label: "EVERYDAY AUDIO", title: "Good tech. Better days.",
    description: "Discover immersive sound and comfortable headphones for every part of your day.",
    button: "Shop headphones", theme: "audio"
  },
  {
    productId: 3, label: "POWER ON THE GO", title: "Stay charged. Go further.",
    description: "Keep your everyday devices powered wherever life takes you.",
    button: "Shop power bank", theme: "charging"
  },
  {
    productId: 5, label: "MADE FOR EVERY DAY", title: "A little extra protection.",
    description: "Give your phone a fresh look with practical, soft-touch protection.",
    button: "Shop phone case", theme: "accessories"
  }
];

let currentSlide = 0;
let slideTimer;
let autoPlay = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hero = document.querySelector(".hero-carousel");
const pauseButton = document.getElementById("pause-slides");
const dots = document.querySelectorAll(".carousel-dot");

function showSlide(index) {
  currentSlide = (index + banners.length) % banners.length;
  const banner = banners[currentSlide];
  const product = findProduct(banner.productId);

  hero.dataset.theme = banner.theme;
  document.getElementById("hero-eyebrow").textContent = banner.label;
  document.getElementById("hero-title").textContent = banner.title;
  document.getElementById("hero-description").textContent = banner.description;
  const link = document.getElementById("hero-link");
  link.textContent = banner.button + " →";
  link.href = "product.html?id=" + product.id;
  const imageLink = document.getElementById("hero-product");
  imageLink.href = link.href;
  imageLink.setAttribute("aria-label", "View " + product.name + " product");
  document.getElementById("hero-image").src = "images/" + product.image;
  document.getElementById("hero-image").alt = product.name;
  document.getElementById("hero-product-name").textContent = product.name;
  document.getElementById("hero-price").textContent = money(product.price);

  dots.forEach((dot, i) => {
    const active = i === currentSlide;
    dot.classList.toggle("active", active);
    dot.setAttribute("aria-pressed", String(active));
  });
}

// Restart the timer after using any carousel control.
function restartTimer() {
  clearInterval(slideTimer);
  if (autoPlay) slideTimer = setInterval(() => showSlide(currentSlide + 1), 6500);
  pauseButton.textContent = autoPlay ? "Pause" : "Play";
  pauseButton.setAttribute("aria-label", autoPlay ? "Pause slideshow" : "Play slideshow");
}

function pauseForInteraction() {
  autoPlay = false;
  restartTimer();
}

document.getElementById("previous-slide").addEventListener("click", () => {
  pauseForInteraction();
  showSlide(currentSlide - 1);
});
document.getElementById("next-slide").addEventListener("click", () => {
  pauseForInteraction();
  showSlide(currentSlide + 1);
});
dots.forEach(dot => {
  dot.addEventListener("click", () => {
    pauseForInteraction();
    showSlide(Number(dot.dataset.slide));
  });
});
pauseButton.addEventListener("click", () => {
  autoPlay = !autoPlay;
  restartTimer();
});

// Don't change a banner while someone is reading or using its links.
hero.addEventListener("mouseenter", () => clearInterval(slideTimer));
hero.addEventListener("mouseleave", restartTimer);
hero.addEventListener("focusin", () => clearInterval(slideTimer));
hero.addEventListener("focusout", event => {
  if (!hero.contains(event.relatedTarget)) restartTimer();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) clearInterval(slideTimer);
  else restartTimer();
});

showSlide(0);
restartTimer();
