import { PageHeader } from './PageHeader';
import { HERO_IMG, SITE } from '@/lib/site';

/** Placeholder legal page. The final text is still to be supplied by the company. */
export function LegalPlaceholder({ title, sections }: { title: string; sections: string[] }) {
  return (
    <>
      <PageHeader title={title} image={HERO_IMG.legal} />
      <section className="section">
        <div className="container-site max-w-3xl">
          <p className="mb-8 rounded-lg border border-wheat bg-white p-5 text-sm text-ink">
            <strong>[to supply]</strong> The full {title.toLowerCase()} for {SITE.legalName} is being prepared. Questions in the meantime:{' '}
            <a href={`mailto:${SITE.email}`} className="font-bold underline">{SITE.email}</a>.
          </p>
          <div className="prose-site">
            {sections.map((s) => (
              <div key={s}>
                <h2 className="mt-8 mb-3 text-xl">{s}</h2>
                <p className="text-body-light italic">[to supply]</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
