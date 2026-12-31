// Turns content.mjs into index.html. No packages needed: node build.mjs
import { writeFileSync } from 'node:fs';
import { site, hero, about, projects, skills, shortNames, background, contact } from './content.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const each = (list, fn) => list.map(fn).join('\n');
const ext = 'target="_blank" rel="noopener"';

const dots = (r) => `
          <div class="score${r.main ? ' is-main' : ''}${r.bad ? ' is-bad' : ''}">
            <span class="score-label">${esc(r.label)}</span>
            <span class="dots" aria-hidden="true">${Array.from({ length: r.of }, (_, i) => `<i${i < r.got ? ' class="on"' : ''}></i>`).join('')}</span>
            <strong>${r.got} of ${r.of}</strong>
          </div>`;

const flow = (f) => `
        <figure class="flow" style="--n:${f.steps.length};--from:${f.loop.to};--to:${f.loop.from + 1};--span:${f.loop.from - f.loop.to + 1}">
          <figcaption>How it works</figcaption>
          <ol>${each(f.steps, ([a, b]) => `
            <li><strong>${esc(a)}</strong><span>${esc(b)}</span></li>`)}
          </ol>
          <p class="loop"><span>${esc(f.loop.label)}<em class="visually-hidden">, from ${esc(f.steps[f.loop.from - 1][0])} back to ${esc(f.steps[f.loop.to - 1][0])}</em></span></p>
        </figure>`;

const shot = (s, i) => `<img src="assets/img/${s.img}-${s.w}.webp" srcset="assets/img/${s.img}-720.webp 720w, assets/img/${s.img}-${s.w}.webp ${s.w}w" sizes="(min-width: 1000px) 56vw, 92vw" width="${s.w}" height="${s.h}" alt="${esc(s.alt)}" loading="lazy" decoding="async"${i ? ' hidden' : ''}>`;

const preview = (p) => `
        <div class="preview${p.shots.length > 1 ? ' has-tabs' : ''}">
          ${p.shots.length > 1 ? `<div class="tabs" role="group" aria-label="${esc(p.name)} screens">${p.shots.map((s, i) => `<button type="button" aria-pressed="${!i}">${esc(s.label)}</button>`).join('')}</div>` : ''}
          <div class="shots">${p.shots.map(shot).join('')}</div>
          ${p.shotNote ? `<p class="shot-note">${esc(p.shotNote)}</p>` : ''}
        </div>`;

const project = (p) => `
      <article class="project ${p.theme}" id="${p.id}">
        <header>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.line)}</p>
          <div class="links">
            <a class="btn" href="${p.demo}" ${ext}>Open live demo</a>
            <a class="link" href="${p.repo}" ${ext}>View code on GitHub</a>
          </div>
          <p class="demo-note">${esc(p.demoNote)}</p>
        </header>
        ${preview(p)}
        <div class="scores">
          <h4>${esc(p.scores.title)}</h4>${p.scores.rows.map(dots).join('')}
          <p>${esc(p.scores.note)}</p>
        </div>
        <div class="story">
          <div class="why"><h4>The problem</h4>
          <p>${esc(p.problem)}</p></div>
          <div class="how"><h4>What I built</h4>
          <p>${esc(p.approach)}</p></div>
          <div class="what"><h4>Key features</h4>
          <ul>${each(p.features, (f) => `<li>${esc(f)}</li>`)}</ul></div>
        </div>
        ${flow(p.flow)}
        <details>
          <summary>What went wrong, and what it still can't do</summary>
          <div>
            <p><strong>Hardest part.</strong> ${esc(p.challenge)}</p>
            <p><strong>Limits.</strong> ${esc(p.limits)}</p>
          </div>
        </details>
        <p class="stack"><span class="visually-hidden">Built with: </span>${p.stack.map(esc).join(', ')}</p>
      </article>`;

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  image: `${site.url}/assets/og.jpg`,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Jaypee University of Engineering and Technology' },
  knowsAbout: ['Generative AI', 'Retrieval-augmented generation', 'LangGraph', 'Model Context Protocol', 'LLM evaluation'],
};

const wave = 'M0 40C120 10 240 10 360 40S600 70 720 40 960 10 1080 40 1320 70 1440 40 1680 10 1800 40 2040 70 2160 40 2400 10 2520 40 2760 70 2880 40V120H0Z';

