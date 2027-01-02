import type { ReactNode } from "react";
import { Reveals } from "@/components/Reveals";
import { Scene } from "@/components/work/SceneFrame";
import type { Case as Study } from "@/content/cases";
import { number, projects, type Project } from "@/content/projects";
import { CaseMotion } from "./CaseMotion";

function Text({ title, children }: { title: string; children: string }) {
  return (
    <section className="case-text">
      <h2 className="label">{title}</h2>
      <p data-reveal="words">{children}</p>
    </section>
  );
}

export function Figure({ id, title, note, children }: { id: string; title: string; note: string; children: ReactNode }) {
  return (
    <section className="case-figure" aria-label={title}>
      <header className="label"><span className="tag">FIG. {id}</span><h3>{title}</h3><i /><span>{note}</span></header>
      {children}
    </section>
  );
}

function Numbers({ rows, source }: NonNullable<Study["numbers"]>) {
  return (
    <section className="case-numbers" aria-label="Results">
      <dl>
        {rows.map(({ label, value, key }, i) => (
          <div key={label} data-key={key}>
            <dt className="label">{label}<span aria-hidden="true">{number(i + 1)}</span></dt>
            <dd className={key && "handles"}>{value}{key && <><i /><i /><i /><i /></>}</dd>
          </div>
        ))}
      </dl>
      <p>{source}</p>
    </section>
  );
}

export function Case({ project, study, first, second }: { project: Project; study: Study; first: ReactNode; second: ReactNode }) {
  const index = projects.indexOf(project), after = (index + 1) % projects.length, next = projects[after];
  return (
    <main id="main" className="case" data-case={project.slug}>
      <CaseMotion slug={project.slug} />
      <a className="case-close button solid" href={`/#work-${project.slug}`}>Close <kbd>Esc</kbd></a>
      <header className="case-hero">
        <div className="case-media" role="img" aria-label={project.alt}><Scene slug={project.slug} first /></div>
        <span className="case-caption">{project.name} / Illustration</span>
        <p className="case-fig label">FIG. {number(index + 1)} — {project.type}</p>
        <h1>{project.name}</h1>
      </header>
      <div className="case-intro work-grid">
        <p className="case-lede" data-reveal="words">{study.lede}</p>
        <div className="case-facts">
          <dl>{study.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <p className="case-links">
            {study.demo && <a className="button solid" href={study.demo} target="_blank" rel="noopener">Live demo <span aria-hidden="true">↗</span></a>}
            {study.link && <a className="button ghost" href={study.link.href} target="_blank" rel="noopener">{study.link.name} <span aria-hidden="true">↗</span></a>}
          </p>
        </div>
      </div>
      <Text title="The goal">{study.goal}</Text>
      {first}
      <Text title="The challenge">{study.challenge}</Text>
      {second}
      {study.numbers && <Numbers {...study.numbers} />}
      <Text title="The result">{study.result}</Text>
      <a className="case-next" href={`/work/${next.slug}`}>
        <span className="label">Next project / FIG. {number(after + 1)}</span>
        <b>{next.name}</b>
        <svg viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="6" aria-hidden="true"><path d="M0 24h58M37 3l21 21-21 21" /></svg>
      </a>
      <Reveals />
    </main>
  );
}
