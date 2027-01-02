import { number } from "@/content/projects";
import { steps } from "@/content/zoya-case";

/** The steps behind one reply, with an honest state for each. */
export function Flow() {
  return (
    <ol className="flow" data-reveal="rows">
      {steps.map(({ name, text, state }, i) => (
        <li key={i} data-built={state === "Built" || undefined}>
          <span className="label">{number(i + 1)}</span><b>{name}</b><p>{text}</p><em className="label">{state}</em>
        </li>
      ))}
    </ol>
  );
}
