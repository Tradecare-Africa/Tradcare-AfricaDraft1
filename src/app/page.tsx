import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Suspense } from 'react';
import { ArrowRight, Check, ExternalLink, Mail, MapPin, Quote, X } from 'lucide-react';
import { IMG, PRODUCT_SITES, SITE, ecosystemList, projectList } from '@/lib/site';
import { productTheme } from '@/lib/productColors';
import { PRODUCT_ICONS } from '@/lib/productIcons';
import { CONTROL_TOWER_COMPARISON, DATA_FLOWS, HOME_PROBLEMS, MISSION, TESTIMONIALS, VISION } from '@/data/companyContent';
import { HeroSlider, type Slide } from '@/components/home/HeroSlider';
import { CountUp } from '@/components/CountUp';
import { SectionTitle } from '@/components/SectionTitle';
import { ImageCard } from '@/components/ImageCard';
import { PartnersSection } from '@/components/PartnersSection';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: { absolute: 'Tradecare Africa · One company. The whole chain.' },
  description:
    'Tradecare Africa connects farmers, businesses and buyers through five integrated products: Tradecare Academy, Zao Safi, Farm Data Pod, T-Cert and Tradecare Market, linked by one shared data backbone.',
};

/** Hero image per product, chosen so the picture matches the slide's word (Train → training, Assure → inspection…). */
const HERO_IMAGES: Record<(typeof ecosystemList)[number]['slug'], { src: string; alt: string }> = {
  academy: { src: '/images/academy_training_field_1793344044305.jpg', alt: 'Tradecare Academy trainer leading a field training session with smallholder farmers' },
  zaosafi: { src: '/images/zao_safi_harvest_1793344045547.jpg', alt: 'Farmer with crates of freshly harvested avocados and vegetables' },
  farmdatapod: { src: '/images/farm_data_pod_digital_1793344046730.jpg', alt: 'Field officer recording farm data on a tablet in an orchard' },
  tcert: { src: '/images/tcert_inspection_audit_1793344046749.jpg', alt: 'Quality inspector checking produce on a packhouse line' },
  market: { src: '/images/market_export_packhouse_1793344064517.jpg', alt: 'Packed produce being loaded for market at a cold-chain warehouse' },
};

const slides: Slide[] = [
  {
    word: 'Ecosystem',
    title: SITE.tagline,
    text: 'Train, produce, digitise, certify and sell: five connected products and one partner for your value chain. A women-led Kenyan agri-services company trading since 2014.',
    cta: 'Find your solution',
    href: '#find-your-solution',
    image: IMG.hero,
    alt: 'Lush terraced highland avocado and horticulture smallholder farms in Kenya at golden sunrise',
  },
  ...ecosystemList.map((d) => ({
    word: d.verb,
    title: d.detail.heroHeadline,
    text: d.tagline,
    cta: `Explore ${d.name}`,
    href: d.href,
    image: HERO_IMAGES[d.slug].src,
    alt: HERO_IMAGES[d.slug].alt,
  })),
];

/** Proof strip: existing figures (the former T-Cert "300+ clients" figure is removed). */
const stats = [
  { end: 245, prefix: '+', suffix: '%', label: 'Net smallholder income by Year 10 (Embu)' },
  { end: 1800, label: 'Organic macadamia farmers in 14 clusters' },
  { end: 275, label: 'Lari producers registered (100% of coop)' },
  { end: 5, label: 'Connected products' },
];

/** Short product lines for the Control Tower diagram (design file product cards). */
const TOWER_LINES: Record<string, string> = {
  academy: 'Courses and credentials for farmers, staff and professionals.',
  zaosafi: 'Hub-based field support; buys and sells produce traced to the farmer.',
  farmdatapod: 'Farm and supply-chain data in one system.',
  tcert: 'Certification management software for certification bodies.',
  market: 'A B2B marketplace for certified produce.',
};

