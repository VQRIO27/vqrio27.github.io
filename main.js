const nav = document.querySelector("nav");
const menu = document.querySelector(".menu");
const languageButtons = document.querySelectorAll("[data-lang]");
const translatedText = document.querySelectorAll("[data-en]");
const translatedLabels = document.querySelectorAll("[data-label]");
const description = document.querySelector('meta[name="description"]');
const koreanDescription = description.content;
const koreanText = new Map(Array.from(translatedText, el => [el, Array.from(el.childNodes, node => node.cloneNode(true))]));
const koreanLabels = new Map(Array.from(translatedLabels, el => [el, el.getAttribute("aria-label")]));

function setLanguage(language) {
  const english = language === "en";
  document.documentElement.lang = english ? "en" : "ko";
  description.content = english ? "The official website of VQRIO27 DevLab, an independent development laboratory." : koreanDescription;
  for (const el of translatedText) {
    if (english) el.textContent = el.dataset.en;
    else el.replaceChildren(...koreanText.get(el).map(node => node.cloneNode(true)));
  }
  for (const el of translatedLabels) el.setAttribute("aria-label", english ? el.dataset.label : koreanLabels.get(el));
  for (const button of languageButtons) button.setAttribute("aria-pressed", String(button.dataset.lang === document.documentElement.lang));
}

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    try { localStorage.setItem("vqrio27-language", button.dataset.lang); } catch { /* Storage is optional. */ }
  });
}
try { setLanguage(localStorage.getItem("vqrio27-language")); } catch { setLanguage("ko"); }

function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}
menu.addEventListener("click", () => toggleMenu(!nav.classList.contains("open")));
nav.addEventListener("click", event => {
  const target = event.target.closest("a");
  if (!target || !nav.classList.contains("open")) return;
  toggleMenu(false);
  if (target.hash) {
    const destination = document.querySelector(target.hash);
    destination.tabIndex = -1;
    destination.focus();
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
matchMedia("(max-width:850px)").addEventListener("change", () => toggleMenu(false));
document.documentElement.classList.add("js");
document.querySelector(".controls").hidden = false;
