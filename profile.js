const profileContent = document.getElementById("profile-content");
const profileLogin = document.getElementById("profile-login");
const orderHistory = document.getElementById("order-history");
const profileForm = document.getElementById("profile-form");
const profileEditor = document.getElementById("edit-profile");
const profileMessage = document.getElementById("profile-message");
const formMessage = document.getElementById("profile-form-message");

function renderProfileDetails() {
  const profile = getDemoProfile();
  document.getElementById("profile-welcome").textContent = "Welcome, " + profile.name + ".";
  document.getElementById("profile-display-name").textContent = profile.name;
  document.getElementById("profile-display-email").textContent = profile.email;
  document.getElementById("profile-avatar").textContent = profile.name.trim()
    .split(/\s+/).slice(0, 2).map(word => word[0] || "").join("").toUpperCase();
  document.getElementById("profile-name").textContent = profile.name;
  document.getElementById("profile-email").textContent = profile.email;
  document.getElementById("profile-phone").textContent = profile.phone || "Not added";
  document.getElementById("delivery-name").textContent = profile.name;
  document.getElementById("delivery-street").textContent = profile.address;
  document.getElementById("delivery-city").textContent =
    profile.city + ", " + profile.state + " " + profile.postal;
}

function fillProfileForm(profile) {
  Object.keys(defaultDemoProfile).forEach(key => {
    profileForm.elements.namedItem(key).value = profile[key];
  });
}

function openProfileEditor(field = "name") {
  if (!isLoggedIn()) return;
  fillProfileForm(getDemoProfile());
  profileMessage.textContent = "";
  formMessage.textContent = "";
  profileEditor.hidden = false;
  profileEditor.scrollIntoView({ block: "start" });
  profileForm.elements.namedItem(field).focus({ preventScroll: true });
}

function closeProfileEditor() {
  profileEditor.hidden = true;
  document.getElementById("edit-profile-button").focus();
}

document.getElementById("edit-profile-button").addEventListener("click", () => openProfileEditor());
document.getElementById("edit-address-button").addEventListener("click", () => openProfileEditor("address"));
document.getElementById("cancel-profile").addEventListener("click", closeProfileEditor);
document.getElementById("reset-profile-form").addEventListener("click", () => {
  fillProfileForm(defaultDemoProfile);
  formMessage.textContent = "Sample defaults loaded. Save changes to apply them.";
});

profileForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!isLoggedIn()) return;

  const profile = {};
  Object.keys(defaultDemoProfile).forEach(key => {
    profile[key] = profileForm.elements.namedItem(key).value.trim();
  });

  if (Object.keys(profile).some(key => key !== "phone" && !profile[key])) {
    formMessage.textContent = "Please complete all required fields.";
    return;
  }

  if (!saveDemoProfile(profile)) {
    formMessage.textContent = "Could not save details. Please check browser storage.";
    return;
  }

  renderProfileDetails();
  closeProfileEditor();
  profileMessage.textContent = "Profile updated successfully.";
});

function renderProfile() {
  const signedIn = isLoggedIn();
  profileContent.hidden = !signedIn;
  profileLogin.hidden = signedIn;
  if (!signedIn) return;
  renderProfileDetails();
  document.getElementById("return-checkout").hidden =
    new URLSearchParams(window.location.search).get("next") !== "checkout";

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
if (isLoggedIn() && window.location.hash === "#edit-profile") {
  openProfileEditor("address");
}
