import { readFile, writeFile } from 'node:fs/promises';
import { portfolio as p } from '../src/data/portfolioData.js';

const css = await readFile(new URL('../src/styles/site.css', import.meta.url), 'utf8');
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const e = escape;
const tags = items => items.map(item => `<span>${e(item)}</span>`).join('');
const links = ['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'];
const heading = (n, label, title) => `<div class="section-heading"><div class="section-kicker"><span>${n}</span> / ${label}</div><h2>${title}<span class="accent">.</span></h2></div>`;
const icon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';
function point(u, v) {
  const r = 120 + 43 * Math.cos(v), x = r * Math.cos(u), y = r * Math.sin(u), z = 43 * Math.sin(v);
  const py = y * Math.cos(.92) - z * Math.sin(.92), pz = y * Math.sin(.92) + z * Math.cos(.92);
  return [240 + x * Math.cos(-.48) - py * Math.sin(-.48), 210 + x * Math.sin(-.48) + py * Math.cos(-.48) - pz * .28];
}
function curve(fn) {
  return Array.from({length: 101}, (_, i) => {
    const [x,y] = fn(i / 100 * Math.PI * 2);
    return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ') + ' Z';
}
const paths = [
  ...Array.from({length: 18}, (_, i) => curve(u => point(u, i / 18 * Math.PI * 2))),
  ...Array.from({length: 42}, (_, i) => curve(v => point(i / 42 * Math.PI * 2, v))),
].map(d => `<path d="${d}"/>`).join('');
const visual = `<div class="architecture-visual" aria-hidden="true"><div class="visual-top"><span>FIG. 01</span><span>SYS / 001</span></div>
<svg class="torus" viewBox="0 0 480 420"><defs><linearGradient id="wire" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e4d5ff"/><stop offset=".42" stop-color="#a78bfa"/><stop offset="1" stop-color="#6541c7"/></linearGradient></defs><g fill="none" stroke="url(#wire)" stroke-width=".95" opacity=".8">${paths}</g></svg>
<div class="visual-bottom"><span>◇ &nbsp; DISTRIBUTED SYSTEMS</span><span>✳</span></div></div>`;
const profileLink = (url, label) => url ? `<a class="button secondary" href="${e(url)}" target="_blank" rel="noreferrer">${label} ${icon}</a>` : '';
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vishal Magar | Software Engineer II</title><style>${css}</style></head><body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header"><div class="nav-inner shell"><a class="brand" href="#home"><span class="brand-mark">VM<span>.</span></span><span class="brand-name">Vishal Magar</span></a>
<button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
<nav class="nav-links" aria-label="Main navigation">${links.map(l => `<a href="#${l.toLowerCase()}">${l}</a>`).join('')}</nav>
<a class="nav-contact" href="#contact">Let’s talk ↗</a></div></header>
<main id="main"><section id="home" class="hero shell"><div class="hero-grid"><div class="hero-copy">
<div class="eyebrow"><span class="status-dot"></span> SOFTWARE ENGINEER II <span class="eyebrow-divider"></span> PUNE, INDIA</div>
<h1>Engineering scalable solutions<span class="accent">.</span><br><span class="hero-muted">Building impactful products.</span></h1>
<p class="hero-description">Backend-focused Software Engineer specializing in Python, FastAPI, AWS, distributed systems and full-stack development.</p>
<div class="focus-tags">${tags(p.focus)}</div><div class="hero-actions"><a class="button primary" href="#projects">Explore my work ↗</a><a class="button secondary" href="${e(p.resume)}" target="_blank" rel="noreferrer">View resume ↗</a></div>
<div class="socials"><a href="mailto:${e(p.email)}" aria-label="Email">✉</a><a href="${e(p.github)}" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a><a href="${e(p.linkedin)}" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a></div>
</div>${visual}</div><div class="hero-stats">${[['3+','Years experience'],['50K+','Daily API requests'],['3×','Throughput improvement'],['35%','API latency reduction']].map(([v,l]) => `<div class="stat"><strong>${v}</strong><span>${l}</span></div>`).join('')}</div><a class="scroll-cue" href="#about">↘ SCROLL TO EXPLORE</a></section>
<section id="about" class="content-section shell"><div class="about-layout">${heading('01','ABOUT','The engineer behind the work')}<div class="about-text"><p>${e(p.about)}</p><p>${e(p.aboutMore)}</p><div class="location">${e(p.location)}</div></div></div></section>
<section class="content-section shell">${heading('02','IMPACT','Engineering impact')}<div class="impact-grid">${p.impact.map(i => `<article class="impact-card"><span class="accent">◇</span><strong>${e(i.value)}</strong><h3>${e(i.label)}</h3><p>${e(i.detail)}</p></article>`).join('')}</div></section>
<section id="experience" class="content-section shell">${heading('03','EXPERIENCE','Professional experience')}<div class="timeline">${p.experience.map(j => `<article class="job"><div class="job-heading"><h3>${e(j.company)}</h3></div><div class="roles">${j.roles.map(r => `<div class="role"><strong>${e(r.title)}</strong><span>${e(r.period)}</span></div>`).join('')}</div><ul>${j.highlights.map(h => `<li>${e(h)}</li>`).join('')}</ul></article>`).join('')}</div></section>
<section id="skills" class="content-section shell">${heading('04','TOOLKIT','Technical skills')}<div class="skills-grid">${p.skills.map(s => `<article class="skill-card"><div class="skill-title"><h3>${e(s.category)}</h3></div><div class="skill-tags">${tags(s.items)}</div></article>`).join('')}</div></section>
<section id="projects" class="content-section shell">${heading('05','SELECTED WORK','Featured projects')}
<h3 class="project-subheading">Professional work</h3><div class="skills-grid">${p.professionalProjects.map(s => `<article class="skill-card case-card"><div class="section-kicker"><span>${e(s.company)}</span> / PRODUCTION</div><h3>${e(s.name)}</h3><p>${e(s.description)}</p><strong class="case-impact">${e(s.impact)}</strong><div class="skill-tags">${tags(s.stack)}</div></article>`).join('')}</div>
<h3 class="project-subheading">GitHub projects</h3><div class="skills-grid">${p.projects.map(s => `<article class="skill-card"><h3>${e(s.name)}</h3><p>${e(s.description)}</p><div class="skill-tags">${tags(s.stack)}</div><div class="project-links"><a href="${e(s.repository)}" target="_blank" rel="noreferrer">Repository ↗</a>${s.demo ? `<a href="${e(s.demo)}" target="_blank" rel="noreferrer">Live demo ↗</a>` : ''}</div></article>`).join('')}</div></section>
<section class="content-section shell">${heading('06','EDUCATION','Education')}<article class="education-card"><div><h3>${e(p.education.university)}</h3><p>${e(p.education.degree)}</p></div><span>CGPA ${e(p.education.cgpa)}</span></article></section>
<section id="contact" class="content-section shell"><div class="contact-panel"><div class="section-kicker"><span>07</span> / CONTACT</div><h2>Let’s connect<span class="accent">.</span></h2><p>Have an engineering opportunity or a project in mind? Get in touch.</p><div class="contact-links"><a class="button primary" href="mailto:${e(p.email)}">Email me ↗</a><a class="button secondary" href="tel:${e(p.phone.replace(/-/g,''))}">${e(p.phone)}</a>${profileLink(p.github,'GitHub')}${profileLink(p.linkedin,'LinkedIn')}</div></div></section></main>
<footer class="site-footer shell"><span>© ${new Date().getFullYear()} ${e(p.name)}</span><a href="#home">Back to top ↑</a></footer>
<script>const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});nav.addEventListener('click',event=>{if(event.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});function update(){let current='home';document.querySelectorAll('main section[id]').forEach(s=>{if(s.getBoundingClientRect().top<=150)current=s.id});nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current))}window.addEventListener('scroll',update,{passive:true});update();</script></body></html>`;
await writeFile(new URL('../preview.html', import.meta.url), html);
