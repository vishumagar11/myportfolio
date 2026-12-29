import { Activity, ArrowUpRight, Cloud, Code2, Cpu, Database, GraduationCap, Layers3, Mail, MapPin, Phone, Sparkles, Workflow, Github } from 'lucide-react';
import { portfolio } from '../data/portfolioData';

const impactIcons = [Activity, Cpu, Workflow, Cloud, Layers3, Sparkles];
const skillIcons = [Code2, Cloud, Layers3, Database, Sparkles, Cpu];

function SectionHeading({ number, label, title, description }) {
  return <div className="section-heading">
    <div className="section-kicker"><span>{number}</span> / {label}</div>
    <h2>{title}<span className="accent">.</span></h2>
    {description && <p>{description}</p>}
  </div>;
}

export function About() {
  return <section id="about" className="content-section shell">
    <div className="about-layout">
      <SectionHeading number="01" label="ABOUT" title="The engineer behind the work" />
      <div className="about-text"><p>{portfolio.about}</p><p>{portfolio.aboutMore}</p><div className="location"><MapPin size={16} /> {portfolio.location}</div></div>
    </div>
  </section>;
}

export function Impact() {
  return <section className="content-section shell" aria-label="Engineering impact">
    <SectionHeading number="02" label="IMPACT" title="Engineering impact" description="A closer look at the results of my production work." />
    <div className="impact-grid">{portfolio.impact.map((item, i) => {
      const Icon = impactIcons[i];
      return <article className="impact-card" key={item.label}><Icon size={21} /><strong>{item.value}</strong><h3>{item.label}</h3><p>{item.detail}</p></article>;
    })}</div>
  </section>;
}

export function Experience() {
  return <section id="experience" className="content-section shell">
    <SectionHeading number="03" label="EXPERIENCE" title="Professional experience" />
    <div className="timeline">{portfolio.experience.map(job => <article className="job" key={job.company}>
      <div className="job-heading"><h3>{job.company}</h3><span className="company-mark">{job.company[0]}</span></div>
      <div className="roles">{job.roles.map(role => <div className="role" key={role.title}><strong>{role.title}</strong><span>{role.period}</span></div>)}</div>
      <ul>{job.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
    </article>)}</div>
  </section>;
}

export function Skills() {
  return <section id="skills" className="content-section shell">
    <SectionHeading number="04" label="TOOLKIT" title="Technical skills" description="The technologies I use across the software lifecycle." />
    <div className="skills-grid">{portfolio.skills.map((group, i) => {
      const Icon = skillIcons[i];
      return <article className="skill-card" key={group.category}><div className="skill-title"><Icon size={20} /><h3>{group.category}</h3></div>
        <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
      </article>;
    })}</div>
  </section>;
}

export function Projects() {
  return <section id="projects" className="content-section shell">
    <SectionHeading number="05" label="SELECTED WORK" title="Featured projects" description="Production engineering case studies and personal projects." />
    <h3 className="project-subheading">Professional work</h3>
    <div className="skills-grid">{portfolio.professionalProjects.map(project => <article className="skill-card case-card" key={project.name}>
      <div className="section-kicker"><span>{project.company}</span> / PRODUCTION</div>
      <h3>{project.name}</h3><p>{project.description}</p>
      <strong className="case-impact">{project.impact}</strong>
      <div className="skill-tags">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
    </article>)}</div>
    <h3 className="project-subheading">GitHub projects</h3>
    {portfolio.projects.length ? <div className="skills-grid">{portfolio.projects.map(project => <article className="skill-card" key={project.name}>
      <h3>{project.name}</h3><p>{project.description}</p>
      <div className="skill-tags">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
      <div className="project-links"><a href={project.repository} target="_blank" rel="noreferrer"><Github size={16} /> Repository</a>
      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16} /></a>}</div>
    </article>)}</div> : <div className="empty-projects"><Code2 size={24} /><div><h3>Project links coming soon</h3><p>Explore my production engineering contributions in the experience section.</p></div><a href="#experience" aria-label="Explore professional experience"><ArrowUpRight size={20} /></a></div>}
  </section>;
}

export function Education() {
  return <section className="content-section shell">
    <SectionHeading number="06" label="EDUCATION" title="Education" />
    <article className="education-card"><GraduationCap size={26} /><div><h3>{portfolio.education.university}</h3><p>{portfolio.education.degree}</p></div><span>CGPA {portfolio.education.cgpa}</span></article>
  </section>;
}

export function Contact() {
  return <section id="contact" className="content-section shell">
    <div className="contact-panel"><div className="section-kicker"><span>07</span> / CONTACT</div><h2>Let’s connect<span className="accent">.</span></h2>
      <p>Have an engineering opportunity or a project in mind? Get in touch.</p>
      <div className="contact-links"><a className="button primary" href={'mailto:' + portfolio.email}><Mail size={17} /> Email me <ArrowUpRight size={16} /></a>
        <a className="button secondary" href={'tel:' + portfolio.phone.replace(/-/g, '')}><Phone size={17} /> {portfolio.phone}</a>
        {portfolio.github && <a className="button secondary" href={portfolio.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>}
        {portfolio.linkedin && <a className="button secondary" href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a>}
      </div>
    </div>
  </section>;
}
