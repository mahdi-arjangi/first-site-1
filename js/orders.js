/* ================= AUTH ================= */
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser || !currentUser.username) {
  location.href = "login.html";
}

/* ================= ORDERS ================= */
const ORDERS_KEY = `orders_${currentUser.username}`;
const orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
const themeBtn = document.getElementById("theme-btn");
const ordersList = document.getElementById("orders-list");

if (orders.length === 0) {
  ordersList.innerHTML = `
    <div class="empty-orders">
      😕 You have no orders yet
    </div>
  `;
} else {
  orders.reverse().forEach(order => {
    ordersList.innerHTML += `
      <div class="order-card">
        <div class="order-header">
          <div class="order-date">🕒 ${order.date}</div>
          <div class="order-total">$${order.total}</div>
        </div>

        <div class="order-items">
          ${order.items.map(i => `
            <div class="order-item">
              <img src="${i.image}">
              <h5>${i.title}</h5>
              <span>x${i.qty}</span>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  });
}

// clear form in orders page 

function clearAllOrders() {
  if (!confirm("Are you sure you want to clear all orders?")) return;

  localStorage.removeItem(ORDERS_KEY);

  ordersList.innerHTML = `
    <div class="empty-orders">
      😕 No orders yet
    </div>
  `;
  document.getElementById("clear-orders-btn").style.display = "none";

  const btn = document.getElementById("clear-orders-btn");
btn.style.opacity = "0";
btn.style.pointerEvents = "none";

setTimeout(() => {
  btn.style.display = "none";
}, 300);

}

if (!orders.length) {
  document.querySelector(".clear-orders-btn").style.display = "none";
}



/* ================= LOGOUT ================= */
function logout() {
  localStorage.removeItem("currentUser");
  location.href = "login.html";
}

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
