import { number, type Project } from "@/content/projects";

/** The still picture. A canvas covers it once the scene has loaded. */
export function Scene({ slug, first = false }: { slug: Project["slug"]; first?: boolean }) {
  return (
    <div className="work-scene">
      <picture>
        <source media="(max-width:1100px),(max-height:520px)" srcSet={`/work/${slug}/mobile.webp`} />
        {/* Local and already the right size, so next/image has nothing to add. */}
        <img loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} src={`/work/${slug}/desktop.webp`} alt="" />
      </picture>
    </div>
  );
}

export function SceneFrame({ project, index }: { project: Project; index: number }) {
  const { slug, alt, name, caption } = project;
  return (
    <div className="work-frame">
      <div className="work-plane">
        <div className="work-tag">FIG. {number(index + 1)} — {name}</div>
        <div className="work-clip" role="img" aria-label={alt}>
          <Scene slug={slug} />
          <span className="work-caption">{caption}</span>
        </div>
        <div className="work-selection handles" aria-hidden="true"><i /><i /><i /><i /><span className="size" /></div>
      </div>
    </div>
  );
}
