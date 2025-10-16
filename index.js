const slides = document.querySelector(".slides");
const dotsContainer = document.getElementById("dots");
const slider = document.getElementById("slider");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

const slideCount = document.querySelectorAll(".slide").length;
let index = 0;
let interval;

function createDots() {
  for (let i = 0; i < slideCount; i++) {
    const dot = document.createElement("span");
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
  updateDots();
}

function updateDots() {
  const dots = dotsContainer.children;
  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.toggle("active", i === index);
  }
}

function goToSlide(i, animated = true) {
  if (!animated) {
    slides.style.transition = "none";
  } else {
    slides.style.transition = "transform 0.2s ease-in-out";
  }
  index = i;
  slides.style.transform = `translateX(-${index * 100}%)`;
  updateDots();
}

function nextSlide() {
  if (index < slideCount - 1) {
    goToSlide(index + 1);
  } else {
    goToSlide(0, false); // instantly jump to first without animation
  }
}

function prevSlide() {
  if (index > 0) {
    goToSlide(index - 1);
  }
}

function startAutoSlide() {
  interval = setInterval(nextSlide, 3000);
}

function stopAutoSlide() {
  clearInterval(interval);
}

createDots();
goToSlide(0);
startAutoSlide();

nextBtn.addEventListener("click", () => {
  nextSlide();
  stopAutoSlide();
  startAutoSlide();
});

prevBtn.addEventListener("click", () => {
  prevSlide();
  stopAutoSlide();
  startAutoSlide();
});

slider.addEventListener("mouseenter", stopAutoSlide);
slider.addEventListener("mouseleave", startAutoSlide);

// product slider js

class ImageSlider {
  constructor(containerId, config = {}) {
    this.container = document.getElementById(containerId);
    this.config = {
      title: "Image Slider",
      dataUrl: "",
      ...config,
    };
    this.track = null;
    this.prevBtn = null;
    this.nextBtn = null;

    this.init();
  }

  async init() {
    this.renderStructure();
    await this.loadData();
    this.setupEvents();
  }

  renderStructure() {
    this.container.classList.add("slider-container");
    this.container.innerHTML = `
<div class="slider-title">${this.config.title}</div>
<div class="slider-viewport">
  <div class="slider-track" id="sliderTrack"></div>
  <button class="slider-btn prev-btn hidden" id="prevBtn">&#10094;</button>
  <button class="slider-btn next-btn" id="nextBtn">&#10095;</button>
</div>
`;

    this.track = this.container.querySelector(".slider-track");
    this.prevBtn = this.container.querySelector("#prevBtn");
    this.nextBtn = this.container.querySelector("#nextBtn");
  }

  async loadData() {
    try {
      const res = await fetch(this.config.dataUrl);
      const products = await res.json();
      this.renderItems(products);
    } catch (err) {
      console.error("Failed to load products:", err);
      this.track.innerHTML = `<p>Failed to load products.</p>`;
    }
  }

  renderItems(products) {
    this.track.innerHTML = products
      .map(
        (p) => `
<div class="product-card">
  <img src="${p.image}" alt="${p.name}">
  <div class="product-name">${p.name}</div>
  <div class="product-price">${p.price}</div>
</div>
`
      )
      .join("");
    this.updateButtons();
  }

  setupEvents() {
    this.prevBtn.addEventListener("click", () => this.scroll(-1));
    this.nextBtn.addEventListener("click", () => this.scroll(1));
    this.track.addEventListener("scroll", () => this.updateButtons());
    window.addEventListener("resize", () => this.updateButtons());
  }

  scroll(direction) {
    const scrollAmount = 180 * direction;
    this.track.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  }

  updateButtons() {
    const scrollLeft = this.track.scrollLeft;
    const maxScroll = this.track.scrollWidth - this.track.clientWidth;
    this.prevBtn.classList.toggle("hidden", scrollLeft < 10);
    this.nextBtn.classList.toggle("hidden", scrollLeft >= maxScroll - 10);
  }
}

new ImageSlider("electronicsSlider", {
  title: "Best of Electronics",
  dataUrl: "./productData.json", // Replace with your API or local JSON path
});
new ImageSlider("electronicsSlider2", {
  title: "Best Phones",
  dataUrl: "./phoneData.json", // Replace with your API or local JSON path
});
new ImageSlider("electronicsSlider3", {
  title: "Trending deals",
  dataUrl: "./trending.json", // Replace with your API or local JSON path
});
