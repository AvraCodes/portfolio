import { projects } from "@/content/projects";
import { WorkCard } from "./WorkCard";
import { WorkHeader } from "./WorkHeader";
import { WorkMotion } from "./WorkMotion";

export function Work() {
  return (
    <section id="work" className="work-section" aria-labelledby="work-heading">
      <WorkHeader />
      <div className="work-stack">
        {projects.map((project, index) => <WorkCard key={project.slug} project={project} index={index} />)}
      </div>
      <WorkMotion />
    </section>
  );
}
