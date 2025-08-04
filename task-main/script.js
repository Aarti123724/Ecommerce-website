const products = [
  { id: 1, name: "Product 1", price: 199 },
  { id: 2, name: "Product 2", price: 299 },
  { id: 3, name: "Product 3", price: 399 },
  { id: 4, name: "Product 4", price: 549 },
  { id: 5, name: "Product 5", price: 749 },
  { id: 6, name: "Product 6", price: 899 },
  { id: 7, name: "Product 7", price: 599 },
  { id: 8, name: "Product 8", price: 799 },
];

let cart = {};

document.querySelectorAll(".add-to-cart").forEach((btn, index) => {
  btn.addEventListener("click", () => {
    const product = products[index];
    if (cart[product.id]) {
      cart[product.id].qty += 1;
    } else {
      cart[product.id] = { ...product, qty: 1 };
    }
    renderCart();
  });
});

function renderCart() {
  const cartItemsContainer = document.getElementById("cart-items");
  cartItemsContainer.innerHTML = "";
  let total = 0;

  Object.values(cart).forEach(item => {
    total += item.price * item.qty;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      ${item.name} - ₹${item.price} x ${item.qty}
      <div>
        <button onclick="changeQty(${item.id}, -1)">-</button>
        <button onclick="changeQty(${item.id}, 1)">+</button>
        <button onclick="removeItem(${item.id})">🗑️</button>
      </div>
    `;
    cartItemsContainer.appendChild(div);
  });

  document.getElementById("total").innerText = total;
}

function changeQty(id, delta) {
  if (cart[id]) {
    cart[id].qty += delta;
    if (cart[id].qty <= 0) {
      delete cart[id];
    }
    renderCart();
  }
}

function removeItem(id) {
  delete cart[id];
  renderCart();
}
