// Read the product ID from the page URL.
const id = Number(new URLSearchParams(window.location.search).get("id"));
const product = findProduct(id);

if (!product) {
  document.getElementById("product-detail").innerHTML =
    '<p class="empty">Product not found. <a href="index.html#products">Return to shop</a>.</p>';
} else {
  displayProduct();
}

function displayProduct() {
  document.title = product.name + " | ShopLite";
  document.getElementById("breadcrumb-name").textContent = product.name;
  document.getElementById("product-name").textContent = product.name;
  document.getElementById("product-category").textContent = product.category;
  document.getElementById("product-price").textContent = money(product.price);
  document.getElementById("product-description").textContent = product.details;

  const mainImage = document.getElementById("main-image");
  mainImage.src = "images/" + product.image;
  mainImage.alt = product.name + " front view";

  const thumbnails = document.getElementById("thumbnails");
  [product.image, product.detailImage].forEach((image, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "thumbnail" + (index === 0 ? " active" : "");
    button.setAttribute("aria-label", index === 0 ? "Show main view" : "Show alternate view");
    button.setAttribute("aria-pressed", String(index === 0));
    button.innerHTML = '<img src="images/' + image + '" alt="">';
    button.addEventListener("click", () => {
      mainImage.src = "images/" + image;
      mainImage.alt = product.name + (index === 0 ? " front view" : " alternate view");
      thumbnails.querySelectorAll("button").forEach(other => {
        other.classList.toggle("active", other === button);
        other.setAttribute("aria-pressed", String(other === button));
      });
    });
    thumbnails.appendChild(button);
  });

  const specs = document.getElementById("specifications");
  Object.entries(product.specs).forEach(([label, value]) => {
    const row = document.createElement("div");
    row.innerHTML = "<dt>" + label + "</dt><dd>" + value + "</dd>";
    specs.appendChild(row);
  });

  const quantity = document.getElementById("quantity");
  document.getElementById("minus").addEventListener("click", () => {
    quantity.value = Math.max(1, Number(quantity.value) - 1);
  });
  document.getElementById("plus").addEventListener("click", () => {
    quantity.value = Math.min(99, Number(quantity.value) + 1);
  });

  function addSelectedQuantity() {
    const added = addToCart(product.id, Number(quantity.value));
    document.getElementById("product-message").textContent = added
      ? "Added to your cart." : "Maximum quantity reached.";
    return added;
  }

  document.getElementById("add-to-cart").addEventListener("click", addSelectedQuantity);
  document.getElementById("buy-now").addEventListener("click", () => {
    if (addSelectedQuantity()) window.location.href = "checkout.html";
  });

  const related = document.getElementById("related-products");
  products.filter(item => item.id !== product.id).slice(0, 3).forEach(item => {
    const card = document.createElement("a");
    card.className = "product related-card";
    card.href = "product.html?id=" + item.id;
    card.innerHTML = `<img src="images/${item.image}" alt="${item.name}" loading="lazy">
      <div class="product-info"><h3>${item.name}</h3><strong>${money(item.price)}</strong></div>`;
    related.appendChild(card);
  });
}
