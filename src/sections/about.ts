export function renderAbout(): string {
  return `
    <section class="about section-shell" id="about">
      <div class="about-photo"><img src="/images/about.jpg" alt="A look inside Dani's programming workspace" loading="lazy"></div>
      <div class="about-content">
        <div class="section-heading"><h2>About Me</h2></div>
        <p>I'm Dani Tessema, a Software Engineering student at Jimma University. I'm passionate about programming, problem-solving and building useful digital products. I enjoy learning new technologies, especially in web development, cybersecurity, and software engineering.</p>
      </div>
      <div class="about-meta">
        <div><span class="meta-icon">•</span><strong>3rd Year</strong><span>Jimma University</span></div>
        <div><span class="meta-icon">•</span><strong>Email</strong><a href="mailto:boyd22140@gmail.com">boyd22140@gmail.com</a></div>
        <div><span class="meta-icon">•</span><strong>Always Learning</strong><span>New tools and ideas</span></div>
      </div>
    </section>`;
}
