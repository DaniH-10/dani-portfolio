import { icon } from "./icon";

export function renderFooter(): string {
  return `
    <footer class="site-footer">
      <div class="footer-top">
        <a class="brand footer-brand" href="#home"><span class="brand-mark">DT</span><span class="brand-name">Dani Tessema</span></a>
        <div class="footer-socials">
          <a href="https://github.com/search?q=Dani+Tessema&type=users" target="_blank" rel="noreferrer" aria-label="Find Dani Tessema on GitHub">${icon("github")}</a>
          <a href="https://www.linkedin.com/search/results/people/?keywords=Dani%20Tessema" target="_blank" rel="noreferrer" aria-label="Find Dani Tessema on LinkedIn">in</a>
          <a href="mailto:boyd22140@gmail.com" aria-label="Email Dani Tessema">${icon("mail")}</a>
        </div>
      </div>
      <div class="footer-bottom"><span>© 2026 Dani Tessema.</span><span>Code. Learn. Innovate.</span></div>
    </footer>`;
}
