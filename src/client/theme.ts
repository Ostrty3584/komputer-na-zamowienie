import "../../css/theme.css";
import "../../css/ai-assistant.css";
import "./ai-assistant";

type Theme = "dark" | "light";

const storageKey = "site-theme";
const button = document.querySelector<HTMLButtonElement>(".theme-toggle");

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  if (button) {
    const light = theme === "light";
    button.textContent = light ? "☾ Ciemny" : "☀ Jasny";
    button.setAttribute("aria-label", light ? "Włącz ciemny motyw" : "Włącz jasny motyw");
    button.setAttribute("aria-pressed", String(light));
  }
}

let savedTheme: string | null = null;
try {
  savedTheme = localStorage.getItem(storageKey);
} catch (error) {
  console.warn("Nie można odczytać zapisanego motywu.", error);
}
applyTheme(savedTheme === "light" ? "light" : "dark");

button?.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  applyTheme(theme);
  try {
    localStorage.setItem(storageKey, theme);
  } catch (error) {
    console.warn("Nie można zapisać wybranego motywu.", error);
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === storageKey) applyTheme(event.newValue === "light" ? "light" : "dark");
});

document.addEventListener("keydown", (event) => {
  const menuButton = document.querySelector<HTMLButtonElement>(".menu-toggle");
  if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
    document.querySelector(".nav-links")?.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Otwórz menu");
    menuButton.focus();
  }
});
