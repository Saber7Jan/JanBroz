import { FiArrowUpRight } from 'react-icons/fi';
import SocialLinks from './SocialLinks';
import { SITE } from './data';
import './Home.css';

const BASE = import.meta.env.BASE_URL;

// Art-directed hero: a 4:5 phone crop for upright screens (drawn as a top band
// in Home.css) and the full landscape poster for wide ones. Width descriptors
// let the browser fetch the smallest file that still covers the viewport.
const HERO_PORTRAIT_SRCSET = [
  `${BASE}posters/jubilee_2018-portrait-540.jpg 540w`,
  `${BASE}posters/jubilee_2018-portrait-720.jpg 720w`,
  `${BASE}posters/jubilee_2018-portrait-960.jpg 960w`,
  `${BASE}posters/jubilee_2018-portrait-1174.jpg 1174w`,
].join(', ');

const HERO_LANDSCAPE_SRCSET = [
  `${BASE}posters/jubilee_2018-640.jpg 640w`,
  `${BASE}posters/jubilee_2018-1080.jpg 1080w`,
  `${BASE}posters/jubilee_2018-1600.jpg 1600w`,
  `${BASE}posters/jubilee_2018.jpg 2200w`,
].join(', ');

export default function Home() {
  return (
    <section className="hero" id="home" aria-label="Introduction">
      <picture className="hero-bg" aria-hidden="true">
        <source media="(orientation: portrait)" srcSet={HERO_PORTRAIT_SRCSET} sizes="100vw" />
        <img
          src={`${BASE}posters/jubilee_2018.jpg`}
          srcSet={HERO_LANDSCAPE_SRCSET}
          sizes="100vw"
          width="2200"
          height="1467"
          alt=""
          fetchPriority="high"
          decoding="async"
        />
      </picture>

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
