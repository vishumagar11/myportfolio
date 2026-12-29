import { ArrowDownRight, ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import ArchitectureVisual from './ArchitectureVisual.jsx';
import { portfolio } from '../data/portfolioData';

export default function Hero() {
  return (
    <section className="hero shell" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER II <span className="eyebrow-divider" /> <MapPin size={13} /> PUNE, INDIA</div>
          <h1>Engineering scalable solutions<span className="accent">.</span><br /><span className="hero-muted">Building impactful products.</span></h1>
          <p className="hero-description">Backend-focused Software Engineer specializing in Python, FastAPI, AWS, distributed systems and full-stack development.</p>
          <div className="focus-tags">{portfolio.focus.map(item => <span key={item}>{item}</span>)}</div>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={18} /></a>
            <a className="button secondary" href={portfolio.resume} target="_blank" rel="noreferrer">View resume <FileText size={17} /></a>
          </div>
          <div className="socials" aria-label="Contact and profiles">
            <a href={'mailto:' + portfolio.email} aria-label="Email Vishal"><Mail size={18} /></a>
            {portfolio.github && <a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>}
            {portfolio.linkedin && <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>}
          </div>
        </div>
        <ArchitectureVisual />
      </div>
      <div className="hero-stats">
        {[
          ['3+', 'Years experience'],
          ['50K+', 'Daily API requests'],
          ['3×', 'Throughput improvement'],
          ['35%', 'API latency reduction'],
        ].map(([value, label]) => <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}
      </div>
      <a className="scroll-cue" href="#about"><ArrowDownRight size={15} /> SCROLL TO EXPLORE</a>
    </section>
  );
}
