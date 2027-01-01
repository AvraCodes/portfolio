import { site } from "@/content/site";
import { tools } from "@/content/tools";
import { HeroMotion } from "./HeroMotion";
import { Figure, Line, Type } from "./Type";

const headline = (
  <>
    <div className="hero-im" data-line="im"><span className="word"><span className="letter">I’m</span></span></div>
    <Line id="name" words={site.name.toUpperCase().split(" ")} />
    <Line id="build" words={["BUILD IT", "BREAK IT"]} />
    <Line id="ai" words={["AI", "ENGINEER"]} />
    <div className="hero-line" data-line="line">I build AI agents and data tools,<br />then try hard to break them.</div>
  </>
);

export function Hero() {
  return (
    <section className="hero" id="identity" aria-label="Introduction">
      <div className="hero-stage">
        <h1 className="visually-hidden">I’m {site.name}, AI engineer</h1>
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
                    <span className="label" aria-hidden="true">T/{String(i + 1).padStart(2, "0")}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="hero-light"><div className="hero-grid" /><Figure className="ink" /></div>
        <Type blend="burn">{headline}</Type>
        <Type blend="difference">{headline}</Type>
        <svg className="hero-rim" aria-hidden="true"><circle r="0" /></svg>
        <i className="hero-dot" aria-hidden="true" />

        <div className="hero-ui">
          <div className="hero-rest">
            <ul className="hero-offers label">
              {["AI agents", "Data pipelines", "Full-stack apps"].map((offer, i) => <li key={offer} data-on={i === 0 || undefined}><i>/ </i>{offer}</li>)}
            </ul>
            <div className="hero-corners" aria-hidden="true"><span className="label">[ {site.name} ]</span></div>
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
