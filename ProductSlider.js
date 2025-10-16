class ProductSlider {
    constructor(containerId, config = {}) {
      // Default configuration
      this.config = {
        dataUrl: '',
        title: 'Products',
        itemsPerScroll: 3,
        scrollAmount: 300,
        ...config
      };
  
      // DOM elements
      this.container = document.getElementById(containerId);
      this.slider = null;
      this.prevBtn = null;
      this.nextBtn = null;
  
      // Initialize
      this.init();
    }
  
    async init() {
      this.renderContainer();
      await this.loadProducts();
      this.setupEventListeners();
    }
  
    renderContainer() {
      this.container.innerHTML = `
        <h2 class="slider-title">${this.config.title}</h2>
        <div class="product-slider">
          <div class="slider-track" id="sliderTrack"></div>
        </div>
        <button class="slider-btn prev-btn hidden" aria-label="Previous">
          &#10094;
        </button>
        <button class="slider-btn next-btn" aria-label="Next">
          &#10095;
        </button>
      `;
  
      this.slider = this.container.querySelector('.slider-track');
      this.prevBtn = this.container.querySelector('.prev-btn');
      this.nextBtn = this.container.querySelector('.next-btn');
    }
  
    async loadProducts() {
      try {
        const response = await fetch(this.config.dataUrl);
        const products = await response.json();
        this.renderProducts(products);
      } catch (error) {
        console.error('Error loading products:', error);
        this.slider.innerHTML = '<p class="error">Failed to load products</p>';
      }
    }
  
    renderProducts(products) {
      this.slider.innerHTML = products.map(product => `
        <div class="product-card" tabindex="0">
          <img class="product-image" 
               src="${product.image}" 
               alt="${product.alt || product.name}" 
               loading="lazy"
               onerror="this.src='https://via.placeholder.com/200x200?text=Product+Image'">
          <div class="product-info">
            <div class="product-name">${product.name}</div>
            <div class="product-price">${product.price}</div>
          </div>
        </div>
      `).join('');
    }
  
    setupEventListeners() {
      this.prevBtn.addEventListener('click', () => this.scroll(-1));
      this.nextBtn.addEventListener('click', () => this.scroll(1));
      this.slider.addEventListener('scroll', () => this.toggleButtons());
      window.addEventListener('resize', () => this.toggleButtons());
      this.toggleButtons(); // Initial check
    }
  
    scroll(direction) {
      const scrollAmount = this.config.scrollAmount * direction;
      this.slider.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  
    toggleButtons() {
      const scrollLeft = this.slider.scrollLeft;
      const maxScroll = this.slider.scrollWidth - this.slider.clientWidth;
      
      this.prevBtn.classList.toggle('hidden', scrollLeft <= 10);
      this.nextBtn.classList.toggle('hidden', scrollLeft >= maxScroll - 10);
    }
  }
  
  // Export for module usage
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ProductSlider;
  }