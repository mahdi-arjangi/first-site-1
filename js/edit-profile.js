const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (!currentUser) location.href = "login.html";

const avatarEls = document.querySelectorAll(".avatar-select span");
const saveBtn = document.getElementById("save-btn");
const passInput = document.getElementById("new-password");
const msg = document.getElementById("msg");

let selectedAvatar = currentUser.avatar || "🙂";

/* Theme */
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

/* Avatar select */
avatarEls.forEach(a => {
  if (a.innerText === selectedAvatar) a.classList.add("active");

  a.onclick = () => {
    avatarEls.forEach(x => x.classList.remove("active"));
    a.classList.add("active");
    selectedAvatar = a.innerText;
  };
});

/* Save */
saveBtn.onclick = () => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const userIndex = users.findIndex(u => u.username === currentUser.username);
  if (userIndex === -1) return;

  users[userIndex].avatar = selectedAvatar;

  if (passInput.value.trim()) {
    users[userIndex].password = passInput.value.trim();
  }

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(users[userIndex]));

  msg.innerText = "Profile updated ✅";
  msg.style.color = "green";

  setTimeout(() => {
    location.href = "profile.html";
  }, 1000);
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
