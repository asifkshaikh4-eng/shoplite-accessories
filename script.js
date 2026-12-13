const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const search = document.getElementById("search");
const sort = document.getElementById("sort");
const message = document.getElementById("message");
let activeCategory = "All";

function renderProducts() {
  const term = search.value.trim().toLowerCase();
  let visible = products.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory
      || (activeCategory === "Budget" && product.price < 1000);
    const matchesSearch = (product.name + " " + product.category + " " + product.description).toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  if (sort.value === "low") visible.sort((a, b) => a.price - b.price);
  if (sort.value === "high") visible.sort((a, b) => b.price - a.price);

  document.getElementById("product-count").textContent = visible.length + (visible.length === 1 ? " product" : " products");
  productList.innerHTML = "";

  if (visible.length === 0) {
    productList.innerHTML = '<p class="empty">No products match your search.</p>';
    return;
  }

  visible.forEach(product => {
    const card = document.createElement("article");
    card.className = "product";
    card.innerHTML = `
      <a class="product-image-link" href="product.html?id=${product.id}">
        <img src="images/${product.image}" alt="${product.name}" loading="lazy">
      </a>
      <div class="product-info">
        <p class="category">${product.category}</p>
        <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <p class="description">${product.description}</p>
        <div class="product-bottom">
          <span class="price">${money(product.price)}</span>
          <button type="button" class="add-button" data-id="${product.id}" aria-label="Add ${product.name} to cart">+ Add</button>
        </div>
        <a class="details-link" href="product.html?id=${product.id}">View details</a>
      </div>`;
    productList.appendChild(card);
  });
}

function updateCart() {
  cartItems.innerHTML = "";

  cart.forEach(item => {
    const product = findProduct(item.id);
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <a href="product.html?id=${product.id}"><img src="images/${product.image}" alt="${product.name}"></a>
      <div>
        <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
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
    cartItems.innerHTML = '<p class="empty">Your cart is empty. Add something you like.</p>';
  }

  const totals = cartTotals();
  document.getElementById("subtotal").textContent = money(totals.subtotal);
  document.getElementById("delivery").textContent = totals.delivery ? money(totals.delivery) : "Free";
  document.getElementById("total").textContent = money(totals.total);
  document.getElementById("checkout").disabled = cart.length === 0;
  document.getElementById("clear-cart").disabled = cart.length === 0;
  updateCartCount();
}

// Both category cards and filter buttons use this same function.
function selectCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".filter").forEach(button => {
    const selected = button.dataset.category === category;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  renderProducts();
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => selectCategory(button.dataset.category));
});

function browseCategory(category) {
  search.value = "";
  const quickSearch = document.getElementById("quick-search");
  if (quickSearch) quickSearch.value = "";
  selectCategory(category);
  document.getElementById("products").scrollIntoView({ behavior: "auto" });
}

document.querySelectorAll("[data-browse]").forEach(button => {
  button.addEventListener("click", () => browseCategory(button.dataset.browse));
});

document.getElementById("budget-browse").addEventListener("click", () => browseCategory("Budget"));

search.addEventListener("input", renderProducts);
sort.addEventListener("change", renderProducts);

productList.addEventListener("click", event => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  const added = addToCart(Number(button.dataset.id));
  message.textContent = added ? "Added to your cart." : "Maximum quantity reached.";
  if (added) {
    button.textContent = "Added ✓";
    setTimeout(() => { button.textContent = "+ Add"; }, 1200);
  }
  updateCart();
});

cartItems.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.action === "plus") changeQuantity(id, 1);
  if (button.dataset.action === "minus") changeQuantity(id, -1);
  if (button.dataset.action === "remove") removeFromCart(id);
  message.textContent = "";
  updateCart();
});

document.getElementById("clear-cart").addEventListener("click", () => {
  clearCart();
  message.textContent = "Cart cleared.";
  updateCart();
});

document.getElementById("checkout").addEventListener("click", () => {
  if (cart.length > 0) window.location.href = "checkout.html";
});

renderProducts();
updateCart();
