import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import {
  brief,
  education,
  experience,
  hero,
  letter,
  numbers,
  projects,
  site,
  tools,
} from "@/content/site";
import { ContentsList } from "@/components/ContentsList";
import { Correspondence } from "@/components/Correspondence";
import { Motion } from "@/components/Motion";
import { PageTransition } from "@/components/PageTransition";
import { Plate } from "@/components/Plate";
import { ScamPlate } from "@/components/ScamPlate";

const forward = ["nav-forward"];

function Masthead() {
  let i = 0;
  const word = (w: string) => (
    <span className="mast__word" aria-hidden="true">
      {[...w].map((ch) => (
        <span key={i} className="mast__l" style={{ "--i": i++ } as React.CSSProperties}>
          {ch}
        </span>
      ))}
    </span>
  );
  return (
    <h1 className="mast" aria-label={site.name}>
      {word(site.first.toUpperCase())}
      {word(site.last.toUpperCase())}
    </h1>
  );
}

function Cover() {
  return (
    <section className="cover" id="cover" data-head="The Data Issue">
      <Masthead />
      <p className="cover__dateline intro-fade" style={{ "--d": 0 } as React.CSSProperties}>
        <span>Issue {site.issue}</span>
        <em>The Data Issue</em>
        <span>{site.season}</span>
      </p>
      <div className="cover__body">
        <div className="cover__portrait" aria-hidden="true">
          <Image src="/avra.webp" alt="" width={960} height={1200} unoptimized preload />
        </div>
        <div className="cover__intro">
          <p className="cover__role intro-fade" style={{ "--d": 1 } as React.CSSProperties}>
            {hero.headline[0]} <em>{hero.headline[1]}</em>
          </p>
          <p className="cover__stand intro-fade" style={{ "--d": 2 } as React.CSSProperties}>
            {hero.standfirst}
          </p>
          <p className="cover__avail intro-fade" style={{ "--d": 3 } as React.CSSProperties}>
            <span className="dot" aria-hidden="true" />
            {hero.availability}
          </p>
          <div className="cover__cta intro-fade" style={{ "--d": 4 } as React.CSSProperties}>
            <a className="btn" href="#contents">
              All projects <span aria-hidden="true">↓</span>
            </a>
            <a className="textlink" href={site.resume} target="_blank" rel="noopener">
              Résumé ↗
            </a>
          </div>
        </div>
        <nav className="cover-picks intro-fade" aria-label="Featured case studies">
          <h2>Inside this issue</h2>
          {projects.filter((project) => project.coverLine).map((project) => (
            <Link key={project.slug} href={`/work/${project.slug}`} transitionTypes={forward}>
              <span className="cover-picks__name">{project.title}</span>
              <span className="cover-picks__line">{project.coverLine}</span>
              <span className="cover-picks__arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

function SectionHead({ title, dek, id }: { title: string; dek: string; id?: string }) {
  return (
    <header className="sec__head">
      <h2 className="sec__title" id={id} data-reveal="lines">
        {title}
      </h2>
      <p className="sec__dek">{dek}</p>
    </header>
  );
}

function Features() {
  return (
    <section className="features" aria-labelledby="features-title">
      <h2 className="vh" id="features-title">
        Features
      </h2>
      {projects.map((p, i) => {
        const dark = !p.cover;
        return (
          <article
            key={p.slug}
            id={p.slug}
            className={`spread ${i % 2 ? "spread--flip" : ""}`}
            data-head={p.title}
            data-dark={dark ? "" : undefined}
          >
            <div className="spread__in">
              <p className="spread__meta">
                <span>
                  Feature {i + 1} of {projects.length}
                </span>
                <span>{p.kind}</span>
              </p>
              <div className="spread__text">
                <h3 className="spread__title" data-reveal="lines">
                  {p.title}
                </h3>
                <p className="spread__deck" data-reveal="rise">
                  {p.deck}
                </p>
                <dl className="facts" data-reveal="rise">
                  {p.facts.map((f) => (
                    <div key={f.k}>
                      <dt>{f.k}</dt>
                      <dd>{f.v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="spread__links">
                  <Link className="btn" href={`/work/${p.slug}`} transitionTypes={forward}>
                    Read the case study
                  </Link>
                  {p.live ? (
                    <a className="textlink" href={p.live} target="_blank" rel="noopener">
                      Visit the live site
                    </a>
                  ) : null}
                </p>
              </div>
              <Link
                className="spread__plate"
                href={`/work/${p.slug}`}
                transitionTypes={forward}
                tabIndex={-1}
                aria-hidden="true"
              >
                <ViewTransition name={`shot-${p.slug}`} share="morph" default="none">
                  {p.cover ? (
                    <Plate plate={p.cover} sizes="(min-width: 1024px) 50vw, 100vw" />
                  ) : (
                    <figure className="plate plate--diagram">
                      <div className="plate__frame plate__frame--diagram" data-plate="">
                        <ScamPlate uid="scam-spread" />
                      </div>
                    </figure>
                  )}
                </ViewTransition>
              </Link>
            </div>
            <div className="spread__shade" aria-hidden="true" />
          </article>
        );
      })}
    </section>
  );
}

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
};

export default function Home() {
  return (
    <PageTransition>
      <main id="main">
        <Cover />

        <section className="sec" id="contents" data-head="Contents">
          <SectionHead title="Contents" dek="Six projects in AI, data and software engineering." />
          <ContentsList items={projects} />
        </section>

        <Features />

        <section className="sec letter" id="letter" data-head="Editor’s letter">
          <SectionHead title="Editor’s letter" dek="About me" />
          <div className="letter__grid">
            <div className="letter__body">
              <p className="letter__lead" data-reveal="rise">
                {letter[0]}
              </p>
              <div className="letter__rest" data-reveal="rise">
                {letter.slice(1).map((t) => (
                  <p key={t.slice(0, 24)}>{t}</p>
                ))}
                <p className="letter__sign">{site.first}</p>
              </div>
            </div>
            <aside className="numbers" aria-labelledby="numbers-title">
              <h3 className="numbers__title" id="numbers-title">
                In numbers
              </h3>
              <dl>
                {numbers.map((n) => (
                  <div key={n.figure} data-reveal="rise">
                    <dt>{n.figure}</dt>
                    <dd>{n.line}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        <section className="sec" id="brief" data-head="In brief">
          <SectionHead title="In brief" dek="Shorter pieces of work" />
          <ul className="brief">
            {brief.map((b) => (
              <li key={b.title} data-reveal="rise">
                <h3 className="brief__title">{b.title}</h3>
                <p>{b.note}</p>
                <p className="brief__stack">{b.stack}</p>
                {b.live || b.code ? (
                  <p className="brief__links">
                    {b.live ? (
                      <a href={b.live} target="_blank" rel="noopener">
                        Live site
                      </a>
                    ) : null}
                    {b.code ? (
                      <a href={b.code} target="_blank" rel="noopener">
                        Source code
                      </a>
                    ) : null}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section className="sec staff" id="masthead" data-head="Masthead">
          <SectionHead title="Masthead" dek="Experience, education and tools" />
          <div className="staff__grid">
            <div className="staff__col">
              <h3 className="staff__h">Experience</h3>
              {experience.map((e) => (
                <div className="staff__item" key={e.org} data-reveal="rise">
                  <p className="staff__org">{e.org}</p>
                  <p className="staff__role">{e.role}</p>
                  <p className="staff__when">{e.when}</p>
                  <p className="staff__note">{e.note}</p>
                </div>
              ))}
            </div>
            <div className="staff__col">
              <h3 className="staff__h">Education</h3>
              {education.map((e) => (
                <div className="staff__item" key={e.school} data-reveal="rise">
                  <p className="staff__org">{e.school}</p>
                  <p className="staff__role">{e.degree}</p>
                  <p className="staff__when">
                    {e.detail}, graduating {e.year}
                  </p>
                </div>
              ))}
            </div>
            <div className="staff__col">
              <h3 className="staff__h">Tools</h3>
              <div className="tools">
                {tools.map((t) => (
                  <p key={t.layer} data-reveal="rise">
                    <span className="tools__layer">{t.layer}</span>
                    {t.items.charAt(0).toUpperCase() + t.items.slice(1)}.
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Correspondence />
      <Motion dock />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
    </PageTransition>
  );
}
