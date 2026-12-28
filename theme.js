const themeKey = "nexta-theme";
const root = document.documentElement;
const storedTheme = localStorage.getItem(themeKey);
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

root.dataset.theme = storedTheme === "dark" || storedTheme === "light" ? storedTheme : preferredTheme;

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector("[data-theme-toggle]");
  const updateToggle = () => {
    const isDark = root.dataset.theme === "dark";
    toggle.textContent = isDark ? "Light mode" : "Dark mode";
    toggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
    toggle.setAttribute("aria-pressed", String(isDark));
  };

  toggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    localStorage.setItem(themeKey, nextTheme);
    updateToggle();
  });

  updateToggle();
});
