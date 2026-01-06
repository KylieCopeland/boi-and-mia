// Load header safely
fetch('components/header.html')
  .then(res => res.text())
  .then(data => {
    const header = document.getElementById('header');
    if (!header) return;

    header.innerHTML = data;

    const hamburger = document.getElementById("hamburger");
    const navLinks = document.querySelector(".nav-links");

    if (hamburger && navLinks) {
      hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("show");
      });
    }
  });

document.addEventListener('DOMContentLoaded', () => {

  const featuredContainer = document.getElementById("featured-products");
  const swiperEl = document.querySelector(".swiper");

  // If this page doesn't have featured products, stop here
  if (!featuredContainer || !swiperEl) return;

  const featuredProducts = [
    {
      name: "Despicable Meow",
      sku: "MINION-001",
      price: 59,
      sale: 53.10,
      image: "assets/images/costume-minion.png"
    },
    {
      name: "Paw Vader",
      sku: "VADER-001",
      price: 69,
      sale: 59,
      image: "assets/images/costume-vader.png"
    }
  ];

  featuredProducts.forEach(p => {
    featuredContainer.innerHTML += `
      <div class="swiper-slide">
        <div class="product-card">
          <div class="badge bg-dark text-white sale-badge">Sale</div>
          <img class="product-image" src="${p.image}" alt="${p.name}">
          <div class="product-body text-center">
            <h5 class="product-title">${p.name}</h5>
            <div class="product-rating text-warning mb-2">★★★★★</div>
            <div class="product-price">
              <span class="old-price">$${p.price}</span>
              <span class="sale-price">$${p.sale}</span>
            </div>
          </div>
          <div class="product-footer text-center">
            <button class="btn btn-outline-dark view-options">View options</button>
          </div>
        </div>
      </div>
    `;
  });

  new Swiper('.swiper', {
    slidesPerView: 3,
    spaceBetween: 20,
    loop: false,
    grabCursor: true,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev'
    },
    pagination: { el: '.swiper-pagination', clickable: true },
    breakpoints: {
      0: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      992: { slidesPerView: 3 }
    }
  });

});
