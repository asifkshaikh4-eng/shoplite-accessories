const products = [
  { id: 1, name: "Studio Wireless", category: "Audio", price: 2499, image: "headphones.jpg", description: "Comfortable over-ear headphones." },
  { id: 2, name: "Pocket Buds", category: "Audio", price: 1499, image: "earbuds.jpg", description: "Compact earbuds and charging case." },
  { id: 3, name: "Power Go", category: "Charging", price: 1299, image: "power-bank.jpg", description: "A slim everyday power bank." },
  { id: 4, name: "Dual Wall Charger", category: "Charging", price: 699, image: "wall-charger.jpg", description: "Compact two-port wall adapter." },
  { id: 5, name: "Soft Touch Case", category: "Accessories", price: 499, image: "phone-case.jpg", description: "A protective sage-green phone case." },
  { id: 6, name: "Braided USB-C", category: "Charging", price: 349, image: "usb-cable.jpg", description: "Durable one-metre charging cable." }
];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const search = document.getElementById("search");
const sort = document.getElementById("sort");
const message = document.getElementById("message");
let activeCategory = "All";
let cart = [];

// Load the cart saved in this browser.
try {
  cart = JSON.parse(localStorage.getItem("shoplite-cart")) || [];
  if (!Array.isArray(cart)) cart = [];
  cart = cart.filter(item => products.some(product => product.id === item.id)
    && Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99);
} catch (error) {
  cart = [];
}

function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function saveCart() {
  try {
    localStorage.setItem("shoplite-cart", JSON.stringify(cart));
  } catch (error) {
    // Shopping still works if browser storage is unavailable.
  }
}

function renderProducts() {
  const term = search.value.trim().toLowerCase();
  let visible = products.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = (product.name + " " + product.category + " " + product.description).toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  if (sort.value === "low") visible.sort((a, b) => a.price - b.price);
  if (sort.value === "high") visible.sort((a, b) => b.price - a.price);

  document.getElementById("product-count").textContent = visible.length + " products";
  productList.innerHTML = "";

  if (visible.length === 0) {
    productList.innerHTML = '<p class="empty">No products match your search.</p>';
    return;
  }

  visible.forEach(product => {
    const card = document.createElement("article");
    card.className = "product";
    card.innerHTML = `
      <img src="images/${product.image}" alt="${product.name}" loading="lazy">
      <div class="product-info">
        <p class="category">${product.category}</p>
        <h3>${product.name}</h3>
        <p class="description">${product.description}</p>
        <div class="product-bottom">
          <span class="price">${money(product.price)}</span>
          <button type="button" class="add-button" data-id="${product.id}" aria-label="Add ${product.name} to bag">+ Add</button>
        </div>
      </div>`;
    productList.appendChild(card);
  });
}

function addToCart(id) {
  const item = cart.find(item => item.id === id);
  if (!item) {
    cart.push({ id: id, quantity: 1 });
  } else if (item.quantity < 99) {
    item.quantity++;
  } else {
    message.textContent = "Maximum quantity reached.";
    return;
  }
  message.textContent = "Added to your bag.";
  updateCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === id);
  if (!item) return;
  item.quantity = Math.min(99, item.quantity + amount);
  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== id);
  }
  message.textContent = "";
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let subtotal = 0;
  let count = 0;

  cart.forEach(item => {
    const product = products.find(product => product.id === item.id);
    subtotal += product.price * item.quantity;
    count += item.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="images/${product.image}" alt="">
      <div>
        <h3>${product.name}</h3>
        <p>${money(product.price * item.quantity)}</p>
        <div class="quantity">
          <button data-action="minus" data-id="${item.id}" aria-label="Decrease ${product.name} quantity">−</button>
          <span>${item.quantity}</span>
          <button data-action="plus" data-id="${item.id}" aria-label="Increase ${product.name} quantity">+</button>
          <button class="remove" data-action="remove" data-id="${item.id}">Remove</button>
        </div>
      </div>`;
    cartItems.appendChild(row);
  });

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty">Your bag is empty. Add something you like.</p>';
  }

  // Delivery is free for orders of ₹1,000 or more.
  const delivery = subtotal > 0 && subtotal < 1000 ? 79 : 0;
  document.getElementById("subtotal").textContent = money(subtotal);
  document.getElementById("delivery").textContent = delivery ? money(delivery) : "Free";
  document.getElementById("total").textContent = money(subtotal + delivery);
  document.getElementById("cart-count").textContent = count;
  document.getElementById("checkout").disabled = cart.length === 0;
  document.getElementById("clear-cart").disabled = cart.length === 0;
  saveCart();
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll(".filter").forEach(other => {
      other.classList.toggle("active", other === button);
      other.setAttribute("aria-pressed", String(other === button));
    });
    renderProducts();
  });
});

search.addEventListener("input", renderProducts);
sort.addEventListener("change", renderProducts);

productList.addEventListener("click", event => {
  const button = event.target.closest(".add-button");
  if (button) addToCart(Number(button.dataset.id));
});

cartItems.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.action === "plus") changeQuantity(id, 1);
  if (button.dataset.action === "minus") changeQuantity(id, -1);
  if (button.dataset.action === "remove") {
    cart = cart.filter(item => item.id !== id);
    message.textContent = "";
    updateCart();
  }
});

document.getElementById("clear-cart").addEventListener("click", () => {
  cart = [];
  message.textContent = "Bag cleared.";
  updateCart();
});

document.getElementById("checkout").addEventListener("click", () => {
  if (cart.length === 0) return;
  cart = [];
  updateCart();
  message.textContent = "Demo order placed! No payment was collected.";
});

renderProducts();
updateCart();
