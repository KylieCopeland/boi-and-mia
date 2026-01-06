fetch('components/header.html')
  .then(res => res.text())
  .then(data => {
    document.getElementById('header').innerHTML = data;

    const hamburger = document.getElementById("hamburger");
    const navLinks = document.querySelector(".nav-links");

    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("show");
    });
  });


document.addEventListener('DOMContentLoaded', () => {

  const products = [
    {
      name: "The Doggy Depp",
      price: 89,
      image: "assets/images/doggy.png"
    },
    {
      name: "The Pup Fiction",
      price: 89,
      image: "assets/images/pup.png"
    },
    {
      name: "The Meow Girl",
      price: 89,
      image: "assets/images/meow.png"
    }
  ];

  const container = document.getElementById("featured-products");

  products.forEach(p => {
    container.innerHTML += `
      <div class="swiper-slide">
        <div class="card product-item">
          <img src="${p.image}" class="card-img-top">
          <div class="card-body text-center">
            <h5>${p.name}</h5>
            <p>$${p.price}</p>
            <button class="btn btn-dark">View</button>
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

const products = [
  {
    name: "Despicable Meow",
    sku: "MINION-001",
    price: 59,
    sale: 53.10,
    image: "assets/images/costume-minion.png"
  }
  // add more
];

const container = document.getElementById("featured-products");

products.forEach(p => {
  container.innerHTML += `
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
