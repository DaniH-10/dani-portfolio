import type { Skill } from "../types";

export function renderSkillCard(skill: Skill): string {
  return `<div class="skill-item"><span class="skill-mark" aria-hidden="true">${skill.mark}</span><span>${skill.name}</span></div>`;
}
