import { GitHubActivity } from "@/components/GitHubActivity";
import { CoverPortrait } from "@/components/CoverPortrait";
import { Edition, WorkIndex } from "@/components/Edition";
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
      <Edition issue={site.issue} season={site.season}>
        <div className="cover__body">
          <CoverPortrait />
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
      </Edition>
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
                <span><em className="spread__number">{String(i + 1).padStart(2, "0")}</em>{p.kind}</span>
                <div className="spread__nav">
                  <a href="#contents">All projects</a>
                  <a href={`#${projects[i + 1]?.slug ?? "brief"}`} aria-label={`Next: ${projects[i + 1]?.title ?? "In brief"}`}>↓</a>
                </div>
              </div>
              <div className="spread__text">
                <h3 className="spread__title" data-reveal={p.slug === "job-queue" ? "rise" : "lines"}>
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
          <WorkIndex items={projects.map(({ slug, title, kind }) => ({ slug, title, kind }))}>
            <ContentsList items={projects} />
          </WorkIndex>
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

        <GitHubActivity />

        <section className="sec" id="letter" data-head="About">
          <div className="about">
            <div className="about__heading">
              <h2 className="sec__title">About me</h2>
              <svg className="about__mark" viewBox="0 0 210 102" aria-hidden="true" fill="none" stroke="var(--red)" strokeWidth="2.6" strokeLinecap="round">
                <path pathLength="1" d="M5 77C47 88 95 -3 87 9L59 89C64 66 117 46 90 50Q43 54 34 65C23 80 117 44 136 21L100 95C112 65 146 -2 183 12C223 27 121 64 118 57C113 47 182 43 206 53" />
              </svg>
            </div>
            <div className="about__copy">
              {letter.map((paragraph) => <p key={paragraph} data-reveal="rise">{paragraph}</p>)}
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
