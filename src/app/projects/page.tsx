import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { PAST_PARTNERS, PAST_PROJECTS } from '@/data/companyContent';
import { HERO_IMG, IMG, projectList } from '@/lib/site';
import { PageHeader } from '@/components/PageHeader';
import { ImageCard } from '@/components/ImageCard';
import { SectionTitle } from '@/components/SectionTitle';

export const metadata: Metadata = {
  title: 'Impact',
  description:
    'Programmes and case studies from Tradecare Africa: Kinale Farmers Association, the IDH extension pilot, Fresh Produce Exporters Association, Dutch Embassy Safe Food Systems, Embu and Lari.',
};

export default function ProjectsPage() {
  const featured = projectList.find((p) => p.featured);
  const rest = projectList.filter((p) => p !== featured);
  return (
    <>
      <PageHeader title="Proven Impact" image={HERO_IMG.projects} />
      <section className="section">
        <div className="container-site">
          <SectionTitle eyebrow="Programmes & Case Studies" title="Results in the field"
            intro="Programmes delivered with farmer groups, industry associations and development partners, and live deployments of the Tradecare products." />

          {featured && (
            <article className="card mb-10 grid overflow-hidden lg:grid-cols-2">
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-80">
                <Image quality={90} src={featured.image} alt={featured.imageAlt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6 sm:p-10">
                <span className="eyebrow">Featured case</span>
                <h3 className="mb-3 text-2xl">{featured.title}</h3>
                <p className="mb-5">{featured.summary}</p>
                {featured.scope && (
                  <ul className="mb-6 flex flex-wrap gap-2">
                    {featured.scope.map((s) => <li key={s} className="rounded-full bg-primary-tint px-3 py-1 text-xs font-bold text-primary-dark">{s}</li>)}
                  </ul>
                )}
                <dl className="mb-6 grid grid-cols-2 gap-4">
                  {featured.metrics.map((m) => (
                    <div key={m.label}>
                      <dd className="text-3xl font-extrabold text-primary-dark">{m.value}</dd>
                      <dt className="text-sm">{m.label}</dt>
                    </div>
                  ))}
                </dl>
                <Link href={featured.href} className="btn-primary">Read the case <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </article>
          )}

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <ImageCard key={p.id} href={p.href} image={p.image} imageAlt={p.imageAlt} kicker={p.period} title={p.title} text={p.summary} cta="Read the case" />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-site">
          <SectionTitle eyebrow="Implemented Projects" title="Earlier projects"
            intro="Earlier programmes in which Tradecare helped SMEs organise their supply chains, build lasting relationships with farmers and suppliers, and improve their systems for growth and compliance." />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PAST_PROJECTS.map((p) => (
              <article key={p.title} className="card flex flex-col overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image quality={90} src={p.image} alt={p.title} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="eyebrow">{p.category}</span>
                  <h3 className="mb-2 text-lg">{p.title}</h3>
                  <p className="mb-3 text-xs text-body-light">{p.period}</p>
                  <p className="text-sm">{p.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-10 text-sm"><span className="font-bold text-ink">Partners and collaborators:</span> {PAST_PARTNERS.join(' · ')}</p>
        </div>
      </section>
    </>
  );
}
