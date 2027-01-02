import { ProjectPrint } from "./ProjectPrint";
import type { Project } from "@/content/site";

export function ContentsList({ items }: { items: Project[] }) {
  return (
    <ol className="contents__list">
      {items.map((p, i) => (
        <li key={p.slug}>
          <a href={`#${p.slug}`}>
            <ProjectPrint slug={p.slug} miniature />
            <span className="contents__no">{String(i + 1).padStart(2, "0")}</span>
            {i === 0 && <em className="contents__feature">Featured project</em>}
            <span className="contents__title">{p.title}</span>
            <span className="contents__kind">{p.kind}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
