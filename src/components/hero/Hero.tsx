import { site } from "@/content/site";
import { tools } from "@/content/tools";
import { HeroMotion } from "./HeroMotion";
import { silhouette } from "./silhouette";

// Letters are separate boxes so they can rise one by one, which switches the font's own kerning off.
const KERN: Record<string, number> = { AV: -0.075, VR: -0.02, RA: -0.01, PA: -0.07, AU: -0.01, AT: -0.085, TA: -0.085 };

function Line({ id, words }: { id: string; words: string[] }) {
  return (
    <div className={`hero-${id}`} data-line={id}>
      {words.map((word) => (
        <span className="word" key={word}>
          {[...word].map((letter, i) => (
            <span className="letter" key={i} style={{ marginLeft: `${KERN[word[i - 1] + letter] ?? 0}em` }}>{letter}</span>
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
function Type({ blend }: { blend: "burn" | "difference" }) {
  return (
    <div className={`hero-type ${blend}`} aria-hidden="true">
      <div className="hero-im" data-line="im"><span className="word"><span className="letter">I’m</span></span></div>
      <Line id="name" words={site.name.toUpperCase().split(" ")} />
      <Line id="data" words={["DATA", "SCIENTIST"]} />
      <Line id="ai" words={["AI", "ENGINEER"]} />
      <div className="hero-line" data-line="line">I build AI agents and data tools,<br />then try hard to break them.</div>
    </div>
  );
}

const Figure = ({ className }: { className: string }) => (
  <svg className={`hero-figure ${className}`} viewBox="-1500 0 3000 2870" aria-hidden="true"><path d={silhouette} /></svg>
);

export function Hero() {
  return (
    <section className="hero" id="identity" aria-label="Introduction">
      <div className="hero-stage">
        <h1 className="visually-hidden">I’m {site.name}, data scientist and AI engineer</h1>
        <p className="visually-hidden">I build AI agents and data tools, then try hard to break them.</p>

        <div className="hero-ground" />
        <div className="hero-grid" />
        <div className="hero-floor"><div /></div>
        <div className="hero-scene">
          <div className="hero-world">
            <Figure className="dark" />
            <ul className="hero-ring" aria-label="Tools I use">
              {tools.map(({ name, logo }, i) => (
                <li className="tool" key={name}>
                  <div>
                    <span className="label" aria-hidden="true">Fig. {String(i + 1).padStart(2, "0")}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={logo} /></svg>
                    <b>{name}</b>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="hero-light"><div className="hero-grid" /><Figure className="ink" /></div>
        <Type blend="burn" />
        <Type blend="difference" />
        <svg className="hero-rim" aria-hidden="true"><circle r="0" /></svg>
        <i className="hero-dot" aria-hidden="true" />

        <div className="hero-ui">
          <div className="hero-rest">
            <ul className="hero-offers label">
              {["AI agents", "Data pipelines", "Full-stack apps"].map((offer, i) => <li key={offer} data-on={i === 0 || undefined}><i>/ </i>{offer}</li>)}
            </ul>
            <div className="hero-corners" aria-hidden="true"><span className="label">[ 02 / {site.name} ]</span></div>
            <div className="hero-actions">
              <a className="button solid" href="#work">See the work <span aria-hidden="true">↓</span></a>
              <a className="button ghost" href={site.resume} target="_blank" rel="noopener">Résumé <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="hero-role">
            <p>Models guess.<br />I keep score.</p>
            <ul className="label">
              {["AI agents", "Machine learning", "Data pipelines", "Back-end systems", "Mac apps"].map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <HeroMotion />
    </section>
  );
}
