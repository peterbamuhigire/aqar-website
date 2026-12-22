export type Language = 'en' | 'fr';
export const languages: Language[] = ['en', 'fr'];
export const defaultLang: Language = 'en';

// Labels for language switcher
export const languageLabels: Record<Language, string> = {
  en: 'English',
  fr: 'Fran\u00e7ais',
};

// OG locales
export const ogLocales: Record<Language, string> = {
  en: 'en_GB',
  fr: 'fr_FR',
};

// Stable route key -> localized slug. This single map drives canonical URLs,
// hreflang, language switching, and internal links.
export const routeMap: Record<string, Record<Language, string>> = {
  features: { en: 'features', fr: 'fonctionnalites' },
  about: { en: 'about', fr: 'a-propos' },
  blog: { en: 'blog', fr: 'blog' },
  contact: { en: 'contact', fr: 'contact' },
  demo: { en: 'demo', fr: 'demo' },
  terms: { en: 'terms', fr: 'conditions' },
  privacy: { en: 'privacy', fr: 'confidentialite' },
  'blog/choosing-property-management-company': { en: 'blog/choosing-property-management-company', fr: 'blog/choisir-societe-gestion-immobiliere' },
  'blog/marketing-rental-properties': { en: 'blog/marketing-rental-properties', fr: 'blog/commercialiser-proprietes-locatives' },
  'blog/property-management-agreement': { en: 'blog/property-management-agreement', fr: 'blog/contrat-gestion-immobiliere' },
};

// Get the localized path for a given page and language
export function getLocalizedPath(page: string, lang: Language): string {
  if (page === '' || page === '/') return `/${lang}/`;
  const route = routeMap[page];
  if (route) return `/${lang}/${route[lang]}/`;
  return `/${lang}/${page}/`;
}

export function getPageKeyFromPath(pathname: string): string {
  const cleanPath = pathname.replace(/^\/+|\/+$/g, '');
  const [langSegment, ...slugParts] = cleanPath.split('/');

  if (!langSegment || !isValidLang(langSegment)) return '';
  if (slugParts.length === 0) return '';

  const localizedSlug = slugParts.join('/');
  const match = Object.entries(routeMap).find(([, localized]) => localized[langSegment] === localizedSlug);

  return match ? match[0] : localizedSlug;
}

// Get the path for hreflang from a page key
export function getHrefLangPath(lang: Language, pageKey: string): string {
  return getLocalizedPath(pageKey, lang);
}

// Get the alternate language
export function getAlternateLang(lang: Language): Language {
  return lang === 'en' ? 'fr' : 'en';
}

// Validate language
export function isValidLang(lang: string): lang is Language {
  return languages.includes(lang as Language);
}

/** Format an ISO date (YYYY-MM-DD) for display, e.g. "21 May 2025" / "21 mai 2025". */
export function formatDate(iso: string, lang: Language): string {
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}
