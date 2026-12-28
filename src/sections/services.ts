import { services } from "../data/services";
import { renderServiceCard } from "../components/serviceCard";

export function renderServices(): string {
  return `
    <section class="services section-shell" id="services">
      <div class="section-heading"><h2>My Services</h2><p>What I can do.</p></div>
      <div class="services-grid">${services.map(renderServiceCard).join("")}</div>
    </section>`;
}
