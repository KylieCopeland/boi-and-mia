const shopProducts = [
  {
    name: "Despicable Meow",
    price: 59,
    sale: 53.10,
    image: "assets/images/costume-minion.png",
    species: "cat",
    category: "pop"
  },
  {
    name: "Paw Vader",
    price: 69,
    sale: 59,
    image: "assets/images/costume-vader.png",
    species: "dog",
    category: "pop"
  }
];

const grid = document.getElementById("shopGrid");
const speciesFilter = document.getElementById("filterSpecies");
const categoryFilter = document.getElementById("filterCategory");

function productCard(p) {
  return `
    <div class="product-card">
      <img class="product-image" src="${p.image}" alt="${p.name}">
      
      <div class="product-body text-center">
        <h5>${p.name}</h5>

        <div class="product-price">
          <span class="old-price">$${p.price.toFixed(2)}</span>
          <span class="sale-price">$${p.sale.toFixed(2)}</span>
        </div>
      </div>

      <div class="product-footer text-center">
        <button 
          class="btn btn-outline-dark view-btn"
          data-name="${p.name}"
          data-price="${p.sale}">
          View options
        </button>
      </div>
    </div>
  `;
}

function renderShop() {
  grid.innerHTML = "";

  const filtered = shopProducts.filter(p => {
    return (!speciesFilter.value || p.species === speciesFilter.value) &&
           (!categoryFilter.value || p.category === categoryFilter.value);
  });

  filtered.forEach(p => {
    grid.innerHTML += productCard(p);
  });
}

// Filters
speciesFilter.addEventListener("change", renderShop);
categoryFilter.addEventListener("change", renderShop);

// Initial render
renderShop();


const modal = document.getElementById("productModal");
const modalTitle = document.getElementById("modalTitle");
const modalSpecies = document.getElementById("modalSpecies");
const modalSize = document.getElementById("modalSize");
const addToCartBtn = document.getElementById("addToCartBtn");
const closeModal = document.querySelector(".close-modal");

let selectedProduct = null;
let cart = [];

document.addEventListener("click", e => {
  if (e.target.classList.contains("view-btn")) {
    selectedProduct = {
      name: e.target.dataset.name,
      price: e.target.dataset.price
    };
    modalTitle.textContent = selectedProduct.name;
    modal.classList.add("show");
  }
});

closeModal.onclick = () => modal.classList.remove("show");

addToCartBtn.onclick = () => {
  cart.push({
    ...selectedProduct,
    species: modalSpecies.value,
    size: modalSize.value
  });

  modal.classList.remove("show");
  updateCartBadge();
};

function updateCartBadge() {
  document.querySelector("[data-cart-count]").textContent = cart.length;
}
