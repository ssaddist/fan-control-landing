import Logo from './Logo.jsx';
import { useContent } from '../lib/i18n.jsx';
import './Footer.css';

export default function Footer() {
  const { footer, site } = useContent();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__brand">
          <Logo size={20} />
          <span>{site.name}</span>
        </p>

        <nav aria-label={footer.navLabel}>
          <ul className="footer__links">
            {footer.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="footer__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
