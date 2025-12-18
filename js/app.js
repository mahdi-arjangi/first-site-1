const productsEl = document.getElementById("products");
const cartEl = document.getElementById("cart");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const totalPriceEl = document.getElementById("total-price");
const searchEl = document.getElementById("search");
const filtersEl = document.querySelector(".filters");
const detailEl = document.getElementById("detail");
const detailBox = document.getElementById("detail-box");
const themeBtn = document.getElementById("theme-btn");
const cartBtn = document.getElementById("cart-btn");
const userMenu = document.querySelector('.user-menu');
const userBtn = document.getElementById('user-btn');
const usernameEl = document.getElementById("username");

/* ================= LOGIN ================= */
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser || !currentUser.username) {
  location.href = "login.html";
}

const CART_KEY = `cart_${currentUser.username}`;

if (usernameEl) {
  usernameEl.innerText = currentUser.username;
}

function logout() {
  localStorage.removeItem("currentUser");
  location.href = "login.html";
}


/* ================= STATE ================= */
let allProducts = [];
let filteredProducts = [];
let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

/* ================= DARK MODE ================= */
themeBtn.onclick = () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");

  themeBtn.innerText = isDark ? "☀️" : "🌙";
};

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeBtn.innerText = "☀️";
}else {
  themeBtn.innerText = "🌙";
}
//User Orders
function goOrders() {
  location.href = "orders.html";
}

//User Profile
function goProfile() {
  location.href = "profile.html";
}

/* ================= LOAD PRODUCTS ================= */
function showSkeleton(count = 8) {
  productsEl.innerHTML = "";

  for (let i = 0; i < count; i++) {
    productsEl.innerHTML += `
      <div class="skeleton-card">
        <div class="skeleton skeleton-img"></div>
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-text short"></div>
      </div>
    `;
  }
}

async function loadProducts() {
  showSkeleton();

  const res = await fetch("https://fakestoreapi.com/products");
  allProducts = await res.json();
  filteredProducts = allProducts;

  await renderFilters();
  showProducts(filteredProducts);
}

/* ================= SHOW PRODUCTS ================= */
function showProducts(list) {
  productsEl.innerHTML = "";
  list.forEach(p => {
    productsEl.innerHTML += `
      <div class="product">
        <img src="${p.image}" class="product-img">
        <h4>${p.title}</h4>
        <p>${p.price} $</p>
        <button onclick="openDetail(${p.id})">View</button>
        <button onclick="handleAdd(this, ${p.id})">Add</button>
      </div>
    `;
  });
}

/* ================= FILTERS ================= */
async function renderFilters() {
  filtersEl.innerHTML = `
    <button class="filter-btn active" data-type="all">All</button>
  `;

  const res = await fetch("https://fakestoreapi.com/products/categories");
  const cats = await res.json();

  cats.forEach(c => {
    filtersEl.innerHTML += `
      <button class="filter-btn" data-type="${c}">${c}</button>
    `;
  });

  filtersEl.onclick = e => {
    if (!e.target.classList.contains("filter-btn")) return;
    filterProducts(e.target.dataset.type);
  };
}

function filterProducts(type) {
  let result = allProducts;

  if (type === "men") {
    result = result.filter(p => p.category === "men's clothing");
  } else if (type === "women") {
    result = result.filter(p => p.category === "women's clothing");
  } else if (type !== "all") {
    result = result.filter(p => p.category === type);
  }

  filteredProducts = result;
  setActiveFilter(type);
  showProducts(filteredProducts);
}

function setActiveFilter(type) {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.type === type);
  });
}

/* ================= SEARCH ================= */
searchEl.oninput = e => {
  const v = e.target.value.toLowerCase();
  showProducts(
    filteredProducts.filter(p =>
      p.title.toLowerCase().includes(v)
    )
  );
};

/* ================= ADD TO CART ================= */
function handleAdd(btn, id) {
  const card = btn.closest(".product");
  const img = card.querySelector(".product-img");

  flyToCart(img);

  btn.classList.add("add-animate");
  card.classList.add("card-animate");

  addToCart(id);

  setTimeout(() => {
    btn.classList.remove("add-animate");
    card.classList.remove("card-animate");
  }, 500);
}

