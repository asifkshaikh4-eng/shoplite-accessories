const orderForm = document.getElementById("order-form");
const loginRequired = document.getElementById("login-required");
const orderItems = document.getElementById("order-items");

function fillDeliveryDetails() {
  const profile = getDemoProfile();
  document.getElementById("customer-name").value = profile.name;
  document.getElementById("contact-email").value = profile.email;
  document.getElementById("contact-phone").value = profile.phone;
  document.getElementById("address").value = profile.address;
  document.getElementById("city").value = profile.city;
  document.getElementById("state").value = profile.state;
  document.getElementById("postal").value = profile.postal;
}

function renderOrder() {
  if (isLoggedIn()) fillDeliveryDetails();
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
  const order = {
    reference: reference,
    date: new Date().toISOString(),
    total: totals.total,
    items: cart.map(item => ({
      id: item.id,
      quantity: item.quantity,
      price: findProduct(item.id).price
    }))
  };
  const saved = saveDemoOrder(order);
  document.getElementById("order-storage-note").textContent = saved
    ? "Your demo order is saved in your profile on this browser."
    : "This browser could not save the demo order history.";
  clearCart();
  document.getElementById("checkout-layout").hidden = true;
  document.getElementById("order-success").hidden = false;
  // Only demo order details are stored locally. Nothing is transmitted.
});

renderOrder();
