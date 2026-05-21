const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 80);
      }
    });
  },
  { threshold: 0.1 },
);

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

// Theme toggle: persists selection in localStorage and respects system preference
(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const storageKey = "theme-preference";

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      document.body.setAttribute("data-theme", "light");
      if (toggle) toggle.textContent = "☀️";
    } else {
      root.removeAttribute("data-theme");
      document.body.removeAttribute("data-theme");
      if (toggle) toggle.textContent = "🌙";
    }
  }

  // initial: check storage, then prefers-color-scheme
  const saved = localStorage.getItem(storageKey);
  if (saved === "light" || saved === "dark") {
    applyTheme(saved === "light" ? "light" : "dark");
  } else if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches
  ) {
    applyTheme("light");
  } else {
    applyTheme("dark");
  }

  if (toggle) {
    toggle.addEventListener("click", () => {
      const current =
        document.documentElement.getAttribute("data-theme") === "light"
          ? "light"
          : "dark";
      const next = current === "light" ? "dark" : "light";
      applyTheme(next);
      localStorage.setItem(storageKey, next);
    });
  }
})();

// Mobile nav toggle + accessibility
(function () {
  const navToggle = document.getElementById("nav-toggle");
  const navList = document.getElementById("nav-list");

  if (!navToggle || !navList) return;

  function setOpen(open) {
    if (open) {
      navList.classList.add("open");
      navToggle.setAttribute("aria-expanded", "true");
    } else {
      navList.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  }

  navToggle.addEventListener("click", () => {
    const isOpen = navList.classList.contains("open");
    setOpen(!isOpen);
  });

  // close on escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navList.classList.contains("open")) {
      setOpen(false);
      navToggle.focus();
    }
  });

  // close when clicking outside
  document.addEventListener("click", (e) => {
    if (!navList.contains(e.target) && !navToggle.contains(e.target)) {
      setOpen(false);
    }
  });
})();