/* ================= CART ================= */
function addToCart(id) {
  const p = allProducts.find(x => x.id === id);
  const item = cart.find(i => i.id === id);
  item ? item.qty++ : cart.push({ ...p, qty: 1 });
  saveCart();
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCart();
}

function updateCart() {
  cartItemsEl.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(i => {
    total += i.price * i.qty;
    count += i.qty;

    cartItemsEl.innerHTML += `
      <div class="cart-item">
        <img src="${i.image}">
        <h5>${i.title}</h5>
        <div class="qty">
          <button onclick="changeQty(${i.id},-1)">−</button>
          <span>${i.qty}</span>
          <button onclick="changeQty(${i.id},1)">+</button>
          <button class="remove" onclick="removeItem(${i.id})">✖</button>
        </div>
      </div>
    `;
  });

  cartCountEl.innerText = count;
  totalPriceEl.innerText = `Total: ${total.toFixed(2)} $`;
}


function changeQty(id, n) {
  const i = cart.find(x => x.id === id);
  i.qty += n;
  if (i.qty <= 0) removeItem(id);
  saveCart();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
}

cartBtn.onclick = () => cartEl.classList.add("active");
function closeCart() {
  cartEl.classList.remove("active");
}

/* ================= DETAIL ================= */
async function openDetail(id) {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  const p = await res.json();

  detailBox.innerHTML = `
    <img src="${p.image}" class="detail-img">
    <h3>${p.title}</h3>
    <div class="price">${p.price} $</div>
    <div class="desc">${p.description}</div>
    <div class="detail-actions">
      <button class="add" onclick="handleDetailAdd(${p.id})">Add to Cart</button>
      <button class="close" onclick="closeDetail()">Close</button>
    </div>
  `;

  detailEl.style.display = "block";

  detailEl.addEventListener("click", e => {
    if (e.target === detailEl) closeDetail();
  });

}

function handleDetailAdd(id) {
  const img = document.querySelector(".detail-img");
  flyToCart(img);
  addToCart(id);
}

function closeDetail() {
  detailEl.style.display = "none";
}

/* ================= FLY TO CART ================= */
function flyToCart(imgEl) {
  const img = imgEl.cloneNode(true);
  const imgRect = imgEl.getBoundingClientRect();
  const cartRect = cartBtn.getBoundingClientRect();

  img.classList.add("fly-img");
  img.style.left = imgRect.left + "px";
  img.style.top = imgRect.top + "px";

  document.body.appendChild(img);

  requestAnimationFrame(() => {
    img.style.left = cartRect.left + cartRect.width / 2 + "px";
    img.style.top = cartRect.top + cartRect.height / 2 + "px";
    img.style.width = "20px";
    img.style.height = "20px";
    img.style.opacity = "0.3";
  });

  setTimeout(() => img.remove(), 1300);
}
//User Menu
userBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  userMenu.classList.toggle('active');
});

document.addEventListener('click', () => {
  userMenu.classList.remove('active');
});

/* ================= BACK TO TOP ================= */
const backToTopBtn = document.getElementById("backToTop");

if (backToTopBtn) {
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
}


/* ================= PLACE ORDER ================= */
function placeOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }

  const order = {
    date: new Date().toLocaleString(),
    total: cart.reduce((s, i) => s + i.price * i.qty, 0).toFixed(2),
    items: cart
  };

  const ORDERS_KEY = `orders_${currentUser.username}`;
  const oldOrders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];

  oldOrders.push(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(oldOrders));

  // clear cart
  cart = [];
  localStorage.removeItem(CART_KEY);
  updateCart();

  // redirect to orders page
  location.href = "orders.html";
}


// hamberger btn
const menuBtn = document.getElementById("menu-btn");
const navActions = document.querySelector(".nav-actions");

menuBtn.addEventListener("click", () => {
  navActions.classList.toggle("active");
});

/* ================= INIT ================= */
updateCart();
loadProducts();
