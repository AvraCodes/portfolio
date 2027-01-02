import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { projects, shareImage, site } from "@/content/site";
import { Correspondence } from "@/components/Correspondence";
import { Motion } from "@/components/Motion";
import { PageTransition } from "@/components/PageTransition";
import { ZoyaExample } from "@/components/ZoyaExample";
import { ProjectPrint } from "@/components/ProjectPrint";
import { ShareStudy } from "@/components/ShareStudy";
import { ProjectDemo } from "@/components/ProjectDemo";
import { Plate } from "@/components/Plate";
import { QueueDemo } from "@/components/QueueDemo";
import { ScamPlate } from "@/components/ScamPlate";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.deck,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { images: [shareImage], title: `${p.title} | ${site.name}`, description: p.deck, url: `/work/${p.slug}` },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const previous = projects[(i + projects.length - 1) % projects.length];
  const zoya = slug === "zoya";
  const dark = !p.cover && !zoya;
  const builtTitle = zoya ? "What we built" : "What I built";
  const queue = slug === "job-queue";

  return (
    <PageTransition>
      <main id="main" className="case">
        <header className="case__top" data-head={p.title}>
          <p className="case__nav">
            <Link href={`/#${p.slug}`} transitionTypes={["nav-back"]}>
              Back to the issue
            </Link>
            <span>
              Feature {i + 1} of {projects.length}
            </span>
          </p>
          <h1 className="case__title" data-reveal={queue ? "rise" : "lines"}>
            {p.title}
          </h1>
          <p className="case__deck">{p.deck}</p>
          <dl className="credits">
            <div>
              <dt>Type</dt>
              <dd>{p.kind}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{p.stack.join(", ")}</dd>
            </div>
            <div>
              <dt>{zoya ? "Stage" : "Links"}</dt>
              <dd className="credits__links">
                {p.live ? (
                  <a href={p.live} target="_blank" rel="noopener">
                    Live site
                  </a>
                ) : null}
                {p.code ? (
                  <a href={p.code} target="_blank" rel="noopener">
                    Source code
                  </a>
                ) : null}
                {queue ? <a href="#queue-demo">Try the demo</a> : null}
                {zoya ? <span>Prototype</span> : null}
                {!queue && !zoya && !p.live && !p.code ? <span>Private repository, walkthrough on request</span> : null}
              </dd>
            </div>
          </dl>
        </header>

        <div data-dark={dark ? "" : undefined} className={`case__cover ${dark ? "case__cover--dark" : ""}`}>
          <ViewTransition name={`shot-${p.slug}`} share="morph" default="none">
            {p.cover ? (
              <Plate plate={p.cover} sizes="100vw" ratio="21 / 10" reveal={false} preload />
            ) : zoya ? (
              <ZoyaExample><ProjectPrint slug={slug} /></ZoyaExample>
            ) : queue ? (
              <QueueDemo />
            ) : (
              <figure className="plate plate--diagram">
                <div className="plate__frame plate__frame--diagram">
                  <ScamPlate uid="scam-case" />
                </div>
              </figure>
            )}
          </ViewTransition>
        </div>

        <section className="case__sec" data-head="The problem">
          <h2 className="case__label">The problem</h2>
          <div className="case__copy case__copy--lead">
            <p data-reveal="lines">{p.problem}</p>
          </div>
        </section>

        <section className="case__sec" data-head={builtTitle}>
          <h2 className="case__label">{builtTitle}</h2>
          <ul className="case__copy case__list">
            {p.built.map((b) => (
              <li key={b.slice(0, 24)} data-reveal="rise">
                {b}
              </li>
            ))}
          </ul>
        </section>

        <ProjectDemo slug={slug} />

        {p.plates.map((pl, n) => (
          <div className="case__plate" key={pl.src}>
            <Plate plate={pl} sizes="(min-width: 1024px) 80vw, 100vw" caption={`Plate ${n + 2}. ${pl.alt}`} />
          </div>
        ))}

        <section className="case__sec" data-head={zoya ? "In progress" : "Under the hood"}>
          <h2 className="case__label">{zoya ? "In progress" : "Under the hood"}</h2>
          <div className="case__copy">
            <p data-reveal="rise">{p.hood}</p>
          </div>
        </section>

        <section className="case__sec" data-head="Spec sheet">
          <h2 className="case__label">Spec sheet</h2>
          <dl className="case__copy facts facts--case">
            {p.facts.map((f) => (
              <div key={f.k} data-reveal="rise">
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <nav className="case__tools" aria-label="Case study actions">
          <Link href={`/work/${previous.slug}`} transitionTypes={["nav-back"]}>← {previous.title}</Link>
          <ShareStudy url={`${site.url}/work/${slug}`} />
        </nav>
        <Link className="next" href={`/work/${next.slug}`} transitionTypes={["nav-forward"]} data-head="Next feature">
          <ProjectPrint slug={next.slug} miniature />
          <span className="next__label">Next feature</span>
          <span className="next__title">{next.title}</span>
          <span className="next__kind">{next.kind}</span>
        </Link>
      </main>
      <Correspondence />
      <Motion />
    </PageTransition>
  );
}
