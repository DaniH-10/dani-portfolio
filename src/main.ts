import { renderNavbar } from "./components/navbar";
import { renderFooter } from "./components/footer";
import { renderHome } from "./sections/home";
import { renderAbout } from "./sections/about";
import { renderSkills } from "./sections/skills";
import { renderServices } from "./sections/services";
import { renderProjects } from "./sections/projects";
import { renderEducation } from "./sections/education";
import { renderContact } from "./sections/contact";
import "./styles/global.css";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("The application root element is missing.");
}

app.innerHTML = `
  ${renderNavbar()}
  <main>
    ${renderHome()}
    ${renderAbout()}
    ${renderSkills()}
    ${renderServices()}
    ${renderProjects()}
    ${renderEducation()}
    ${renderContact()}
  </main>
  ${renderFooter()}`;

const menuToggle = document.querySelector<HTMLButtonElement>("#menu-toggle");
const menuClose = document.querySelector<HTMLButtonElement>("#menu-close");
const navigation = document.querySelector<HTMLElement>("#site-navigation");
const menuBackdrop = document.querySelector<HTMLDivElement>("#menu-backdrop");

function setMenuOpen(isOpen: boolean): void {
  navigation?.classList.toggle("is-open", isOpen);
  menuToggle?.setAttribute("aria-expanded", String(isOpen));
  if (menuBackdrop) menuBackdrop.hidden = !isOpen;
  document.body.classList.toggle("menu-open", isOpen);
}

menuToggle?.addEventListener("click", () => setMenuOpen(true));
menuClose?.addEventListener("click", () => setMenuOpen(false));
menuBackdrop?.addEventListener("click", () => setMenuOpen(false));
navigation?.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});
document.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Escape") setMenuOpen(false);
});

const contactForm = document.querySelector<HTMLFormElement>("#contact-form");
const formStatus = document.querySelector<HTMLParagraphElement>("#form-status");
const contactEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim();

contactForm?.addEventListener("submit", async (event: SubmitEvent) => {
  event.preventDefault();
  if (!contactForm || !formStatus) return;

  const firstInvalid = contactForm.querySelector<HTMLInputElement | HTMLTextAreaElement>(":invalid");
  if (firstInvalid) {
    firstInvalid.focus();
    formStatus.textContent = firstInvalid.validationMessage;
    formStatus.className = "form-status is-error";
    return;
  }

  const formData = new FormData(contactForm);
  const message = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  if (!contactEndpoint) {
    const mailto = new URL("mailto:boyd22140@gmail.com");
    mailto.searchParams.set("subject", message.subject);
    mailto.searchParams.set(
      "body",
      `From: ${message.name} (${message.email})\n\n${message.message}`,
    );
    formStatus.className = "form-status is-note";
    formStatus.innerHTML = `Your message is ready, but no delivery service is configured. <a href="${mailto.toString()}">Open your email app to send it</a>.`;
    return;
  }

  const submitButton = contactForm.querySelector<HTMLButtonElement>(".submit-button");
  if (submitButton) submitButton.disabled = true;
  formStatus.textContent = "Sending your message…";
  formStatus.className = "form-status";

  try {
    const response = await fetch(contactEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(message),
    });
    if (!response.ok) {
      throw new Error(`Message service returned ${response.status}.`);
    }
    formStatus.textContent = "Thanks! Your message was sent successfully.";
    formStatus.className = "form-status is-success";
    contactForm.reset();
  } catch (error) {
    console.error("Contact form submission failed.", error);
    formStatus.textContent =
      "Your message could not be sent. Please try again or email boyd22140@gmail.com.";
    formStatus.className = "form-status is-error";
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});
