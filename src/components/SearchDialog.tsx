'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Search, X } from 'lucide-react';
import { searchSite } from '@/lib/searchIndex';

/** Header search: a button that opens a simple client-side search dialog (also opens with Ctrl/⌘+K or "/"). */
export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchSite(q), [q]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) { d.showModal(); inputRef.current?.focus(); }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable;
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const close = () => { setOpen(false); setQ(''); };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="Search the site"
        className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition hover:bg-cream hover:text-primary">
        <Search className="h-5 w-5" aria-hidden="true" />
      </button>
      <dialog ref={dialogRef} onClose={close} aria-label="Search the site"
        onClick={(e) => { if (e.target === dialogRef.current) close(); }}
        className="m-0 mx-auto mt-[10vh] w-[calc(100%-2rem)] max-w-xl rounded-xl bg-white p-0 text-body shadow-2xl backdrop:bg-black/60">
        <div className="flex items-center gap-2 border-b border-line px-4">
          <Search className="h-5 w-5 shrink-0 text-body-light" aria-hidden="true" />
          <label htmlFor="site-search" className="sr-only">Search pages, products and programmes</label>
          <input ref={inputRef} id="site-search" type="search" value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="Search pages, products and programmes" autoComplete="off"
            className="min-h-14 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-body-light [&::-webkit-search-cancel-button]:appearance-none" />
          <button type="button" onClick={close} aria-label="Close search" className="flex h-11 w-11 items-center justify-center rounded-md text-body-light transition hover:text-ink">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2" aria-live="polite">
          {q.trim() === '' ? (
            <p className="px-3 py-6 text-center text-sm text-body-light">Type to search, for example “T-Cert”, “Kinale” or “certification”.</p>
          ) : results.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-body-light">No results for “{q}”.</p>
          ) : (
            <ul>
              {results.map((r) => {
                const inner = (
                  <>
                    <span className="block text-[0.6875rem] font-bold tracking-[0.05em] text-body-light uppercase">{r.group}</span>
                    <span className="flex items-center gap-1.5 font-bold text-ink">{r.title}{r.external && <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}</span>
                    <span className="line-clamp-2 block text-sm">{r.description}</span>
                  </>
                );
                const cls = 'block rounded-md px-3 py-3 transition hover:bg-cream focus:bg-cream';
                return (
                  <li key={r.href + r.title}>
                    {r.external
                      ? <a href={r.href} target="_blank" rel="noopener" onClick={close} className={cls}>{inner}<span className="sr-only"> (opens in a new tab)</span></a>
                      : <Link href={r.href} onClick={close} className={cls}>{inner}</Link>}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </dialog>
    </>
  );
}
