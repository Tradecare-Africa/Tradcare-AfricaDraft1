'use client';

import Link from 'next/link';
import Image from 'next/image';
import { BadgeCheck, Download, ExternalLink, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { ECOSYSTEM_PATH, LOCATION, PRODUCT_SITES, SITE } from '@/lib/site';
import { UI_STRINGS, useLanguage } from '@/lib/i18n';
import { Socials } from './Socials';
import { NewsletterForm } from './NewsletterForm';

const ECOSYSTEM_LINKS = [
  { label: 'Our ecosystem', href: ECOSYSTEM_PATH },
  { label: 'How the products connect', href: '/#control-tower' },
  { label: 'Find your solution', href: '/#find-your-solution' },
];

const COMPANY_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Impact', href: '/projects' },
  { label: 'Partners', href: '/about#partners' },
  { label: 'Founder', href: '/founder' },
  { label: 'Team', href: '/team' },
  { label: 'Contact', href: '/contact' },
];

const LEGAL_LINKS = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Cookies', href: '/cookies' },
];

/** Translates every footer link label by href; falls back to the given English label for anything not listed (dynamic product links). */
function footerLabel(href: string, label: string, t: (typeof UI_STRINGS)['en']) {
  switch (href) {
    case ECOSYSTEM_PATH: return t.ourEcosystem;
    case '/#control-tower': return t.footerHowConnect;
    case '/#find-your-solution': return t.footerFindSolution;
    case '/about': return t.navAbout;
    case '/projects': return t.navImpact;
    case '/about#partners': return t.footerPartners;
    case '/founder': return t.navFounder;
    case '/team': return t.navTeam;
    case '/contact': return t.navContact;
    case '/privacy': return t.footerPrivacy;
    case '/terms': return t.footerTerms;
    case '/cookies': return t.footerCookies;
    default: return label;
  }
}

const linkCls = 'inline-flex min-h-11 items-center gap-1.5 py-1 transition hover:text-white sm:min-h-9';

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title}>
      <h3 className="mb-3 text-xs font-bold tracking-[0.05em] text-white uppercase">{title}</h3>
      <ul className="text-sm">{children}</ul>
    </nav>
  );
}

export function Footer() {
  const { lang } = useLanguage();
  const t = UI_STRINGS[lang];
  return (
    <footer className="bg-ink-bg text-link-light">
      <div className="container-site grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.3fr_2fr]">
        {/* Brand, badge, newsletter */}
        <div>
          <Link href="/" aria-label={`${SITE.name} home`} className="inline-block">
            <Image quality={90} src={SITE.logoLight} alt={SITE.name} width={1200} height={464} className="mb-4 h-16 w-auto" />
          </Link>
          <p className="mb-4 text-sm">{SITE.tagline}</p>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-xs font-bold text-white">
            <BadgeCheck className="h-4 w-4 text-wheat" aria-hidden="true" /> {t.footerPartOfEcosystem}
          </p>
          <h3 className="mb-3 text-xs font-bold tracking-[0.05em] text-white uppercase">{t.footerNewsletter}</h3>
          <NewsletterForm />
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <Column title={t.footerProducts}>
            {PRODUCT_SITES.map((p) => (
              <li key={p.slug}>
                <a href={p.url} target="_blank" rel="noopener" className={linkCls}>
                  {p.name} <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </Column>
          <Column title={t.footerEcosystemCol}>
            {ECOSYSTEM_LINKS.map((l) => <li key={l.href}><Link href={l.href} className={linkCls}>{footerLabel(l.href, l.label, t)}</Link></li>)}
          </Column>
          <Column title={t.footerCompany}>
            {COMPANY_LINKS.map((l) => <li key={l.href}><Link href={l.href} className={linkCls}>{footerLabel(l.href, l.label, t)}</Link></li>)}
          </Column>
          <Column title={t.footerLegal}>
            {LEGAL_LINKS.map((l) => <li key={l.href}><Link href={l.href} className={linkCls}>{footerLabel(l.href, l.label, t)}</Link></li>)}
          </Column>
        </div>
      </div>

      {/* Contact, socials, downloads */}
      <div className="border-t border-white/10">
        <div className="container-site grid gap-6 py-8 text-sm md:grid-cols-[2fr_1fr] md:items-start">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            <li>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className={linkCls}>
                <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" /> {SITE.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={`${linkCls} break-all`}>
                <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" /> {SITE.email}
              </a>
            </li>
            <li>
              {/* TODO(confirm): address text unchanged; only the map pin moved to -1.2283976, 36.7431617 */}
              <a href={LOCATION.mapsUrl} target="_blank" rel="noopener" className={linkCls}>
                <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" /> {SITE.address} · {SITE.fieldHubs}
              </a>
            </li>
            <li>
              <a href={LOCATION.directionsUrl} target="_blank" rel="noopener" className={`${linkCls} font-bold text-white underline underline-offset-4`}>
                <Navigation className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" /> {t.getDirections}
              </a>
            </li>
            {SITE.downloads.map((d) => (
              <li key={d.href}>
                <a href={d.href} target="_blank" rel="noopener" className={linkCls}>
                  <Download className="h-4 w-4 text-primary" aria-hidden="true" /> {d.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="md:justify-self-end"><Socials size="md" /></div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm">
        <div className="container-site">
          © {new Date().getFullYear()} {SITE.legalName}. All rights reserved. · Founded 2014 by Joyce Wambui Gema
        </div>
      </div>
    </footer>
  );
}
