import { number, projects, shortName, type Project } from "@/content/projects";
import { SceneFrame } from "./SceneFrame";
import { Letters } from "./WorkHeader";

export function WorkCard({ project, index }: { project: Project; index: number }) {
  const { slug, name, type, built, blurb } = project;
  return (
    <>
      <div className="work-target" data-title={shortName(project)} id={`work-${slug}`} />
      <article data-project={slug} className="work-card" aria-label={name}>
        <div className="work-panel work-grid" data-tip="Open →">
          <SceneFrame project={project} index={index} />
          <div className="work-info">
            <p className="work-count label"><span>{number(index + 1)}</span> / {number(projects.length)}</p>
            <h3 aria-label={name}>{name.split(" ").map((word) => <Letters key={word} name={word} />)}</h3>
            <dl className="work-spec label">
              <div><dt>Type</dt><dd>{type}</dd></div>
              <div><dt>Built with</dt><dd>{built}</dd></div>
            </dl>
            <p className="work-blurb">{blurb}</p>
            <a className="work-link button ghost" href={`/work/${slug}`} aria-label={`View case for ${name}`}>View case <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </article>
    </>
  );
}
