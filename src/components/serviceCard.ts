import type { Service } from "../types";
import { icon } from "./icon";

export function renderServiceCard(service: Service): string {
  return `<article class="service-item">${icon(service.icon, "service-icon")}<h4>${service.title}</h4><p>${service.description}</p></article>`;
}
