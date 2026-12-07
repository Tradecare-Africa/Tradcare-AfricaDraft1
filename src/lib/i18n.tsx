'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'sw';
const LANG_KEY = 'tc-lang';

type LanguageContextValue = { lang: Lang; setLang: (l: Lang) => void };

const LanguageContext = createContext<LanguageContextValue>({ lang: 'en', setLang: () => {} });

/** Wraps the app. Persists the chosen language (localStorage key 'tc-lang') and keeps <html lang> in sync. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'sw') setLangState(saved);
    } catch { /* storage unavailable */ }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { window.localStorage.setItem(LANG_KEY, l); } catch { /* storage unavailable */ }
  };

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

/**
 * Renders `en` or `sw` depending on the current language.
 * Use inline for data-driven copy inside server components, e.g. `<Localized en={p.title} sw={p.titleSw} />`.
 */
export function Localized({ en, sw }: { en: string; sw: string }) {
  const { lang } = useLanguage();
  return <>{lang === 'sw' ? sw : en}</>;
}

export type UIStrings = Record<string, string>;

/** Shared UI chrome strings: nav, header, footer, ecosystem bar. Page body copy is translated per-page. */
export const UI_STRINGS: Record<Lang, UIStrings> = {
  en: {
    navHome: 'Home',
    navAbout: 'About',
    navPartners: 'Our Partners & Network',
    navEcosystem: 'Service Ecosystem',
    navImpact: 'Impact',
    navFounder: 'Founder',
    navTeam: 'Team',
    navContact: 'Contact',
    callUs: 'Call Us',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    company: 'A Tradecare Africa company',
    companyShort: 'Tradecare Africa',
    ourEcosystem: 'Our ecosystem',
    footerDownloads: 'Downloads',
    footerNewsletter: 'Newsletter',
    footerContact: 'Contact',
    getDirections: 'Get directions',
    newsletterIntro: 'Updates on our products, programmes and impact.',
    newsletterPlaceholder: 'Your email address',
    newsletterSubscribe: 'Subscribe',
    newsletterSubscribing: 'Subscribing…',
    newsletterThanks: 'Thank you — you are subscribed to Tradecare updates.',
    footerProducts: 'Products',
    footerEcosystemCol: 'Ecosystem',
    footerCompany: 'Company',
    footerLegal: 'Legal',
    footerHowConnect: 'How the products connect',
    footerFindSolution: 'Find your solution',
    footerPartners: 'Partners',
    footerPrivacy: 'Privacy',
    footerTerms: 'Terms',
    footerCookies: 'Cookies',
    footerPartOfEcosystem: 'Part of the Tradecare Africa ecosystem',
  },
  sw: {
    navHome: 'Nyumbani',
    navAbout: 'Kuhusu Sisi',
    navPartners: 'Washirika na Mtandao Wetu',
    navEcosystem: 'Mfumo wa Huduma',
    navImpact: 'Matokeo',
    navFounder: 'Mwanzilishi',
    navTeam: 'Timu',
    navContact: 'Wasiliana Nasi',
    callUs: 'Tupigie',
    openMenu: 'Fungua menyu',
    closeMenu: 'Funga menyu',
    company: 'Kampuni ya Tradecare Africa',
    companyShort: 'Tradecare Africa',
    ourEcosystem: 'Mfumo wetu',
    footerDownloads: 'Vipakuliwa',
    footerNewsletter: 'Jarida',
    footerContact: 'Wasiliana Nasi',
    getDirections: 'Pata Maelekezo',
    newsletterIntro: 'Taarifa kuhusu bidhaa, programu na matokeo yetu.',
    newsletterPlaceholder: 'Barua pepe yako',
    newsletterSubscribe: 'Jisajili',
    newsletterSubscribing: 'Inasajili…',
    newsletterThanks: 'Asante — umesajiliwa kupokea taarifa za Tradecare.',
    footerProducts: 'Bidhaa',
    footerEcosystemCol: 'Mfumo wa Huduma',
    footerCompany: 'Kampuni',
    footerLegal: 'Kisheria',
    footerHowConnect: 'Jinsi bidhaa zinavyounganishwa',
    footerFindSolution: 'Tafuta Suluhisho Lako',
    footerPartners: 'Washirika',
    footerPrivacy: 'Faragha',
    footerTerms: 'Masharti',
    footerCookies: 'Vidakuzi',
    footerPartOfEcosystem: 'Sehemu ya mfumo wa Tradecare Africa',
  },
} as const;

/**
 * Translates the fixed nav/footer labels keyed by href (Home, About, Service Ecosystem, Impact,
 * Founder, Team, Contact, Our Partners & Network). Any other href (dynamic product/case links,
 * ecosystem sub-links, legal pages) falls back to its given English label.
 */
export function chromeLabel(href: string, label: string, lang: Lang) {
  const t = UI_STRINGS[lang];
  switch (href) {
    case '/': return t.navHome;
    case '/about': return t.navAbout;
    case '/about#partners': return t.navPartners;
    case '/service-ecosystem': return t.navEcosystem;
    case '/projects': return t.navImpact;
    case '/founder': return t.navFounder;
    case '/team': return t.navTeam;
    case '/contact': return t.navContact;
    default: return label;
  }
}
