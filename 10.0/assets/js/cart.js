let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, i) => {
    total += Number(item.price);

    cartItems.innerHTML += `
      <div class="d-flex justify-content-between align-items-center border-bottom py-3">
        <div>
          <strong>${item.name}</strong><br>
          ${item.species} — ${item.size}
        </div>
        <div>
          $${item.price}
          <button class="btn btn-sm btn-danger ms-3" onclick="removeItem(${i})">✕</button>
        </div>
      </div>
    `;
  });

  cartTotal.textContent = total.toFixed(2);
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

renderCart();
