import { DEFAULT_LOCALE, LOCALES } from '../data/content.js';
import { LANG_COOKIE, getCookie } from './cookies.js';

const ALIASES = {
  uk: 'uk',
  ru: 'ru',
  be: 'ru',
  kk: 'ru',
  ky: 'ru',
  uz: 'ru',
  hy: 'ru',
  az: 'ru',
  tg: 'ru',
  en: 'en',
};

export default function detectLocale() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (LOCALES.includes(fromUrl)) return fromUrl;

  const saved = getCookie(LANG_COOKIE);
  if (LOCALES.includes(saved)) return saved;

  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const tag of preferred) {
    const base = String(tag).toLowerCase().split('-')[0];
    if (ALIASES[base]) return ALIASES[base];
  }
  return DEFAULT_LOCALE;
}
