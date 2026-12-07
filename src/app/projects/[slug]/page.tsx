import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { projectList } from '@/lib/site';
import { PageHeader } from '@/components/PageHeader';
import { ServicesSidebar } from '@/components/ServicesSidebar';
import { Accordion } from '@/components/Accordion';
import { ImageCard } from '@/components/ImageCard';
import { SectionTitle } from '@/components/SectionTitle';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectList.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projectList.find((x) => x.id === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

function StoryText({ text }: { text: string }) {
  const missing = text.trim() === '[to supply]';
  return <p className={missing ? 'text-body-light italic' : ''}>{text}</p>;
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projectList.find((x) => x.id === slug);
  if (!p) notFound();

  return (
    <>
      <PageHeader title={p.title} image={p.image} crumbs={[{ label: 'Impact', href: '/projects' }]} />
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <span className="eyebrow">{p.status}</span>
            <h2 className="mb-6">{p.partner}</h2>
            <div className="prose-site">
              <p className="text-lg font-medium text-ink">{p.summary}</p>
              <ul>
                <li><strong className="text-ink">Period:</strong> {p.period}</li>
                {p.location && <li><strong className="text-ink">Location:</strong> {p.location}</li>}
                <li><strong className="text-ink">Source:</strong> {p.auditor}</li>
                {p.buyers && <li><strong className="text-ink">Buyers:</strong> {p.buyers.join(', ')}</li>}
              </ul>
            </div>

            {p.scope && (
              <ul className="mb-8 flex flex-wrap gap-2" aria-label="Programme scope">
                {p.scope.map((s) => <li key={s} className="rounded-full bg-primary-tint px-3 py-1 text-xs font-bold text-primary-dark">{s}</li>)}
              </ul>
            )}

            <figure className="mb-10">
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
                <Image quality={90} src={p.image} alt={p.imageAlt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
              </div>
              {p.imageToSupply && <figcaption className="mt-2 text-xs text-body-light">[Photo to supply] Illustrative photo shown until a programme photo is provided.</figcaption>}
            </figure>

            <div className="mb-10 grid gap-4 sm:grid-cols-2">
              {p.metrics.map((m) => (
                <div key={m.label} className="rounded-lg bg-white p-6 shadow-md">
                  <p className="text-3xl font-extrabold text-primary-dark">{m.value}</p>
                  <p className="mt-1 text-sm font-bold text-ink">{m.label}</p>
                </div>
              ))}
            </div>

            {p.story && (
              <div className="prose-site mb-10">
                <h3>The challenge</h3>
                <StoryText text={p.story.challenge} />
                <h3>What we did</h3>
                <StoryText text={p.story.whatWeDid} />
                <h3>Results</h3>
                <StoryText text={p.story.results} />
              </div>
            )}

            {p.lessonsLearned && p.lessonsLearned.length > 0 && (
              <>
                <h3 className="mb-5 text-2xl">Lessons learned</h3>
                <Accordion
                  items={p.lessonsLearned.map((l, i) => {
                    const [head, ...rest] = l.split(': ');
                    return rest.length ? { title: head, content: <p>{rest.join(': ')}</p> } : { title: `Lesson ${i + 1}`, content: <p>{l}</p> };
                  })}
                />
              </>
            )}
          </div>
          <ServicesSidebar />
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-site">
          <SectionTitle eyebrow="Proven Impact" title="Other programmes" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projectList.filter((x) => x.id !== p.id).slice(0, 3).map((x) => (
              <ImageCard key={x.id} href={x.href} image={x.image} imageAlt={x.imageAlt} kicker={x.period} title={x.title} text={x.summary} cta="Read the case" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
