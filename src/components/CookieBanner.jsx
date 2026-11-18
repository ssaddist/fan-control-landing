import { useI18n } from '../lib/i18n.jsx';
import './CookieBanner.css';

export default function CookieBanner() {
  const { t, consent, setConsent } = useI18n();
  const open = consent === null;

  if (!open) return null;

  return (
    <section className="cookies" aria-labelledby="cookies-title">
      <div className="cookies__body">
        <h2 id="cookies-title" className="cookies__title">
          {t.cookies.title}
        </h2>
        <p className="cookies__text">{t.cookies.text}</p>
      </div>
      <div className="cookies__actions">
        <button type="button" className="btn btn--secondary cookies__btn" onClick={() => setConsent('essential')}>
          {t.cookies.decline}
        </button>
        <button type="button" className="btn btn--primary cookies__btn" onClick={() => setConsent('all')}>
          {t.cookies.accept}
        </button>
      </div>
    </section>
  );
}
