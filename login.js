const loginPanel = document.getElementById("login-panel");
const accountPanel = document.getElementById("account-panel");
const email = document.getElementById("email");
const password = document.getElementById("password");
const loginMessage = document.getElementById("login-message");
const checkoutNext = new URLSearchParams(window.location.search).get("next") === "checkout";

function showAccount() {
  loginPanel.hidden = isLoggedIn();
  accountPanel.hidden = !isLoggedIn();
}

document.getElementById("fill-demo").addEventListener("click", () => {
  email.value = "demo@shoplite.example";
  password.value = "demo123";
});

document.getElementById("login-form").addEventListener("submit", event => {
  event.preventDefault();

  // Fixed public credentials for the demo; never use this for a real login.
  if (email.value.trim().toLowerCase() !== "demo@shoplite.example" || password.value !== "demo123") {
    loginMessage.textContent = "Please use the sample demo credentials shown above.";
    return;
  }

  password.value = "";
  if (!setLoggedIn(true)) {
    loginMessage.textContent = "Browser session storage is unavailable.";
    return;
  }
  window.location.href = checkoutNext ? "checkout.html" : "index.html#products";
});

document.getElementById("logout").addEventListener("click", () => {
  setLoggedIn(false);
  showAccount();
  loginMessage.textContent = "You have logged out.";
});

showAccount();
