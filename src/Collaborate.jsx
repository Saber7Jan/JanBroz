import SocialLinks from './SocialLinks';
import './Collaborate.css';

export default function Collaborate() {
  return (
    <section className="collaborate section" id="collaborate" aria-labelledby="collaborate-title">
      <div className="container collaborate-inner">
        <header className="section-head section-head--center" data-reveal>
          <p className="section-eyebrow">Work With Us</p>
          <h2 id="collaborate-title" className="section-title">
            Let&rsquo;s collaborate
          </h2>
          <p className="section-intro">
            We&rsquo;re open to cultural festivals, university events, brand campaigns and creative
            collaborations. New performances and dates are always on the horizon, follow along for
            what&rsquo;s next, or reach out to bring JanBroz to your stage.
          </p>
        </header>

        <div className="collaborate-follow" data-reveal>
          <p className="collaborate-follow-label">Follow the journey</p>
          <SocialLinks className="collaborate-social" showLabels />
        </div>
      </div>
    </section>
  );
}
