import { FiArrowUpRight } from 'react-icons/fi';
import SocialLinks from './SocialLinks';
import { SITE } from './data';
import './Home.css';

export default function Home() {
  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div
        className="hero-bg"
        aria-hidden="true"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}posters/jubilee_2018.jpg)`,
        }}
      />

      <p className="hero-side" aria-hidden="true">
        Twin brothers — {SITE.location}
      </p>

      <div className="hero-content">
        <p className="hero-eyebrow">
          <span className="hero-eyebrow-dot" aria-hidden="true" />
          Dance · Culture · Innovation
        </p>
        <h1 className="hero-title">{SITE.name}</h1>
        <p className="hero-tagline">{SITE.tagline}</p>
        <p className="hero-lede">
          Twin brothers from the valleys of Hunza, blending traditional folk, freestyle and K-pop —
          from village gatherings to international stages.
        </p>

        <div className="hero-actions">
          <a href="#highlights" className="btn btn-primary">
            Watch the highlights
            <FiArrowUpRight aria-hidden="true" />
          </a>
          <a href="#story" className="btn btn-ghost">
            Our story
          </a>
        </div>

        <div className="hero-social">
          <SocialLinks className="hero-social-links" />
        </div>
      </div>

      <a className="hero-scroll" href="#highlights" aria-label="Scroll to highlights">
        <span className="hero-scroll-label">Scroll</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
