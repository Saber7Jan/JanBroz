import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import SocialLinks from './SocialLinks';
import { NAV_SECTIONS, SITE } from './data';
import './Navbar.css';

export default function Navbar({ activeSection }) {
  const [open, setOpen] = useState(false);

  // Close the mobile drawer if the viewport grows to desktop width.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Prevent background scrolling while the mobile drawer is open.
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`navbar${open ? ' is-open' : ''}`}>
      <div className="navbar-inner">
        <a href="#home" className="navbar-logo" onClick={close} aria-label={`${SITE.name} — back to top`}>
          <span className="navbar-logo-mark" aria-hidden="true">
            JB
          </span>
          <span className="navbar-logo-text">{SITE.name}</span>
        </a>

        <nav className="navbar-nav" aria-label="Primary">
          {NAV_SECTIONS.map((section) => {
            const active = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={active ? 'is-active' : ''}
                aria-current={active ? 'true' : undefined}
              >
                {section.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar-actions">
          <SocialLinks className="navbar-social" />
          <button
            type="button"
            className="navbar-toggle"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className="navbar-drawer"
        aria-hidden={!open}
        aria-label="Mobile navigation"
      >
        <nav aria-label="Mobile">
          {NAV_SECTIONS.map((section) => {
            const active = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={active ? 'is-active' : ''}
                aria-current={active ? 'true' : undefined}
                onClick={close}
              >
                {section.label}
              </a>
            );
          })}
        </nav>
        <SocialLinks className="navbar-drawer-social" showLabels />
      </div>
    </header>
  );
}
