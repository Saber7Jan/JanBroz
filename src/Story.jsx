import { useEffect, useRef } from 'react';
import { STORY_PARAGRAPHS, STORY_QUOTE } from './data';
import './Story.css';

const BASE = import.meta.env.BASE_URL;

const STORY_SRCSET = [
  `${BASE}story-bg-640.jpg 640w`,
  `${BASE}story-bg-1080.jpg 1080w`,
  `${BASE}story-bg-1600.jpg 1600w`,
  `${BASE}story-bg.jpg 2000w`,
].join(', ');

export default function Story() {
  const mediaRef = useRef(null);

  // Subtle scroll parallax on the backdrop. Skipped for reduced motion and on
  // phones, where the backdrop becomes an in-flow image card instead.
  useEffect(() => {
    const media = mediaRef.current;
    if (!media) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (window.matchMedia('(max-width: 900px)').matches) {
      media.style.transform = '';
      return undefined;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = media.getBoundingClientRect();
      const half = window.innerHeight / 2;
      const offset = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - half) / half));
      media.style.transform = `translate3d(0, ${offset * -6}%, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const [lead, ...rest] = STORY_PARAGRAPHS;

  return (
    <section className="story section" id="story" aria-labelledby="story-title">
      <div className="story-media" ref={mediaRef} aria-hidden="true">
        <img
          className="story-bg"
          src={`${BASE}story-bg.jpg`}
          srcSet={STORY_SRCSET}
          sizes="(max-width: 900px) calc(100vw - 56px), 100vw"
          width="2000"
          height="1333"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="story-shade" aria-hidden="true" />

      <div className="container story-inner">
        <div className="story-grid">
          <div className="story-intro" data-reveal>
            <span className="story-index" aria-hidden="true">
              01
            </span>
            <p className="section-eyebrow">Who We Are</p>
            <h2 id="story-title" className="story-title">
              Our Story
            </h2>
            <p className="story-quote">&ldquo;{STORY_QUOTE}&rdquo;</p>

            <div className="story-badge" aria-hidden="true">
              <svg className="story-badge-ring" viewBox="0 0 120 120" role="presentation">
                <defs>
                  <path
                    id="story-circle"
                    d="M 60,60 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
                  />
                </defs>
                <text className="story-badge-text">
                  <textPath href="#story-circle" textLength="289" lengthAdjust="spacing">
                    JANBROZ · HUNZA · DANCE · JANBROZ · HUNZA ·
                  </textPath>
                </text>
              </svg>
              <span className="story-badge-mono">JB</span>
            </div>
          </div>

          <div className="story-body">
            <p className="story-lead" data-reveal>
              {lead}
            </p>
            {rest.map((paragraph, index) => (
              <p
                key={index}
                data-reveal
                style={{ '--reveal-delay': `${(index % 3) * 80}ms` }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
