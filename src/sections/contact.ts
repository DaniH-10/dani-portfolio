import { icon } from "../components/icon";

export function renderContact(): string {
  return `
    <section class="contact-section section-shell" id="contact">
      <div class="contact-info">
        <div class="section-heading"><span class="eyebrow">${icon("mail")} Let's talk</span><h2>Contact Me</h2><p>I'm open to internships, freelance projects, collaborations, and opportunities to create meaningful digital experiences.</p></div>
        <div class="contact-pills">
          <a class="contact-pill" href="mailto:boyd22140@gmail.com">${icon("mail")}<span>boyd22140@gmail.com</span></a>
          <a class="contact-pill" href="https://github.com/search?q=Dani+Tessema&type=users" target="_blank" rel="noreferrer">${icon("github")}<span>GitHub</span></a>
          <a class="contact-pill" href="https://www.linkedin.com/search/results/people/?keywords=Dani%20Tessema" target="_blank" rel="noreferrer"><span class="linkedin-mark">in</span><span>LinkedIn</span></a>
        </div>
      </div>
      <form class="contact-card" id="contact-form" novalidate>
        <h3>Send a Message</h3>
        <label for="full-name">Full Name</label><input class="input" id="full-name" name="name" type="text" placeholder="Your name" autocomplete="name" required minlength="2">
        <label for="email-address">Email Address</label><input class="input" id="email-address" name="email" type="email" placeholder="you@example.com" autocomplete="email" required>
        <label for="subject">Subject</label><input class="input" id="subject" name="subject" type="text" placeholder="Subject of your message" required minlength="3">
        <label for="message">Message</label><textarea class="input" id="message" name="message" placeholder="Tell me about your project" required minlength="10"></textarea>
        <button class="button button-primary submit-button" type="submit">${icon("send")} Send Message</button>
        <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
      </form>
    </section>
    <section class="location-container section-shell" aria-label="Contact details">
      <div class="location"><span>${icon("mail")}</span><h3>Email</h3><a href="mailto:boyd22140@gmail.com">boyd22140@gmail.com</a></div>
      <div class="location"><span>${icon("pin")}</span><h3>Location</h3><p>Jimma, Ethiopia</p></div>
      <div class="location"><span>${icon("code")}</span><h3>Availability</h3><p>Open for freelance and internship opportunities</p></div>
    </section>`;
}
