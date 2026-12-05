// ChessMaster homepage scripts
// ===== Toasts =====
const toastContainer = document.getElementById("toastContainer");
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("fade-out");
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// ===== Mobile menu =====
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
function setMenu(open) {
  menuToggle.classList.toggle("open", open);
  navMenu.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}
menuToggle.addEventListener("click", () => setMenu(!navMenu.classList.contains("open")));
document.querySelectorAll(".nav-link").forEach(l => l.addEventListener("click", () => setMenu(false)));

// Active link on scroll
const sectionIds = ["play", "puzzles", "learn", "tournaments", "community"];
window.addEventListener("scroll", () => {
  let current = "";
  sectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
});

// ===== Auth modal =====
const modal = document.getElementById("authModal");
const modalTitle = document.getElementById("modalTitle");
const modalSubmit = document.getElementById("modalSubmit");
const authForm = document.getElementById("authForm");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");

let lastFocus = null;
function openModal(mode) {
  lastFocus = document.activeElement;
  const isLogin = mode === "login";
  modalTitle.textContent = isLogin ? "Log In" : "Sign Up";
  modalSubmit.textContent = isLogin ? "Log In" : "Create Account";
  modal.dataset.mode = mode;
  modal.hidden = false;
  emailInput.focus();
}
function closeModal() {
  modal.hidden = true;
  authForm.reset();
  if (lastFocus) lastFocus.focus();
}
document.getElementById("signupBtn").addEventListener("click", () => openModal("signup"));
document.getElementById("ctaSignupBtn").addEventListener("click", () => openModal("signup"));
document.getElementById("loginBtn").addEventListener("click", () => openModal("login"));
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => {
  if (modal.hidden) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "Tab") {
    const f = [...modal.querySelectorAll("button, input")];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

authForm.addEventListener("submit", e => {
  e.preventDefault();
  if (!/^\S+@\S+\.\S+$/.test(emailInput.value.trim())) {
    showToast("Please enter a valid email address.", "error");
    return;
  }
  if (passwordInput.value.length < 6) {
    showToast("Password must be at least 6 characters.", "error");
    return;
  }
  const done = modal.dataset.mode === "login" ? "Logged in" : "Account created";
  showToast(`✔ ${done} successfully! Welcome to ChessMaster.`);
  closeModal();
});

// ===== Play Now =====
document.getElementById("playNowBtn").addEventListener("click", () => {
  showToast("♟ Searching for an opponent...");
  setTimeout(() => showToast("Match found! Good luck and have fun."), 1800);
});

// ===== Feature card buttons =====
document.querySelectorAll(".card-link").forEach(btn => {
  btn.addEventListener("click", () => showToast(btn.dataset.msg));
});

// ===== Player counter animation =====
const counterEl = document.getElementById("playerCount");
const target = 124538;
let count = 0;
const step = Math.ceil(target / 80);
const timer = setInterval(() => {
  count = Math.min(count + step, target);
  counterEl.textContent = count.toLocaleString();
  if (count >= target) clearInterval(timer);
}, 25);

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
