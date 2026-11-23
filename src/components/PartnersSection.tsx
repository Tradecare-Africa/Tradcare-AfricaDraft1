import Image from 'next/image';
import { PARTNERS, PARTNER_NETWORK, PARTNER_NETWORK_INTRO } from '@/data/companyContent';
import { SectionTitle } from './SectionTitle';

/**
 * Partners grid used on Home and About.
 * Logos come from public/images where we have them; everyone else gets a clean text tile.
 * `detailed` also shows the React Cert Africa card (About page).
 */
export function PartnersSection({ id = 'partners', detailed = false, className = 'section' }: { id?: string; detailed?: boolean; className?: string }) {
  return (
    <section id={id} className={`${className} scroll-mt-28`} aria-labelledby={`${id}-title`}>
      <div className="container-site">
        <SectionTitle eyebrow="Partners" title={<span id={`${id}-title`}>Who we work with</span>} intro={PARTNER_NETWORK_INTRO} />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {PARTNERS.map((p) => {
            const inner = (
              <>
                {p.logo ? (
                  <span className="relative block h-14 w-full">
                    <Image src={p.logo} alt={`${p.name} logo`} fill sizes="(min-width:1024px) 16vw, 40vw" className="object-contain" />
                  </span>
                ) : (
                  <span className="flex h-14 items-center text-center text-base leading-tight font-extrabold text-ink">{p.name}</span>
                )}
                <span className="mt-3 block text-center text-xs text-body-light">
                  {p.logo && <span className="sr-only">{p.name}: </span>}
                  {p.role}
                </span>
              </>
            );
            return (
              <li key={p.name}>
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noopener" className="flex h-full flex-col items-center justify-center rounded-lg border border-line bg-white p-5 transition hover:border-primary">
                    {inner}
                  </a>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center rounded-lg border border-line bg-white p-5">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>

        {detailed && (
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {PARTNER_NETWORK.map((s) => (
              <article key={s.name} className="card overflow-hidden">
                <div className="relative aspect-[16/9] bg-white">
                  <Image quality={90} src={s.image} alt={`${s.name} logo`} fill sizes="(min-width:768px) 50vw, 100vw" className="object-contain" />
                </div>
                <div className="p-5 sm:p-8">
                  <span className="eyebrow">{s.role}</span>
                  <h3 className="mb-4 text-xl">{s.name}</h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm">{s.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                  {s.href && <a href={s.href} target="_blank" rel="noopener" className="mt-5 inline-flex min-h-11 items-center text-sm font-bold text-primary underline hover:text-primary-dark">Visit website</a>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
