// Accent color toggle: blue (default) <-> copper
(function () {
  const STORAGE_KEY = "accent";
  const root = document.documentElement; // the <html> tag

  // Set or remove the attribute, and update the button's label for screen readers
  function applyAccent(accent) {
    if (accent === "copper") {
      root.setAttribute("data-accent", "copper");
    } else {
      root.removeAttribute("data-accent");
    }
    const button = document.getElementById("accent-toggle");
    if (button) {
      button.setAttribute("aria-label", accent === "copper" ? "Switch to blue accent" : "Switch to copper accent");
    }
  }

  // 1. Restore the saved choice right away (this runs in <head>, before the page draws)
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (e) {}
  applyAccent(saved);

  // 2. Once the page has loaded, make the button work
  document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("accent-toggle");
    if (!button) return;

    applyAccent(saved); // set the label now that the button exists

    button.addEventListener("click", function () {
      const next = root.getAttribute("data-accent") === "copper" ? "blue" : "copper";
      applyAccent(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
    });
  });
})();
