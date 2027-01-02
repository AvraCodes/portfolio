import { groups } from "@/content/kaggle-case";

const most = Math.max(...groups.map(({ predicted }) => predicted));

/** The 102,000 predictions in the submission file. Each bar is filled with its group's mark. */
export function Sorted() {
  return (
    <dl className="sorted" data-reveal="rows">
      {groups.map(({ name, predicted }) => (
        <div key={name} data-group={name}>
          <dt>{name}</dt>
          <dd><i aria-hidden="true" style={{ "--share": predicted / most } as React.CSSProperties} /><b>{predicted.toLocaleString("en-IN")}</b></dd>
        </div>
      ))}
    </dl>
  );
}
