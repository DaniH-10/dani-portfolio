import { icon } from "./icon";

const links = [
  ["home", "#home"],
  ["about", "#about"],
  ["skills", "#skills"],
  ["service", "#services"],
  ["projects", "#projects"],
  ["education", "#info"],
  ["contact", "#contact"],
];

export function renderNavbar(): string {
  return `
    <header class="site-header">
      <a class="brand" href="#home" aria-label="Dani Tessema home">
        <span class="brand-mark">DT</span><span class="brand-name">Dani Tessema</span>
      </a>
      <nav class="navbar" id="site-navigation" aria-label="Main navigation">
        <button class="menu-close" id="menu-close" type="button" aria-label="Close navigation">${icon("close")}</button>
        <ul class="nav-links">${links
          .map(([label, href]) => `<li><a href="${href}">${label}</a></li>`)
          .join("")}</ul>
      </nav>
      <a class="cv-button" href="/cv.txt" download="Dani-Tessema-CV.txt">Download CV</a>
      <button class="menu-toggle" id="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="site-navigation">${icon("menu")}</button>
    </header>
    <div class="menu-backdrop" id="menu-backdrop" hidden></div>`;
}
