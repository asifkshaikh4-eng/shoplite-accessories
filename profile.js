const profileContent = document.getElementById("profile-content");
const profileLogin = document.getElementById("profile-login");
const orderHistory = document.getElementById("order-history");

function renderProfile() {
  const signedIn = isLoggedIn();
  profileContent.hidden = !signedIn;
  profileLogin.hidden = signedIn;
  if (!signedIn) return;

  const orders = getDemoOrders().filter(order => order && Array.isArray(order.items)
    && typeof order.reference === "string" && typeof order.date === "string"
    && Number.isFinite(order.total) && order.total >= 0);

  document.getElementById("order-count").textContent = orders.length;
  document.getElementById("profile-cart-count").textContent =
    cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("profile-spend").textContent =
    money(orders.reduce((sum, order) => sum + order.total, 0));

  orderHistory.innerHTML = "";
  if (orders.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No demo orders yet. Place an order to see it here.";
    orderHistory.appendChild(empty);
    return;
  }

  orders.forEach(order => {
    const card = document.createElement("article");
    card.className = "history-card";
    const heading = document.createElement("h3");
    heading.textContent = order.reference;
    const date = document.createElement("p");
    date.className = "small-note";
    date.textContent = new Date(order.date).toLocaleDateString("en-IN");
    const status = document.createElement("span");
    status.className = "order-status";
    status.textContent = "Demo confirmed";
    const header = document.createElement("div");
    header.className = "history-header";
    const title = document.createElement("div");
    title.append(heading, date);
    header.append(title, status);
    card.appendChild(header);

    order.items.forEach(item => {
      if (!item || !Number.isInteger(item.quantity) || item.quantity < 1
        || !Number.isFinite(item.price)) return;
      const product = findProduct(item.id);
      if (!product) return;

      const row = document.createElement("a");
      row.className = "history-item";
      row.href = "product.html?id=" + product.id;
      const image = document.createElement("img");
      image.src = "images/" + product.image;
      image.alt = "";
      const name = document.createElement("span");
      name.textContent = product.name + " × " + item.quantity;
      const price = document.createElement("strong");
      price.textContent = money(item.price * item.quantity);
      row.append(image, name, price);
      card.appendChild(row);
    });
    const total = document.createElement("p");
    total.className = "history-total";
    total.textContent = "Order total: " + money(order.total);
    card.appendChild(total);
    orderHistory.appendChild(card);
  });
}

document.getElementById("logout").addEventListener("click", () => {
  setLoggedIn(false);
  window.location.href = "login.html";
});

renderProfile();
