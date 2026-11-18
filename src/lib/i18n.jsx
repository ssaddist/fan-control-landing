import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { content } from '../data/content.js';
import detectLocale from './detectLocale.js';
import { CONSENT_COOKIE, LANG_COOKIE, deleteCookie, getCookie, setCookie } from './cookies.js';

const I18nContext = createContext(null);

function setMeta(selector, value) {
  document.querySelector(selector)?.setAttribute('content', value);
}

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(detectLocale);
  const [consent, setConsentState] = useState(() => getCookie(CONSENT_COOKIE));
  const t = content[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.title;
    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', t.meta.title);
    setMeta('meta[property="og:description"]', t.meta.description);
    setMeta('meta[property="og:locale"]', t.meta.ogLocale);
  }, [locale, t]);

  useEffect(() => {
    if (consent === 'all') setCookie(LANG_COOKIE, locale);
    else deleteCookie(LANG_COOKIE);
  }, [consent, locale]);

  const setLocale = useCallback((next) => {
    if (!content[next]) return;
    setLocaleState(next);
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', next);
      history.replaceState(null, '', url);
    }
  }, []);

  const setConsent = useCallback((value) => {
    setCookie(CONSENT_COOKIE, value);
    setConsentState(value);
  }, []);

  const value = useMemo(
    () => ({ t, locale, setLocale, consent, setConsent }),
    [t, locale, setLocale, consent, setConsent],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useContent() {
  return useContext(I18nContext).t;
}

export function useI18n() {
  return useContext(I18nContext);
}
