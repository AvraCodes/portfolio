import { cocoSteps } from "@/content/cases";
import { number } from "@/content/projects";

/** One message on its way through coco. Each picture shows what that step does to the lines of text. */
export function Steps() {
  return (
    <ol className="steps" data-reveal="rows">
      {cocoSteps.map(({ name, by, text }, i) => (
        <li key={name}>
          <div className="steps-art" data-step={i + 1} aria-hidden="true"><i /><i /><i /><i /></div>
          <p className="label"><span>{number(i + 1)}</span>{name}</p>
          <p className="steps-by label">{by}</p>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}
