(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const u of s.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&o(u)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();const g={code:'<path d="m8 17-5-5 5-5M16 7l5 5-5 5m-2-12-4 14"/>',layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',design:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18m0-12h12"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',arrow:'<path d="M7 17 17 7M7 7h10v10"/>',send:'<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>',close:'<path d="m18 6-12 12M6 6l12 12"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',github:'<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-1-2.7c3.3-.4 6.8-1.6 6.8-7.2A5.6 5.6 0 0 0 19.3 5a5.2 5.2 0 0 0-.1-3.9S18 .7 15 2.7a13.5 13.5 0 0 0-7 0C5 0.7 3.8 1.1 3.8 1.1A5.2 5.2 0 0 0 3.7 5a5.6 5.6 0 0 0-1.5 4c0 5.6 3.5 6.8 6.8 7.2a3.4 3.4 0 0 0-1 2.7V22"/>'};function i(e,t=""){const n=g[e]??g.code;return`<svg class="icon ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`}const v=[["home","#home"],["about","#about"],["skills","#skills"],["service","#services"],["projects","#projects"],["education","#info"],["contact","#contact"]];function f(){return`
    <header class="site-header">
      <a class="brand" href="#home" aria-label="Dani Tessema home">
        <span class="brand-mark">DT</span><span class="brand-name">Dani Tessema</span>
      </a>
      <nav class="navbar" id="site-navigation" aria-label="Main navigation">
        <button class="menu-close" id="menu-close" type="button" aria-label="Close navigation">${i("close")}</button>
        <ul class="nav-links">${v.map(([e,t])=>`<li><a href="${t}">${e}</a></li>`).join("")}</ul>
      </nav>
      <a class="cv-button" href="/cv.txt" download="Dani-Tessema-CV.txt">Download CV</a>
      <button class="menu-toggle" id="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="site-navigation">${i("menu")}</button>
    </header>
    <div class="menu-backdrop" id="menu-backdrop" hidden></div>`}function y(){return`
    <footer class="site-footer">
      <div class="footer-top">
        <a class="brand footer-brand" href="#home"><span class="brand-mark">DT</span><span class="brand-name">Dani Tessema</span></a>
        <div class="footer-socials">
          <a href="https://github.com/search?q=Dani+Tessema&type=users" target="_blank" rel="noreferrer" aria-label="Find Dani Tessema on GitHub">${i("github")}</a>
          <a href="https://www.linkedin.com/search/results/people/?keywords=Dani%20Tessema" target="_blank" rel="noreferrer" aria-label="Find Dani Tessema on LinkedIn">in</a>
          <a href="mailto:boyd22140@gmail.com" aria-label="Email Dani Tessema">${i("mail")}</a>
        </div>
      </div>
      <div class="footer-bottom"><span>© 2026 Dani Tessema.</span><span>Code. Learn. Innovate.</span></div>
    </footer>`}function w(){return`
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
    </section>`}function k(){return`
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
    </section>`}const S=[{name:"HTML",mark:"5"},{name:"CSS",mark:"#"},{name:"JavaScript",mark:"JS"},{name:"C++",mark:"C+"},{name:"Java",mark:"J"},{name:"VS Code",mark:"⌘"},{name:"Git",mark:"⌁"},{name:"GitHub",mark:"GH"}];function $(e){return`<div class="skill-item"><span class="skill-mark" aria-hidden="true">${e.mark}</span><span>${e.name}</span></div>`}function j(){return`
    <section class="skills section-shell" id="skills">
      <div class="section-heading"><h2>My Skills</h2><p>Technologies and tools I work with.</p></div>
      <div class="skills-grid">${S.map($).join("")}</div>
    </section>`}const E=[{title:"Web Development",description:"Build modern and responsive web applications.",icon:"code"},{title:"Software Engineering",description:"Design and develop scalable software solutions.",icon:"layers"},{title:"Cybersecurity",description:"Learn and apply security best practices.",icon:"shield"},{title:"UI/UX Design",description:"Create user-friendly and beautiful interfaces.",icon:"design"}];function M(e){return`<article class="service-item">${i(e.icon,"service-icon")}<h4>${e.title}</h4><p>${e.description}</p></article>`}function D(){return`
    <section class="services section-shell" id="services">
      <div class="section-heading"><h2>My Services</h2><p>What I can do.</p></div>
      <div class="services-grid">${E.map(M).join("")}</div>
    </section>`}const L=[{title:"Visit Ethiopia Website",description:"A tourism website designed to showcase Ethiopia's beautiful destinations, cultural heritage, historical attractions, and travel experiences. It helps visitors explore Ethiopia and discover different tourism opportunities.",image:"/images/visit.jpg",imageAlt:"Visit Ethiopia tourism website preview",technologies:["HTML","CSS","Responsive Design"],demoUrl:"https://www.google.com/search?q=Visit+Ethiopia+tourism+website",repositoryUrl:"https://github.com/search?q=Visit+Ethiopia+Website&type=repositories"},{title:"Apple Homepage Clone",description:"A frontend recreation of Apple's official homepage, designed to practice modern web development. It features a clean layout, attractive product sections, navigation menu, and responsive design inspired by Apple's website.",image:"/images/apple.png",imageAlt:"Apple homepage clone preview",technologies:["HTML","CSS","Responsive Design"],demoUrl:"https://www.google.com/search?q=Apple+homepage+clone+web+project",repositoryUrl:"https://github.com/search?q=Apple+Homepage+Clone&type=repositories"}];function C(e){return`
    <article class="project-card">
      <div class="project-image"><img src="${e.image}" alt="${e.imageAlt}" loading="lazy"></div>
      <div class="project-content">
        <h2>${e.title}</h2>
        <p>${e.description}</p>
        <div class="tech-tags">${e.technologies.map(t=>`<span>${t}</span>`).join("")}</div>
        <div class="project-buttons">
          <a class="live-btn" href="${e.demoUrl}" target="_blank" rel="noreferrer">↗ Live Demo</a>
          <a class="github-btn" href="${e.repositoryUrl}" target="_blank" rel="noreferrer">GitHub ${i("arrow")}</a>
        </div>
      </div>
    </article>`}function x(){return`
    <section class="projects-section" id="projects">
      <div class="projects-heading"><span class="section-label">&lt;/&gt; My Projects</span><h2>Some of my Works</h2><p>Here are two projects I have built using modern web technologies.</p></div>
      <div class="projects-container">${L.map(C).join("")}</div>
    </section>`}function A(){return`
    <section class="info-section section-shell" id="info" aria-label="Education, experience, and achievements">
      <article class="info-card"><h3>Education</h3><p>B.Sc. in Software Engineering<br>Jimma University<br>(3rd Year)</p></article>
      <article class="info-card"><h3>Experience</h3><p>Learning &amp; Building Skills<br>Through Projects and Practice</p></article>
      <article class="info-card"><h3>Achievements</h3><ul><li>Growing in Web Development</li><li>Exploring Cybersecurity</li><li>Committed to Excellence</li></ul></article>
    </section>`}function T(){return`
    <section class="contact-section section-shell" id="contact">
      <div class="contact-info">
        <div class="section-heading"><span class="eyebrow">${i("mail")} Let's talk</span><h2>Contact Me</h2><p>I'm open to internships, freelance projects, collaborations, and opportunities to create meaningful digital experiences.</p></div>
        <div class="contact-pills">
          <a class="contact-pill" href="mailto:boyd22140@gmail.com">${i("mail")}<span>boyd22140@gmail.com</span></a>
          <a class="contact-pill" href="https://github.com/search?q=Dani+Tessema&type=users" target="_blank" rel="noreferrer">${i("github")}<span>GitHub</span></a>
          <a class="contact-pill" href="https://www.linkedin.com/search/results/people/?keywords=Dani%20Tessema" target="_blank" rel="noreferrer"><span class="linkedin-mark">in</span><span>LinkedIn</span></a>
        </div>
      </div>
      <form class="contact-card" id="contact-form" novalidate>
        <h3>Send a Message</h3>
        <label for="full-name">Full Name</label><input class="input" id="full-name" name="name" type="text" placeholder="Your name" autocomplete="name" required minlength="2">
        <label for="email-address">Email Address</label><input class="input" id="email-address" name="email" type="email" placeholder="you@example.com" autocomplete="email" required>
        <label for="subject">Subject</label><input class="input" id="subject" name="subject" type="text" placeholder="Subject of your message" required minlength="3">
        <label for="message">Message</label><textarea class="input" id="message" name="message" placeholder="Tell me about your project" required minlength="10"></textarea>
        <button class="button button-primary submit-button" type="submit">${i("send")} Send Message</button>
        <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
      </form>
    </section>
    <section class="location-container section-shell" aria-label="Contact details">
      <div class="location"><span>${i("mail")}</span><h3>Email</h3><a href="mailto:boyd22140@gmail.com">boyd22140@gmail.com</a></div>
      <div class="location"><span>${i("pin")}</span><h3>Location</h3><p>Jimma, Ethiopia</p></div>
      <div class="location"><span>${i("code")}</span><h3>Availability</h3><p>Open for freelance and internship opportunities</p></div>
    </section>`}const b=document.querySelector("#app");if(!b)throw new Error("The application root element is missing.");b.innerHTML=`
  ${f()}
  <main>
    ${w()}
    ${k()}
    ${j()}
    ${D()}
    ${x()}
    ${A()}
    ${T()}
  </main>
  ${y()}`;const l=document.querySelector("#menu-toggle"),h=document.querySelector("#menu-close"),c=document.querySelector("#site-navigation"),p=document.querySelector("#menu-backdrop");function m(e){c==null||c.classList.toggle("is-open",e),l==null||l.setAttribute("aria-expanded",String(e)),p&&(p.hidden=!e),document.body.classList.toggle("menu-open",e)}l==null||l.addEventListener("click",()=>m(!0));h==null||h.addEventListener("click",()=>m(!1));p==null||p.addEventListener("click",()=>m(!1));c==null||c.querySelectorAll("a").forEach(e=>{e.addEventListener("click",()=>m(!1))});document.addEventListener("keydown",e=>{e.key==="Escape"&&m(!1)});const r=document.querySelector("#contact-form"),d=document.querySelector("#form-status");r==null||r.addEventListener("submit",async e=>{if(e.preventDefault(),!r||!d)return;const t=r.querySelector(":invalid");if(t){t.focus(),d.textContent=t.validationMessage,d.className="form-status is-error";return}const n=new FormData(r),o={name:String(n.get("name")??""),email:String(n.get("email")??""),subject:String(n.get("subject")??""),message:String(n.get("message")??"")};{const a=new URL("mailto:boyd22140@gmail.com");a.searchParams.set("subject",o.subject),a.searchParams.set("body",`From: ${o.name} (${o.email})

${o.message}`),d.className="form-status is-note",d.innerHTML=`Your message is ready, but no delivery service is configured. <a href="${a.toString()}">Open your email app to send it</a>.`;return}});
