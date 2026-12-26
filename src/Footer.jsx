import SocialLinks from './SocialLinks';
import { SITE } from './data';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">{SITE.name}</span>
          <p className="footer-tagline">{SITE.tagline}</p>
        </div>
        <SocialLinks className="footer-social" />
        <p className="footer-copy">&copy; {year} JanBroz · From Hunza, with rhythm.</p>
      </div>
    </footer>
  );
}
