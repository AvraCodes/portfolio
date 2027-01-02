import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import {
  brief,
  education,
  experience,
  hero,
  letter,
  projects,
  site,
} from "@/content/site";
import { ContentsList } from "@/components/ContentsList";
import { Correspondence } from "@/components/Correspondence";
import { Motion } from "@/components/Motion";
import { PageTransition } from "@/components/PageTransition";
import { ProjectPrint } from "@/components/ProjectPrint";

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
            {hero.availability}
          </p>
          <div className="cover__cta intro-fade" style={{ "--d": 4 } as React.CSSProperties}>
            <a className="btn" href="#contents">
              View projects
            </a>
            <a className="textlink" href={site.resume} target="_blank" rel="noopener">
              Résumé
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="features" aria-labelledby="features-title">
      <h2 className="vh" id="features-title">
        Features
      </h2>
      {projects.map((p, i) => {
        return (
          <article
            key={p.slug}
            id={p.slug}
            className={`spread ${i % 2 ? "spread--flip" : ""}`}
            data-head={p.title}
          >
            <div className="spread__in">
              <div className="spread__meta">
                <span>{p.kind}</span>
                <a href="#contents">All projects</a>
              </div>
              <div className="spread__text">
                <h3 className="spread__title" data-reveal="lines">
                  {p.title}
                </h3>
                <p className="spread__deck" data-reveal="rise">{p.preview}</p>
                <p className="spread__links">
                  <Link className="btn" href={`/work/${p.slug}`} transitionTypes={forward}>
                    Read the case study
                  </Link>
                  {p.live ? (
                    <a className="textlink" href={p.live} target="_blank" rel="noopener">
                      Live site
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
                  <ProjectPrint slug={p.slug} />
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

        <section className="sec" id="contents" data-head="Selected work">
          <h2 className="sec__title">Selected work</h2>
          <ContentsList items={projects} />
        </section>

        <Features />

        <section className="sec" id="brief" data-head="In brief">
          <h2 className="sec__title">In brief</h2>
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

        <section className="sec" id="letter" data-head="About">
          <div className="about">
            <h2 className="sec__title">About me</h2>
            <div className="about__copy">
              {letter.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <div className="staff__grid" id="masthead">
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
                    Class of {e.year}
                  </p>
                </div>
              ))}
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
