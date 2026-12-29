import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = ['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('Home');
  useEffect(() => {
    const update = () => {
      let current = 'Home';
      for (const link of links) {
        const section = document.getElementById(link.toLowerCase());
        if (section && section.getBoundingClientRect().top <= 150) current = link;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <header className="site-header">
      <div className="nav-inner shell">
        <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Vishal Magar home">
          <span className="brand-mark">VM<span>.</span></span>
          <span className="brand-name">Vishal Magar</span>
        </a>
        <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {links.map(link => <a key={link} href={'#' + link.toLowerCase()} className={active === link ? 'active' : ''} aria-current={active === link ? 'location' : undefined} onClick={() => setOpen(false)}>{link}</a>)}
        </nav>
        <a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={16} /></a>
      </div>
    </header>
  );
}
