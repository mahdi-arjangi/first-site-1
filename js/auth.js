let isLogin = true;

/* ================= ELEMENTS ================= */
const title = document.getElementById("form-title");
const btn = document.getElementById("submit-btn");
const error = document.getElementById("error");
const toggle = document.getElementById("theme-toggle");
const togglePass = document.getElementById("toggle-password");
const passwordInput = document.getElementById("password");

/* ================= THEME ================= */
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  toggle.checked = true;
}

toggle.onchange = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
};

/* ================= TOGGLE LOGIN / REGISTER ================= */
function toggleForm() {
  isLogin = !isLogin;
  title.innerText = isLogin ? "Login" : "Register";
  btn.innerText = isLogin ? "Login" : "Register";
  error.innerText = "";
}

/* ================= AUTH ================= */
btn.onclick = () => {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    error.innerText = "Fill all fields";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (isLogin) {
    /* ---------- LOGIN ---------- */
    const user = users.find(
      u => u.username === username && u.password === password
    );

    if (!user) {
      error.innerText = "Wrong username or password";
      return;
    }

    // ✅ فقط session
    localStorage.setItem(
      "currentUser",
      JSON.stringify({ username: user.username })
    );

    location.href = "index.html";

  } else {
    /* ---------- REGISTER ---------- */
    if (users.some(u => u.username === username)) {
      error.innerText = "User already exists";
      return;
    }

    // ✅ ساخت کاربر با avatar ثابت
    const newUser = {
      username,
      password,
      avatar: "🙂"
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // auto login
    localStorage.setItem(
      "currentUser",
      JSON.stringify({ username })
    );

    location.href = "index.html";
  }
};

/* ================= SHOW / HIDE PASSWORD ================= */
togglePass.onclick = () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  togglePass.innerText = isHidden ? "🙈" : "👁️";
};
