import { FaInstagram, FaFacebookF, FaYoutube } from 'react-icons/fa';
import { SOCIALS } from './data';

const ICONS = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  youtube: FaYoutube,
};

export default function SocialLinks({ className = '', showLabels = false }) {
  const classes = ['social-links', showLabels ? 'social-links--labels' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <ul className={classes}>
      {SOCIALS.map(({ label, icon, href }) => {
        const Icon = ICONS[icon];
        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label={label}
            >
              <Icon aria-hidden="true" />
              {showLabels && <span>{label}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
