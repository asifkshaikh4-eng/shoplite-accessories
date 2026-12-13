// Shared cart and demo session used by every page.
let cart = [];

try {
  const saved = JSON.parse(localStorage.getItem("shoplite-cart"));
  if (Array.isArray(saved)) {
    cart = saved.filter(item => item && products.some(product => product.id === item.id)
      && Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99);
  }
} catch (error) {
  cart = [];
}

function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function findProduct(id) {
  return products.find(product => product.id === id);
}

function saveCart() {
  try {
    localStorage.setItem("shoplite-cart", JSON.stringify(cart));
  } catch (error) {
    // Storage may be disabled in the browser.
  }
  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById("cart-count");
  if (badge) badge.textContent = count;
}

function addToCart(id, quantity = 1) {
  if (!findProduct(id) || !Number.isInteger(quantity) || quantity < 1) return false;
  const item = cart.find(item => item.id === id);
  if (item && item.quantity + quantity > 99) return false;
  if (item) {
    item.quantity += quantity;
  } else {
    cart.push({ id: id, quantity: Math.min(quantity, 99) });
  }
  saveCart();
  return true;
}

function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === id);
  if (!item) return;
  item.quantity = Math.min(99, item.quantity + amount);
  if (item.quantity <= 0) removeFromCart(id);
  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

function clearCart() {
  cart = [];
  saveCart();
}

function cartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + findProduct(item.id).price * item.quantity, 0);
  const delivery = subtotal > 0 && subtotal < 1000 ? 79 : 0;
  return { subtotal: subtotal, delivery: delivery, total: subtotal + delivery };
}

// This is a demo session flag, NOT secure authentication.
function isLoggedIn() {
  try {
    return sessionStorage.getItem("shoplite-demo-session") === "true";
  } catch (error) {
    return false;
  }
}

function setLoggedIn(value) {
  try {
    if (value) sessionStorage.setItem("shoplite-demo-session", "true");
    else sessionStorage.removeItem("shoplite-demo-session");
  } catch (error) {
    return false;
  }
  updateAccountLink();
  return true;
}

function updateAccountLink() {
  const link = document.getElementById("account-link");
  if (link) {
    link.textContent = isLoggedIn() ? "Profile" : "Login";
    link.href = isLoggedIn() ? "profile.html" : "login.html";
  }
}

// Editable sample details, shared by the profile and checkout pages.
const defaultDemoProfile = {
  name: "Demo Shopper",
  email: "demo@shoplite.example",
  phone: "",
  address: "123 Sample Street",
  city: "Pune",
  state: "Maharashtra",
  postal: "411001"
};

function getDemoProfile() {
  const profile = { ...defaultDemoProfile };
  try {
    const saved = JSON.parse(localStorage.getItem("shoplite-profile"));
    if (saved && typeof saved === "object") {
      Object.keys(profile).forEach(key => {
        if (typeof saved[key] === "string" && saved[key].length <= 160) {
          profile[key] = saved[key];
        }
      });
    }
  } catch (error) {
    // Use the sample details if browser storage is unavailable.
  }
  return profile;
}

function saveDemoProfile(profile) {
  try {
    localStorage.setItem("shoplite-profile", JSON.stringify(profile));
    return true;
  } catch (error) {
    return false;
  }
}

// Demo order history: only fictional product purchases, never passwords or addresses.
function getDemoOrders() {
  try {
    const orders = JSON.parse(localStorage.getItem("shoplite-orders"));
    return Array.isArray(orders) ? orders : [];
  } catch (error) {
    return [];
  }
}

function saveDemoOrder(order) {
  const orders = getDemoOrders();
  orders.unshift(order);
  try {
    localStorage.setItem("shoplite-orders", JSON.stringify(orders.slice(0, 25)));
    return true;
  } catch (error) {
    return false;
  }
}

updateCartCount();
updateAccountLink();

// Refresh a page restored from the browser back/forward cache.
window.addEventListener("pageshow", event => {
  if (event.persisted) window.location.reload();
});
