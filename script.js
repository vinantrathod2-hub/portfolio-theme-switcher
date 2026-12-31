(function () {
  const root = document.documentElement;
  const toggleButton = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const activeThemeText = document.getElementById("active-theme-text");
  const STORAGE_KEY = "portfolio-theme";

  function applyTheme(theme) {
    const isDark = theme === "dark";

    root.classList.remove("light", "dark");
    root.classList.add(isDark ? "dark" : "light");

    if (toggleButton) {
      toggleButton.setAttribute("aria-pressed", String(isDark));
      toggleButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }

    if (themeLabel) {
      themeLabel.textContent = isDark ? "Light" : "Dark";
    }

    if (activeThemeText) {
      activeThemeText.textContent = isDark ? "Dark" : "Light";
    }
  }

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch (_) {
      // Ignore storage access errors
    }

    if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      return "dark";
    }

    return "light";
  }

  // Initialize theme on load
  applyTheme(getInitialTheme());

  // Switch root class between light and dark on button click
  if (toggleButton) {
    toggleButton.addEventListener("click", () => {
      const nextTheme = root.classList.contains("dark") ? "light" : "dark";
      applyTheme(nextTheme);

      try {
        localStorage.setItem(STORAGE_KEY, nextTheme);
      } catch (_) {
        // Ignore storage access errors
      }
    });
  }
})();
