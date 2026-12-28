import { projects } from "../data/projects";
import { renderProjectCard } from "../components/projectCard";

export function renderProjects(): string {
  return `
    <section class="projects-section" id="projects">
      <div class="projects-heading"><span class="section-label">&lt;/&gt; My Projects</span><h2>Some of my Works</h2><p>Here are two projects I have built using modern web technologies.</p></div>
      <div class="projects-container">${projects.map(renderProjectCard).join("")}</div>
    </section>`;
}
