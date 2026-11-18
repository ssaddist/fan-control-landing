import { LOCALES, LOCALE_SHORT } from '../data/content.js';
import { useI18n } from '../lib/i18n.jsx';
import './LanguageSwitcher.css';

export default function LanguageSwitcher({ className = '' }) {
  const { t, locale, setLocale } = useI18n();
  return (
    <div className={`lang ${className}`.trim()} role="group" aria-label={t.language.label}>
      {LOCALES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          className="lang__btn"
          aria-pressed={locale === code}
          aria-label={t.language.names[code]}
          title={t.language.names[code]}
          onClick={() => setLocale(code)}
        >
          {LOCALE_SHORT[code]}
        </button>
      ))}
    </div>
  );
}
