'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { PRODUCT_SITES } from '@/lib/site';
import { ProductMark } from './ProductMark';
import { productTheme } from '@/lib/productColors';
import { UI_STRINGS, useLanguage, type Lang } from '@/lib/i18n';

/**
 * Thin bar above the header: "A Tradecare Africa company · Our ecosystem ▾ · EN / SW".
 * The ecosystem menu links to the five product websites (URLs in PRODUCT_SITES, src/lib/site.ts).
 */
export function EcosystemBar() {
  const [open, setOpen] = useState(false);
  const { lang, setLang: chooseLang } = useLanguage();
  const t = UI_STRINGS[lang];
  const menuId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!wrapRef.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus(); } };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div className="bg-ink-bg text-xs text-link-light">
      <div className="container-site flex min-h-10 items-center justify-between gap-3">
        <p className="truncate">
          <span className="hidden sm:inline">{t.company}</span>
          <span className="sm:hidden">{t.companyShort}</span>
        </p>
        <div className="flex items-center gap-1 sm:gap-4">
          <div ref={wrapRef} className="sm:relative">
            <button ref={btnRef} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls={menuId}
              className="flex min-h-10 items-center gap-1 px-2 font-bold text-white transition hover:text-link-light">
              {t.ourEcosystem}
              <ChevronDown className={`h-3.5 w-3.5 transition ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            <div id={menuId} hidden={!open}
              className="absolute inset-x-0 top-full z-[60] mt-px bg-white p-2 text-body shadow-xl sm:inset-x-auto sm:right-0 sm:w-80 sm:rounded-b-lg">
              <p className="px-3 pt-2 pb-1 text-[0.6875rem] font-bold tracking-[0.05em] text-body-light uppercase">{t.ourEcosystem}</p>
              <ul>
                {PRODUCT_SITES.map((p) => {
                  return (
                    <li key={p.slug} {...productTheme(p.slug)}>
                      <a href={p.url} target="_blank" rel="noopener" onClick={() => setOpen(false)}
                        className="flex min-h-11 items-center gap-3 rounded-md px-3 py-2.5 transition hover:bg-product-tint">
                        <ProductMark slug={p.slug} className="h-10 w-10" iconSize="h-5 w-5" />
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-bold text-ink">{p.name}</span>
                          <span className="block text-xs text-body-light">{p.oneLiner}</span>
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-body-light" aria-hidden="true" />
                        <span className="sr-only">(opens the {p.name} website in a new tab)</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <span aria-hidden="true" className="hidden text-white/30 sm:inline">·</span>
          <div role="group" aria-label="Language" className="flex items-center">
            {(['en', 'sw'] as const).map((l, i) => (
              <span key={l} className="flex items-center">
                {i > 0 && <span aria-hidden="true" className="text-white/40">/</span>}
                <button type="button" onClick={() => chooseLang(l)} aria-pressed={lang === l}
                  lang={l} aria-label={l === 'en' ? 'English' : 'Kiswahili'}
                  className={`flex min-h-10 min-w-8 items-center justify-center px-1 font-bold uppercase transition ${lang === l ? 'text-white underline underline-offset-4' : 'text-link-light/70 hover:text-white'}`}>
                  {l}
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
