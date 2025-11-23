// THEME TOGGLE
const modeToggle = document.getElementById("modeToggle");
const rootHtml = document.documentElement;
const storedTheme = localStorage.getItem("hr-theme");

if (storedTheme === "light" || storedTheme === "dark") {
  rootHtml.setAttribute("data-theme", storedTheme);
}

if (modeToggle) {
  modeToggle.addEventListener("click", () => {
    const current = rootHtml.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    rootHtml.setAttribute("data-theme", next);
    localStorage.setItem("hr-theme", next);
  });
}

// LIVE STORE COUNT ANIMATION
const onlineStoresCount = document.getElementById("onlineStoresCount");
if (onlineStoresCount) {
  setInterval(() => {
    const base = 120 + Math.floor(Math.random() * 16);
    onlineStoresCount.textContent = String(base);
  }, 4000);
}

// SCROLL REVEAL
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// FOOTER YEAR
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
// Scroll reveal animation
const revealElements = document.querySelectorAll(
  '.why-section, .workflow, .stats, .features'
);

function revealOnScroll() {
  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.onload = revealOnScroll;
