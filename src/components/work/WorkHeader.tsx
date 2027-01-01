import { Eyebrow } from "@/components/Eyebrow";
import { number, projects, shortName, workIntro } from "@/content/projects";

export function Letters({ name, delay = 80, stagger = 28 }: { name: string; delay?: number; stagger?: number }) {
  return <span className="work-line" aria-hidden="true">{[...name].map((letter, i) =>
    <span key={i} style={{ animationDelay: `${delay + i * stagger}ms` }}>{letter}</span>
  )}</span>;
}

export function WorkHeader() {
  return (
    <header className="work-header">
      <Eyebrow id="work" />
      <div className="work-grid">
        <h2 id="work-heading" aria-label="Selected work"><Letters name="Selected" delay={0} stagger={30} /><Letters name="Work" delay={240} stagger={30} /></h2>
        <p className="work-intro">{workIntro}</p>
      </div>
      <nav className="work-index label" aria-label="Project index">
        {projects.map((project, i) =>
          <a key={project.slug} href={`#work-${project.slug}`}><span>{number(i + 1)}</span><b data-name={shortName(project)}>{shortName(project)}</b></a>
        )}
      </nav>
    </header>
  );
}