const html = `<!doctype html>
<!-- Built from content.mjs by build.mjs. Edit those files, not this one. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(site.title)}</title>
<meta name="description" content="${esc(site.description)}">
<link rel="canonical" href="${site.url}/">
<meta name="theme-color" content="#d7e3ec">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(site.title)}">
<meta property="og:description" content="${esc(site.description)}">
<meta property="og:url" content="${site.url}/">
<meta property="og:image" content="${site.url}/assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Aman B, Generative AI Engineer, in front of a calm morning sea">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<link rel="preload" href="assets/fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/styles.css">
<script src="assets/main.js" defer></script>
<script type="application/ld+json">${JSON.stringify(person)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>

<header class="nav" id="top">
  <a class="wordmark" href="#top" aria-label="${esc(site.name)}, back to top">Aman B</a>
  <button class="menu" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
  <nav id="menu" aria-label="Main">
    <a href="#about">About</a>
    <a href="#projects">Projects</a>
    <a href="#skills">Skills</a>
    <a href="#background">Experience</a>
    <a href="#contact">Contact</a>
  </nav>
  <a class="btn small" href="${site.resume}" ${ext}>Resume</a>
  <span class="day" aria-hidden="true"><i></i></span>
</header>

<main id="main">
  <section class="hero" aria-labelledby="hero-title">
    <picture><source media="(max-width: 899px)" srcset="assets/img/hero-1600.webp"><img class="sea" src="assets/img/hero-1600.webp" srcset="assets/img/hero-900.webp 900w, assets/img/hero-1600.webp 1600w, assets/img/hero-2400.webp 2400w" sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" width="2400" height="1600" alt="" fetchpriority="high"></picture>
    <div class="hero-text">
      <h1 id="hero-title"><span>${esc(hero.greeting)}</span> ${esc(site.role)}</h1>
      <p class="intro">${esc(hero.intro)}</p>
      <div class="links">
        <a class="btn" href="#projects">See my projects</a>
        <a class="btn ghost" href="${site.resume}" download>Download resume</a>
      </div>
      <p class="status">${esc(hero.status)}</p>
      <p class="social"><a class="link" href="${site.github}" ${ext}>GitHub</a> <a class="link" href="${site.linkedin}" ${ext}>LinkedIn</a> <a class="link" href="#contact">Email</a></p>
    </div>
    <img class="portrait" src="assets/img/aman-760.webp" srcset="assets/img/aman-480.webp 480w, assets/img/aman-760.webp 760w, assets/img/aman-1024.webp 1024w" sizes="(min-width: 900px) 44vw, 80vw" width="1024" height="1346" alt="Portrait of Aman B in a navy suit" fetchpriority="high">
    <svg class="tide" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path class="foam" d="${wave}"/><path class="foam two" d="${wave}"/><path class="sand" d="${wave}"/></svg>
  </section>

  <section class="about" id="about" aria-labelledby="about-title">
    <picture><source media="(max-width: 899px)" srcset="assets/img/about-900.webp"><img class="shore" src="assets/img/about-1800.webp" width="1800" height="1200" alt="" loading="lazy" decoding="async"></picture>
    <div class="about-text">
      <h2 id="about-title">${esc(about.heading)}</h2>
      ${each(about.paragraphs, (p) => `<p>${esc(p)}</p>`)}
      <p class="goal">${esc(about.goal)}</p>
    </div>
  </section>

  <section class="projects" id="projects" aria-labelledby="projects-title">
    <div class="section-head">
      <h2 id="projects-title">Three projects, each with its test score</h2>
      <p>Every demo is open, the code is public, and the known failures are written down.</p>
    </div>
    ${projects.map(project).join('\n')}
  </section>

  <section class="skills" id="skills" aria-labelledby="skills-title">
    <h2 id="skills-title">${esc(skills.heading)}</h2>
    <dl>${each(skills.groups, ([name, items, used]) => `
      <div><dt>${esc(name)}</dt><dd>${esc(items)}</dd><dd class="used"><span class="visually-hidden">Used in </span>${used.map((u) => `<a href="#${u}">${esc(shortNames[u])}</a>`).join(' ')}</dd></div>`)}
    </dl>
  </section>

  <section class="background" id="background" aria-labelledby="background-title">
    <h2 id="background-title">${esc(background.heading)}</h2>
    <div class="bg-grid">
      <div>${each(background.jobs, (j) => `
        <h3>${esc(j.title)}</h3>
        <p class="org">${esc(j.org)}<br>${esc(j.dates)}</p>
        <ul>${each(j.points, (t) => `<li>${esc(t)}</li>`)}</ul>
        <a class="link" href="${j.link[1]}" ${ext}>${esc(j.link[0])}</a>`)}
      </div>
      <div>
        <h3>${esc(background.education.title)}</h3>
        <p class="org">${esc(background.education.org)}<br>${esc(background.education.dates)}</p>
        <h3 class="certs-title">Certificates</h3>
        <ul class="certs">${each(background.certificates, ([n, o, d, u]) => `
          <li><a href="${u}" ${ext}><strong>${esc(n)}</strong><span>${esc(o)}, ${esc(d)}</span></a></li>`)}
        </ul>
      </div>
    </div>
  </section>

  <section class="contact" id="contact" aria-labelledby="contact-title">
    <picture><source media="(max-width: 899px)" srcset="assets/img/contact-1600.webp"><img class="sea" src="assets/img/contact-1600.webp" srcset="assets/img/contact-900.webp 900w, assets/img/contact-1600.webp 1600w, assets/img/contact-2400.webp 2400w" sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" width="2400" height="1600" alt="" loading="lazy" decoding="async"></picture>
    <div class="contact-text">
      <h2 id="contact-title">${esc(contact.heading)}</h2>
      <p>${esc(contact.text)}</p>
      <p class="mail"><a href="mailto:${site.email}">${site.email}</a> <button class="btn small ghost" type="button" data-copy="${site.email}">Copy email</button></p>
      <p class="visually-hidden" role="status" id="copied"></p>
      <p class="social"><a class="link" href="${site.linkedin}" ${ext}>LinkedIn</a> <a class="link" href="${site.github}" ${ext}>GitHub</a> <a class="link" href="${site.resume}" ${ext}>Resume</a></p>
    </div>
    <footer>
      <p>© 2026 Aman B</p>
      <p>Photos: <a href="https://unsplash.com/photos/gentle-waves-on-a-beach-at-sunset-V2vmLOwcdvs" ${ext}>Johan Mouchet</a>, <a href="https://unsplash.com/photos/aerial-shot-of-seawaves-lu5uhEAy2lI" ${ext}>Reinis Birznieks</a>, <a href="https://unsplash.com/photos/sea-waves-under-sunset-CoB45gP32rc" ${ext}>Colin Maynard</a></p>
      <p><a href="#top">Back to morning ↑</a></p>
    </footer>
  </section>
</main>
</body>
</html>
`;

writeFileSync(new URL('./index.html', import.meta.url), html);
console.log(`index.html written (${(html.length / 1024).toFixed(1)} KB, ${projects.length} projects)`);
