import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, Compass, Target, X } from 'lucide-react';
import { COMPETITOR_COMPARISON, FOUNDER_DATA, MARKET_DATA } from '@/data/tradecareData';
import { SITE } from '@/lib/site';
import {
  CORE_VALUES, MISSION, NUTRITION_GARDEN_PHOTOS, PROGRAMME_EXPERIENCE, PROGRAMME_EXPERIENCE_INTRO,
  RESEARCH_PORTFOLIO, TRACK_RECORD, VISION, WHY_CHOOSE_US, WHY_CHOOSE_US_INTRO,
} from '@/data/companyContent';
import { PageHeader } from '@/components/PageHeader';
import { ServicesSidebar } from '@/components/ServicesSidebar';
import { SectionTitle } from '@/components/SectionTitle';
import { PartnersSection } from '@/components/PartnersSection';

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Tradecare Africa: our mission, vision and values, our programme and research track record, and the partners we work with across Kenya and East Africa.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Tradecare Africa" image="/images/african-agriculture/african-field-worker.jpg" />

      {/* Who we are */}
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <span className="eyebrow">Who We Are</span>
            <h2 className="mb-6">{SITE.tagline}</h2>
            <div className="prose-site">
              <p>{SITE.description}</p>
              <p>{WHY_CHOOSE_US_INTRO}</p>
            </div>
            <Link href="/founder" className="card mt-8 flex items-center justify-between gap-4 p-5 transition hover:border-primary">
              <span>
                <span className="eyebrow">Our Founder</span>
                <span className="block font-bold text-ink">Meet {FOUNDER_DATA.name}, {FOUNDER_DATA.role}</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            </Link>
          </div>
          <ServicesSidebar />
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section bg-white" aria-labelledby="mission-vision">
        <div className="container-site">
          <SectionTitle eyebrow="Mission and Vision" title={<span id="mission-vision">Why we exist, and where we are going.</span>} />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border-l-4 border-primary bg-cream p-8">
              <Target className="mb-4 h-8 w-8 text-primary" aria-hidden="true" />
              <h3 className="mb-3 text-xl">Our mission</h3>
              <p className="text-lg text-ink">{MISSION}</p>
            </div>
            <div className="rounded-lg border-l-4 border-secondary bg-cream p-8">
              <Compass className="mb-4 h-8 w-8 text-secondary" aria-hidden="true" />
              <h3 className="mb-3 text-xl">Our vision</h3>
              <p className="text-lg text-ink">{VISION}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="section">
        <div className="container-site">
          <SectionTitle eyebrow="Core Values" title="What guides our work" />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((v, i) => (
              <li key={v.title} className="rounded-lg bg-white p-6 shadow-md">
                <span className="text-3xl font-extrabold text-primary">0{i + 1}</span>
                <h3 className="mt-3 mb-2 text-lg">{v.title}</h3>
                <p className="mb-2 text-sm font-bold text-ink">{v.short}</p>
                <p className="text-sm">{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Track record */}
      <section className="section bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Track Record</span>
            <h2 className="mb-6">{SITE.legalName} in numbers</h2>
            <div className="grid grid-cols-2 gap-6">
              {TRACK_RECORD.map((s) => (
                <div key={s.label} className="rounded-lg bg-cream p-6">
                  <p className="text-4xl font-extrabold text-primary">{s.value}</p>
                  <p className="mt-1 text-sm font-bold text-ink">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle eyebrow="Why Tradecare" title="Why partners work with us" />
            <ul className="space-y-6">
              {WHY_CHOOSE_US.map((w) => (
                <li key={w.title}>
                  <h3 className="mb-2 text-lg">{w.title}</h3>
                  <p className="text-sm">{w.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Programme & research experience (formerly "Consulting") */}
      <section className="section">
        <div className="container-site">
          <SectionTitle eyebrow="Programme & Research Experience" title="Our track record in programmes and research" intro={PROGRAMME_EXPERIENCE_INTRO} />
          <div className="grid gap-8 md:grid-cols-2">
            {PROGRAMME_EXPERIENCE.map((s) => (
              <article key={s.title} className="card p-8">
                <h3 className="mb-3 text-xl">{s.title}</h3>
                <p className="mb-4 text-sm">{s.summary}</p>
                <ul className="list-disc space-y-2 pl-5 text-sm">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {NUTRITION_GARDEN_PHOTOS.map((src, i) => (
              <div key={src} className="relative aspect-square overflow-hidden rounded-lg">
                <Image quality={90} src={src} alt={`Agri-nutrition garden built by Tradecare, photo ${i + 1}`} fill sizes="(min-width:640px) 16vw, 33vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-site">
          <SectionTitle eyebrow="Research and Impact Studies" title="Research portfolio" />
          <div className="overflow-x-auto rounded-lg shadow-md">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-ink-bg text-white">
                <tr>
                  <th scope="col" className="px-5 py-4">Period</th>
                  <th scope="col" className="px-5 py-4">Country</th>
                  <th scope="col" className="px-5 py-4">Summary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line bg-white">
                {RESEARCH_PORTFOLIO.map((r) => (
                  <tr key={r.summary}>
                    <td className="px-5 py-4 align-top font-bold whitespace-nowrap text-ink">{r.period}</td>
                    <td className="px-5 py-4 align-top">{r.country}</td>
                    <td className="px-5 py-4">{r.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <PartnersSection detailed />

      {/* Investor material: out of scope for this pass, kept as-is. */}
      <section className="section bg-white">
        <div className="container-site">
          <SectionTitle eyebrow="Market Opportunity" title="Sizing the market" />
          <div className="grid gap-6 md:grid-cols-3">
            {[MARKET_DATA.tam, MARKET_DATA.sam, MARKET_DATA.som].map((m) => (
              <div key={m.label} className="rounded-lg bg-cream p-8 shadow-md">
                <p className="text-4xl font-extrabold text-primary">{m.value}</p>
                <p className="mt-2 font-bold text-ink">{m.label}</p>
                <p className="mt-2 text-sm">{m.subtext}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MARKET_DATA.revenueDrivers.map((r) => (
              <div key={r.stream} className="rounded-lg border border-line p-6">
                <span className="eyebrow">{r.division}</span>
                <p className="font-bold text-ink">{r.stream}</p>
                <p className="mt-2 text-sm">{r.formula}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <SectionTitle eyebrow="Competitive Defensibility" title="One company runs all 5 stages. Nobody else in Kenya does." />
          <div className="overflow-x-auto rounded-lg bg-white shadow-md">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-ink-bg text-white">
                <tr>
                  <th scope="col" className="px-5 py-4">Provider</th>
                  {COMPETITOR_COMPARISON.stages.map((s) => <th key={s} scope="col" className="px-3 py-4 text-center">{s}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {COMPETITOR_COMPARISON.entities.map((e) => (
                  <tr key={e.name} className={e.highlight ? 'bg-primary-tint' : ''}>
                    <th scope="row" className="px-5 py-4 font-normal">
                      <span className="block font-bold text-ink">{e.name}</span>
                      <span className="text-xs text-body-light">{e.type} · {e.note}</span>
                    </th>
                    {e.stages.map((on, i) => (
                      <td key={i} className="px-3 py-4 text-center">
                        {on ? <Check className="mx-auto h-5 w-5 text-primary" aria-label="Yes" /> : <X className="mx-auto h-5 w-5 text-line" aria-label="No" />}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
