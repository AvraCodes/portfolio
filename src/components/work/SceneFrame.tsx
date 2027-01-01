import { number, type Project } from "@/content/projects";

export function SceneFrame({ project, index }: { project: Project; index: number }) {
  const { slug, alt, name, caption } = project;
  return (
    <div className="work-frame">
      <div className="work-plane">
        <div className="work-tag">FIG. {number(index + 1)} — {name}</div>
        <div className="work-clip" role="img" aria-label={alt}>
          <div className="work-scene">
            <picture>
              <source media="(max-width:1100px),(max-height:520px)" srcSet={`/work/${slug}/mobile.webp`} />
              {/* Local, pre-sized poster doubles as the script-free scene. */}
              <img loading="lazy" src={`/work/${slug}/desktop.webp`} alt="" />
            </picture>
          </div>
          <span className="work-caption">{caption}</span>
        </div>
        <div className="work-selection handles" aria-hidden="true"><i /><i /><i /><i /><span className="size" /></div>
      </div>
    </div>
  );
}
