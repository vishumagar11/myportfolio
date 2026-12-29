import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import { About, Impact, Experience, Skills, Projects, Education, Contact } from './components/PortfolioSections.jsx';
import { portfolio } from './data/portfolioData';
import './styles/site.css';

export default function App() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('entered');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.content-section').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main"><Hero /><About /><Impact /><Experience /><Skills /><Projects /><Education /><Contact /></main>
    <footer className="site-footer shell"><span>© {new Date().getFullYear()} {portfolio.name}</span><a href="#home">Back to top ↑</a></footer>
  </>;
}
