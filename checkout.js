const orderForm = document.getElementById("order-form");
const loginRequired = document.getElementById("login-required");
const orderItems = document.getElementById("order-items");

function renderOrder() {
  orderItems.innerHTML = "";
  cart.forEach(item => {
    const product = findProduct(item.id);
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `<img src="images/${product.image}" alt="">
      <div><h3>${product.name}</h3><p>Qty: ${item.quantity} · ${money(product.price * item.quantity)}</p></div>`;
    orderItems.appendChild(row);
  });

  const totals = cartTotals();
  document.getElementById("subtotal").textContent = money(totals.subtotal);
  document.getElementById("delivery").textContent = totals.delivery ? money(totals.delivery) : "Free";
  document.getElementById("total").textContent = money(totals.total);
  document.getElementById("empty-order").hidden = cart.length > 0;
  loginRequired.hidden = cart.length === 0 || isLoggedIn();
  orderForm.hidden = cart.length === 0 || !isLoggedIn();
}

orderForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!isLoggedIn() || cart.length === 0) return;

  const totals = cartTotals();
  const reference = "SL-" + Date.now().toString().slice(-6);
  document.getElementById("order-reference").textContent = "Reference: " + reference;
  document.getElementById("order-amount").textContent = "Order total: " + money(totals.total);
  clearCart();
  document.getElementById("checkout-layout").hidden = true;
  document.getElementById("order-success").hidden = false;
  // No order or address is transmitted or stored.
});

renderOrder();
