import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, ExternalLink, Quote, X } from 'lucide-react';
import { IMG, PRODUCT_SITES, SITE, ecosystemList, projectList } from '@/lib/site';
import { productTheme } from '@/lib/productColors';
import { ProductMark } from '@/components/ProductMark';
import { Localized } from '@/lib/i18n';
import {
  CONTROL_TOWER_COMPARISON, CONTROL_TOWER_COMPARISON_SW, DATA_FLOWS, DATA_FLOWS_WHAT_SW,
  HOME_PROBLEMS, HOME_PROBLEMS_SW, MISSION, MISSION_SW, TESTIMONIALS, VISION, VISION_SW,
} from '@/data/companyContent';
import { HeroSlider, type Slide } from '@/components/home/HeroSlider';
import { CountUp } from '@/components/CountUp';
import { SectionTitle } from '@/components/SectionTitle';
import { ImageCard } from '@/components/ImageCard';
import { PartnersSection } from '@/components/PartnersSection';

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
    id: 'ecosystem',
    word: 'Ecosystem',
    title: <Localized en={SITE.tagline} sw="Kampuni moja. Mnyororo mzima." />,
    text: (
      <Localized
        en="Train, produce, digitise, certify and sell: five connected products and one partner for your value chain. A women-led Kenyan agri-services company trading since 2014."
        sw="Funza, zalisha, digitisha, thibitisha na uuze: bidhaa tano zilizounganishwa na mshirika mmoja kwa mnyororo wako wa thamani. Kampuni ya huduma za kilimo ya Kenya inayoongozwa na wanawake, ikifanya biashara tangu 2014."
      />
    ),
    cta: <Localized en="Find your solution" sw="Tafuta Suluhisho Lako" />,
    href: '#find-your-solution',
    image: IMG.hero,
    alt: 'Aerial view of patchwork smallholder farms in Mau Narok, Kenya',
  },
  ...ecosystemList.map((d) => ({
    id: d.slug,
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
  { end: 245, prefix: '+', suffix: '%', label: 'Net smallholder income by Year 10 (Embu)', labelSw: 'Ongezeko la mapato ya wakulima wadogo kufikia Mwaka wa 10 (Embu)' },
  { end: 1800, label: 'Organic macadamia farmers in 14 clusters', labelSw: 'Wakulima wa macadamia ya kikaboni katika makundi 14' },
  { end: 275, label: 'Lari producers registered (100% of coop)', labelSw: 'Wazalishaji wa Lari waliosajiliwa (100% ya chama)' },
  { end: 5, label: 'Connected products', labelSw: 'Bidhaa zilizounganishwa' },
];

/** Short product lines for the Control Tower diagram (design file product cards). */
const TOWER_LINES: Record<string, string> = {
  academy: 'Courses and credentials for farmers, staff and professionals.',
  zaosafi: 'Hub-based field support; buys and sells produce traced to the farmer.',
  farmdatapod: 'Farm and supply-chain data in one system.',
  tcert: 'Certification management software for certification bodies.',
  market: 'A B2B marketplace for certified produce.',
};

/** Swahili translation of TOWER_LINES, same keys. */
const TOWER_LINES_SW: Record<string, string> = {
  academy: 'Kozi na vyeti kwa wakulima, wafanyakazi na wataalamu.',
  zaosafi: 'Msaada wa kiuwanja kupitia vituo; hununua na kuuza mazao yanayofuatiliwa hadi kwa mkulima.',
  farmdatapod: 'Data ya shamba na mnyororo wa ugavi katika mfumo mmoja.',
  tcert: 'Programu ya usimamizi wa uthibitisho kwa mashirika ya uthibitisho.',
  market: 'Soko la B2B kwa mazao yaliyothibitishwa.',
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
              <dt className="mt-2 text-sm font-medium text-white/90"><Localized en={s.label} sw={s.labelSw} /></dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Mission & vision */}
      <section className="section pb-0 lg:pb-0" aria-label="Mission and vision">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border-l-4 border-primary bg-white p-6 shadow-sm sm:p-8">
            <span className="eyebrow"><Localized en="Our mission" sw="Dhamira yetu" /></span>
            <p className="text-lg text-ink"><Localized en={MISSION} sw={MISSION_SW} /></p>
          </div>
          <div className="rounded-lg border-l-4 border-secondary bg-white p-6 shadow-sm sm:p-8">
            <span className="eyebrow"><Localized en="Our vision" sw="Maono yetu" /></span>
            <p className="text-lg text-ink"><Localized en={VISION} sw={VISION_SW} /></p>
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="section">
        <div className="container-site">
          <SectionTitle eyebrow={<Localized en="The problem" sw="Changamoto" />}
            title={<Localized en="Value chains that never connect" sw="Minyororo ya thamani isiyounganika" />} />
          <ol className="grid gap-6 md:grid-cols-3">
            {HOME_PROBLEMS.map((p, i) => (
              <li key={p.title} className="rounded-lg bg-white p-6 shadow-md sm:p-8">
                <span className="text-4xl font-extrabold text-primary">0{i + 1}</span>
                <h3 className="mt-3 mb-2 text-xl"><Localized en={p.title} sw={HOME_PROBLEMS_SW[i].title} /></h3>
                <p><Localized en={p.text} sw={HOME_PROBLEMS_SW[i].text} /></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The Control Tower */}
      <section id="control-tower" className="section scroll-mt-32 bg-white">
        <div className="container-site">
          <SectionTitle eyebrow={<Localized en="The Control Tower" sw="Mnara wa Udhibiti" />}
            title={<Localized en="Five products. One system." sw="Bidhaa tano. Mfumo mmoja." />}
            intro={<Localized en="Each product works on its own and gets stronger with the others, because they share one data backbone."
              sw="Kila bidhaa hufanya kazi peke yake na kuimarika zaidi ikiwa na nyingine, kwa sababu zinashiriki mfumo mmoja wa data." />} />
          <figure>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ecosystemList.map((d) => {
                return (
                  <li key={d.slug} {...productTheme(d.slug)} className="relative">
                    <Link href={d.href} className="flex h-full flex-col rounded-lg border-t-4 border-product bg-cream p-5 transition hover:shadow-lg">
                      <ProductMark plain slug={d.slug} className="mb-3 h-14 w-14" iconClassName="bg-product-solid text-white" />
                      <span className="text-xs font-bold tracking-[0.05em] text-product-ink uppercase">{d.stepNumber} · {d.verb}</span>
                      <span className="mt-1 text-lg font-extrabold text-ink">{d.name}</span>
                      <span className="mt-2 text-sm"><Localized en={TOWER_LINES[d.slug]} sw={TOWER_LINES_SW[d.slug]} /></span>
                    </Link>
                    <span aria-hidden="true" className="absolute -bottom-4 left-1/2 hidden h-4 w-0.5 bg-ink/30 lg:block" />
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 rounded-lg bg-ink-bg px-6 py-5 text-center">
              <p className="text-lg font-extrabold text-white"><Localized en="One shared data backbone" sw="Mfumo mmoja wa data unaoshirikiwa" /></p>
              <p className="text-sm text-link-light">
                <Localized en="Farm Data Pod carries records between the products, so nothing has to be entered twice."
                  sw="Farm Data Pod husafirisha rekodi kati ya bidhaa, hivyo hakuna kinachoingizwa mara mbili." />
              </p>
            </div>
            <figcaption className="mt-8">
              <h3 className="mb-4 text-lg"><Localized en="How data flows between the products" sw="Jinsi data inavyotiririka kati ya bidhaa" /></h3>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {DATA_FLOWS.map((f, i) => (
                  <li key={f.from + f.to} className="rounded-lg border border-line bg-white p-4 text-sm">
                    <span className="flex flex-wrap items-center gap-1.5 font-bold text-ink">
                      {f.from} <ArrowRight className="h-4 w-4 text-primary" aria-label="to" /> {f.to}
                    </span>
                    <span className="mt-1 block"><Localized en={f.what} sw={DATA_FLOWS_WHAT_SW[i]} /></span>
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
          <SectionTitle eyebrow={<Localized en="Find your solution" sw="Tafuta Suluhisho Lako" />}
            title={<Localized en="What do you need?" sw="Unahitaji nini?" />} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_SITES.map((p) => {
              return (
                <li key={p.slug} {...productTheme(p.slug)}>
                  <a href={p.url} target="_blank" rel="noopener"
                    className="group flex h-full items-center gap-4 rounded-lg bg-white p-5 shadow-md transition hover:shadow-xl">
                    <ProductMark plain slug={p.slug} className="h-14 w-14" />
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
              <Link href="/contact" className="flex h-full items-center gap-4 rounded-lg bg-ink-bg p-5 shadow-md transition hover:shadow-xl">
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-extrabold text-white"><Localized en="Partner on a programme" sw="Shirikiana Nasi Kwenye Programu" /></span>
                  <span className="text-sm font-bold text-link-light"><Localized en="Talk to us" sw="Ongea Nasi" /></span>
                </span>
                <ArrowRight className="h-5 w-5 text-wheat" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Why a Control Tower */}
      <section className="section bg-white">
        <div className="container-site">
          <SectionTitle eyebrow={<Localized en="The difference" sw="Tofauti" />}
            title={<Localized en="Why a Control Tower" sw="Kwa Nini Mnara wa Udhibiti" />} />
          <div className="overflow-hidden rounded-lg border border-line">
            <table className="w-full text-left text-sm sm:text-base">
              <caption className="sr-only">Traditional approach compared with the Tradecare Control Tower approach</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-1/2 bg-cream px-4 py-4 font-bold text-ink sm:px-6"><Localized en="Traditional approach" sw="Mtindo wa Zamani" /></th>
                  <th scope="col" className="w-1/2 bg-ink-bg px-4 py-4 font-bold text-white sm:px-6">Tradecare Control Tower</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {CONTROL_TOWER_COMPARISON.map((r, i) => (
                  <tr key={r.tower}>
                    <td className="px-4 py-4 align-top sm:px-6">
                      <span className="flex gap-2"><X className="mt-0.5 h-4 w-4 shrink-0 text-body-light" aria-hidden="true" /><Localized en={r.traditional} sw={CONTROL_TOWER_COMPARISON_SW[i].traditional} /></span>
                    </td>
                    <td className="bg-primary-tint/40 px-4 py-4 align-top font-medium text-ink sm:px-6">
                      <span className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" /><Localized en={r.tower} sw={CONTROL_TOWER_COMPARISON_SW[i].tower} /></span>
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
            <SectionTitle eyebrow={<Localized en="Impact" sw="Matokeo" />}
              title={<Localized en="Results in the field" sw="Matokeo Shambani" />} />
            <Link href="/projects" className="mb-12 inline-flex min-h-11 items-center gap-2 font-bold text-primary-dark hover:underline">
              <Localized en="See all impact" sw="Ona Matokeo Yote" /> <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          {featured && (
            <article className="card mb-8 grid overflow-hidden lg:grid-cols-2">
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-80">
                <Image quality={90} src={featured.image} alt={featured.imageAlt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6 sm:p-10">
                <span className="eyebrow"><Localized en="Featured case" sw="Kisa Kilichoangaziwa" /></span>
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
                <Link href={featured.href} className="btn-primary"><Localized en="Read the case" sw="Soma Kisa Hiki" /></Link>
              </div>
            </article>
          )}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <ImageCard key={p.id} href={p.href} image={p.image} imageAlt={p.imageAlt} kicker={p.period} title={p.title} text={p.summary}
                cta="Read the case" ctaSw="Soma Kisa Hiki" />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-white">
        <div className="container-site">
          <SectionTitle eyebrow={<Localized en="In their words" sw="Kwa Maneno Yao" />}
            title={<Localized en="What our partners say" sw="Washirika Wetu Wanasema" />} />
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

    </>
  );
}
