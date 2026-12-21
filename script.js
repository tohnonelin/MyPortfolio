// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");
    menuBtn.textContent = navMenu.classList.contains("show") ? "✕" : "☰";
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("show");
      menuBtn.textContent = "☰";
    });
  });
}

// Dark mode (saved while the browser tab is open)
const themeBtn = document.getElementById("themeBtn");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
document.body.classList.add("dark-mode");
themeBtn.textContent = "☀";
} else {
document.body.classList.remove("dark-mode");
themeBtn.textContent = "☾";
}

// Toggle theme
if (themeBtn) {
themeBtn.addEventListener("click", () => {
document.body.classList.toggle("dark-mode");

const isDark = document.body.classList.contains("dark-mode");

themeBtn.textContent = isDark ? "☀" : "☾";

// Save theme
localStorage.setItem("theme", isDark ? "dark" : "light");
});

}
