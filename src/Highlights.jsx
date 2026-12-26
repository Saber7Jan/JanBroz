import { FiArrowUpRight } from 'react-icons/fi';
import { HIGHLIGHTS } from './data';
import './Highlights.css';

export default function Highlights() {
  return (
    <section className="highlights section" id="highlights" aria-labelledby="highlights-title">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="section-eyebrow">Selected Work</p>
          <h2 id="highlights-title" className="section-title">
            Performance Highlights
          </h2>
          <p className="section-intro">
            A few moments we&rsquo;re proud of — tap any piece to watch the full performance.
          </p>
        </header>

        <div className="gallery">
          {HIGHLIGHTS.map((item, index) => (
            <article
              key={item.id}
              className="piece"
              data-reveal
              style={{ '--reveal-delay': `${(index % 2) * 110}ms` }}
            >
              <a
                className="piece-link"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.event} — ${item.cta}`}
              >
                <div className="piece-media" style={{ aspectRatio: item.aspect }}>
                  <img
                    className="piece-img"
                    src={`${import.meta.env.BASE_URL}${item.poster}`}
                    alt={`JanBroz performing at ${item.event}`}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: item.position }}
                  />
                  <span className="piece-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="piece-arrow" aria-hidden="true">
                    <FiArrowUpRight />
                  </span>
                </div>

                <div className="piece-body">
                  <span className="piece-date">{item.date}</span>
                  <h3 className="piece-title">{item.event}</h3>
                  <p className="piece-desc">{item.description}</p>
                  <span className="piece-cta">
                    {item.cta}
                    <FiArrowUpRight aria-hidden="true" />
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
