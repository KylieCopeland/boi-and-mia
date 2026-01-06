


let selectedProduct = null;
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const grid = document.getElementById("shopGrid");
const speciesFilter = document.getElementById("filterSpecies");
const categoryFilter = document.getElementById("filterCategory");

if (grid) {
  renderShop();

  speciesFilter.addEventListener("change", renderShop);
  categoryFilter.addEventListener("change", renderShop);
}

function renderShop() {
  if (!grid) return;

  grid.innerHTML = "";

  const filtered = products.filter(p => {
    return (!speciesFilter.value || p.species === speciesFilter.value) &&
           (!categoryFilter.value || p.category === categoryFilter.value);
  });

  filtered.forEach(p => {
    grid.innerHTML += productCard(p);
  });
}

if (grid && speciesFilter && categoryFilter) {
  renderShop();
  speciesFilter.addEventListener("change", renderShop);
  categoryFilter.addEventListener("change", renderShop);
}


const modal = document.getElementById("productModal");
const modalTitle = document.getElementById("modalTitle");
const modalSpecies = document.getElementById("modalSpecies");
const modalSize = document.getElementById("modalSize");
const addToCartBtn = document.getElementById("addToCartBtn");
const closeModal = document.querySelector(".close-modal");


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


document.addEventListener("click", e => {
  if (e.target.classList.contains("view-btn")) {
    const name = e.target.dataset.name;
    selectedProduct = shopProducts.find(p => p.name === name);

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

localStorage.setItem("cart", JSON.stringify(cart));

modal.classList.remove("show");
updateCartBadge();

};

function updateCartBadge() {
  const badge = document.querySelector("[data-cart-count]");
  if (!badge) return;
  badge.textContent = cart.length;
}


updateCartBadge();