export default function HomePage() {
  const featured = projectList.find((p) => p.featured);
  const others = projectList.filter((p) => p !== featured).slice(0, 3);

  return (
    <>
      <HeroSlider slides={slides} />

      {/* Proof strip */}
      <section aria-label="Key figures" className="bg-primary-dark">
        <dl className="container-site grid gap-8 py-10 text-center sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="text-4xl font-bold text-white sm:text-5xl"><CountUp end={s.end} prefix={s.prefix} suffix={s.suffix} /></dd>
              <dt className="mt-2 text-sm font-medium text-white/90">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Mission & vision */}
      <section className="section pb-0 lg:pb-0" aria-label="Mission and vision">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border-l-4 border-primary bg-white p-6 shadow-sm sm:p-8">
            <span className="eyebrow">Our mission</span>
            <p className="text-lg text-ink">{MISSION}</p>
          </div>
          <div className="rounded-lg border-l-4 border-secondary bg-white p-6 shadow-sm sm:p-8">
            <span className="eyebrow">Our vision</span>
            <p className="text-lg text-ink">{VISION}</p>
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="section">
        <div className="container-site">
          <SectionTitle eyebrow="The problem" title="Value chains that never connect" />
          <ol className="grid gap-6 md:grid-cols-3">
            {HOME_PROBLEMS.map((p, i) => (
              <li key={p.title} className="rounded-lg bg-white p-6 shadow-md sm:p-8">
                <span className="text-4xl font-extrabold text-primary">0{i + 1}</span>
                <h3 className="mt-3 mb-2 text-xl">{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The Control Tower */}
      <section id="control-tower" className="section scroll-mt-32 bg-white">
        <div className="container-site">
          <SectionTitle eyebrow="The Control Tower" title="Five products. One system."
            intro="Each product works on its own and gets stronger with the others, because they share one data backbone." />
          <figure>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ecosystemList.map((d) => {
                const Icon = PRODUCT_ICONS[d.slug];
                return (
                  <li key={d.slug} {...productTheme(d.slug)} className="relative">
                    <Link href={d.href} className="flex h-full flex-col rounded-lg border-t-4 border-product bg-cream p-5 transition hover:shadow-lg">
                      <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-product-solid text-white">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-bold tracking-[0.05em] text-product-ink uppercase">{d.stepNumber} · {d.verb}</span>
                      <span className="mt-1 text-lg font-extrabold text-ink">{d.name}</span>
                      <span className="mt-2 text-sm">{TOWER_LINES[d.slug]}</span>
                    </Link>
                    <span aria-hidden="true" className="absolute -bottom-4 left-1/2 hidden h-4 w-0.5 bg-ink/30 lg:block" />
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 rounded-lg bg-ink-bg px-6 py-5 text-center">
              <p className="text-lg font-extrabold text-white">One shared data backbone</p>
              <p className="text-sm text-link-light">Farm Data Pod carries records between the products, so nothing has to be entered twice.</p>
            </div>
            <figcaption className="mt-8">
              <h3 className="mb-4 text-lg">How data flows between the products</h3>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {DATA_FLOWS.map((f) => (
                  <li key={f.from + f.to} className="rounded-lg border border-line bg-white p-4 text-sm">
                    <span className="flex flex-wrap items-center gap-1.5 font-bold text-ink">
                      {f.from} <ArrowRight className="h-4 w-4 text-primary" aria-label="to" /> {f.to}
                    </span>
                    <span className="mt-1 block">{f.what}</span>
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Find your solution */}
      <section id="find-your-solution" className="section scroll-mt-32">
        <div className="container-site">
          <SectionTitle eyebrow="Find your solution" title="What do you need?" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_SITES.map((p) => {
              const Icon = PRODUCT_ICONS[p.slug];
              return (
                <li key={p.slug} {...productTheme(p.slug)}>
                  <a href={p.url} target="_blank" rel="noopener"
                    className="group flex h-full items-center gap-4 rounded-lg bg-white p-5 shadow-md transition hover:shadow-xl">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-product-tint text-product-ink">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-extrabold text-ink">{p.oneLiner}</span>
                      <span className="flex items-center gap-1 text-sm font-bold text-product-ink">
                        {p.name} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </span>
                    <span className="sr-only">(opens the {p.name} website in a new tab)</span>
                  </a>
                </li>
              );
            })}
            <li>
              <a href="#talk-to-us" className="flex h-full items-center gap-4 rounded-lg bg-ink-bg p-5 shadow-md transition hover:shadow-xl">
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-extrabold text-white">Partner on a programme</span>
                  <span className="text-sm font-bold text-link-light">Talk to us</span>
                </span>
                <ArrowRight className="h-5 w-5 text-wheat" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* Why a Control Tower */}
      <section className="section bg-white">
        <div className="container-site">
          <SectionTitle eyebrow="The difference" title="Why a Control Tower" />
          <div className="overflow-hidden rounded-lg border border-line">
            <table className="w-full text-left text-sm sm:text-base">
              <caption className="sr-only">Traditional approach compared with the Tradecare Control Tower approach</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-1/2 bg-cream px-4 py-4 font-bold text-ink sm:px-6">Traditional approach</th>
                  <th scope="col" className="w-1/2 bg-ink-bg px-4 py-4 font-bold text-white sm:px-6">Tradecare Control Tower</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {CONTROL_TOWER_COMPARISON.map((r) => (
                  <tr key={r.tower}>
                    <td className="px-4 py-4 align-top sm:px-6">
                      <span className="flex gap-2"><X className="mt-0.5 h-4 w-4 shrink-0 text-body-light" aria-hidden="true" />{r.traditional}</span>
                    </td>
                    <td className="bg-primary-tint/40 px-4 py-4 align-top font-medium text-ink sm:px-6">
                      <span className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />{r.tower}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="section">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow="Impact" title="Results in the field" />
            <Link href="/projects" className="mb-12 inline-flex min-h-11 items-center gap-2 font-bold text-primary-dark hover:underline">
              See all impact <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          {featured && (
            <article className="card mb-8 grid overflow-hidden lg:grid-cols-2">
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
                <Link href={featured.href} className="btn-primary">Read the case</Link>
              </div>
            </article>
          )}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <ImageCard key={p.id} href={p.href} image={p.image} imageAlt={p.imageAlt} kicker={p.period} title={p.title} text={p.summary} cta="Read the case" />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-white">
        <div className="container-site">
          <SectionTitle eyebrow="In their words" title="What our partners say" />
          <ul className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <li key={t.type}>
                <figure className="flex h-full flex-col rounded-lg bg-cream p-6 sm:p-8">
                  <Quote className="mb-4 h-7 w-7 text-primary" aria-hidden="true" />
                  <blockquote className="flex-1 text-ink italic">“{t.quote}”</blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="block font-bold text-ink">{t.name}</span>
                    {t.role} · {t.type}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Partners */}
      <PartnersSection id="home-partners" />

      {/* Talk to us */}
      <section id="talk-to-us" className="section scroll-mt-32 bg-ink-bg text-link-light">
        <div className="container-site grid items-start gap-12 lg:grid-cols-2">
          <div>
            <span className="mb-3 block text-xs font-bold tracking-[0.05em] text-wheat uppercase">Talk to us</span>
            <h2 className="mb-6 text-white">Tell us what you are building. We will show you where to start.</h2>
            <ul className="space-y-4">
              <li className="flex items-center gap-3"><MapPin className="h-5 w-5 text-wheat" aria-hidden="true" /> {SITE.address}</li>
              <li>
                <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:text-white hover:underline">
                  <Mail className="h-5 w-5 text-wheat" aria-hidden="true" /> {SITE.email}
                </a>
              </li>
            </ul>
          </div>
          <Suspense><ContactForm /></Suspense>
        </div>
      </section>
    </>
  );
}
