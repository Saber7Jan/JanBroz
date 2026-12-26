import { useEffect, useState } from 'react';
import Navbar from './Navbar';
import Home from './Home';
import Marquee from './Marquee';
import Highlights from './Highlights';
import Story from './Story';
import Collaborate from './Collaborate';
import Footer from './Footer';
import { NAV_SECTIONS } from './data';

const SECTION_IDS = NAV_SECTIONS.map((section) => section.id);

function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Highlight the nav item whose section is crossing the middle of the viewport.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Reveal elements on scroll (one-shot).
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            instance.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} />
      <main>
        <Home />
        <Marquee />
        <Highlights />
        <Story />
        <Collaborate />
      </main>
      <Footer />
    </>
  );
}

export default App;
