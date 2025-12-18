/* ================= AUTH CHECK ================= */
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser || !currentUser.username) {
  location.href = "login.html";
}

/* ================= ELEMENTS ================= */
const usernameEl = document.getElementById("profile-username");
const orderCountEl = document.getElementById("order-count");
const cartItemsCountEl = document.getElementById("cart-items-count");
const themeBtn = document.getElementById("theme-btn");
const avatarEl = document.getElementById("avatar");

avatarEl.innerText = currentUser.avatar || "🙂";

/* ================= USER DATA ================= */
usernameEl.innerText = currentUser.username;

/* Orders (فعلاً mock) */
const orders = JSON.parse(localStorage.getItem(`orders_${currentUser.username}`)) || [];
orderCountEl.innerText = orders.length;

/* Cart count */
const cart = JSON.parse(localStorage.getItem(`cart_${currentUser.username}`)) || [];
const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
cartItemsCountEl.innerText = totalItems;

/* ================= THEME ================= */
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeBtn.innerText = "☀️";
}

themeBtn.onclick = () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeBtn.innerText = isDark ? "☀️" : "🌙";
};

/* ================= LOGOUT ================= */
function logout() {
  localStorage.removeItem("currentUser");
  location.href = "login.html";
}


/* ================= BACK TO TOP ================= */
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


