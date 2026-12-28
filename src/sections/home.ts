export function renderHome(): string {
  return `
    <section class="hero" id="home">
      <div class="description-container">
        <p class="eyebrow">Software Engineering Student</p>
        <h1>Hello, I'm<br><span>Dani Tessema</span></h1>
        <div class="tagline">Build. Code. Innovate.</div>
        <p class="lead">A passionate software engineering student, focused on creating innovative solutions through code and technology.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#projects">Explore My Work</a>
          <a class="button button-secondary" href="#contact">Let's Connect</a>
        </div>
      </div>
      <div class="pp-container"><img src="/images/portrait.png" alt="Dani Tessema in his coding workspace" fetchpriority="high"></div>
    </section>`;
}
