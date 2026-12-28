import type { Project } from "../types";
import { icon } from "./icon";

export function renderProjectCard(project: Project): string {
  return `
    <article class="project-card">
      <div class="project-image"><img src="${project.image}" alt="${project.imageAlt}" loading="lazy"></div>
      <div class="project-content">
        <h2>${project.title}</h2>
        <p>${project.description}</p>
        <div class="tech-tags">${project.technologies.map((technology) => `<span>${technology}</span>`).join("")}</div>
        <div class="project-buttons">
          <a class="live-btn" href="${project.demoUrl}" target="_blank" rel="noreferrer">↗ Live Demo</a>
          <a class="github-btn" href="${project.repositoryUrl}" target="_blank" rel="noreferrer">GitHub ${icon("arrow")}</a>
        </div>
      </div>
    </article>`;
}
