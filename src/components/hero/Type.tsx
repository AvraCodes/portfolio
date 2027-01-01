import { silhouette } from "./silhouette";

// Letters are separate boxes so they can rise one by one, which switches the font's own kerning off.
const KERN: Record<string, number> = { AV: -0.075, VR: -0.02, RA: -0.01, PA: -0.07, AU: -0.01, " I": -0.03 };

export function Line({ id, words }: { id: string; words: string[] }) {
  return (
    <div className={`hero-${id}`} data-line={id}>
      {words.map((word) => (
        <span className="word" key={word}>
          {[...word].map((letter, i) => (
            <span className="letter" key={i} style={{ marginLeft: `${KERN[word[i - 1] + letter] ?? 0}em` }}>{letter === " " ? "\u00a0" : letter}</span>
          ))}
        </span>
      ))}
    </div>
  );
}

/**
 * The headline inverts exactly at the silhouette's edge because it is drawn twice: once with color-burn,
 * then with difference. Neither copy may have a wrapper with a transform, opacity, filter or z-index.
 */
export function Type({ children, blend }: { children: React.ReactNode; blend: "burn" | "difference" }) {
  return (
    <div className={`hero-type ${blend}`} aria-hidden="true">
      {children}
    </div>
  );
}

export const Figure = ({ className }: { className: string }) => (
  <svg className={`hero-figure ${className}`} viewBox="-1500 0 3000 2870" aria-hidden="true"><path d={silhouette} /></svg>
);
