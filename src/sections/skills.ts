import { skills } from "../data/skills";
import { renderSkillCard } from "../components/skillCard";

export function renderSkills(): string {
  return `
    <section class="skills section-shell" id="skills">
      <div class="section-heading"><h2>My Skills</h2><p>Technologies and tools I work with.</p></div>
      <div class="skills-grid">${skills.map(renderSkillCard).join("")}</div>
    </section>`;
}
