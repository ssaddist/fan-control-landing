import { useEffect, useRef, useState } from 'react';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import Button from './Button.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import { useContent } from '../lib/i18n.jsx';
import './Header.css';

const DESKTOP_QUERY = '(min-width: 960px)';

export default function Header() {
  const { header, site } = useContent();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event) => event.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onChange);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''} ${open ? 'header--open' : ''}`}>
      <div className="container header__inner">
        <a href="#top" className="header__brand" aria-label={header.homeLabel} onClick={close}>
          <Logo size={22} />
          <span className="header__name" aria-hidden="true">
            {site.name}
          </span>
        </a>

        <nav id="site-nav" className="header__nav" aria-label={header.navLabel}>
          <ul className="header__links">
            {header.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="header__link" onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="header__tools">
            <LanguageSwitcher />
            <Button
              href={header.cta.href}
              variant="secondary"
              icon="github"
              className="header__cta"
              aria-label={header.cta.ariaLabel}
            >
              {header.cta.label}
            </Button>
          </div>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? header.menuClose : header.menuOpen}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  );
}
