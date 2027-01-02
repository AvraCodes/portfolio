import { Eyebrow } from "@/components/Eyebrow";
import { services } from "@/content/services";
import { tools } from "@/content/tools";
import { ServicesMotion } from "./ServicesMotion";

export function Services() {
  return (
    <section id="services" className="services-section" aria-labelledby="services-title">
      <ServicesMotion />
      <header className="services-header">
        <div>
          <Eyebrow id="services" />
          <h2 id="services-title"><span data-reveal="chars">{services.title}</span><i /></h2>
        </div>
        <p className="services-intro">
          {services.intro.split(" ").map((word,i) => <span key={i}>{word} </span>)}
        </p>
      </header>
      <div className="services-list" data-reveal="rows">
        {services.rows.map(({ title, slug, also, text, tags }, i) => (
          <a className="services-row" key={slug} href={`/work/${slug}`} data-also={`/work/${also}`}>
            <span className="services-index label">0{i+1}</span>
            <h3 aria-label={title.join(" ")}>
              {title.map(line => <span className="services-line" key={line}>{line}</span>)}
            </h3>
            <div className="services-copy">
              <p>{text}</p>
              <p className="services-tags label">{tags}</p>
            </div>
            <svg className="services-arrow" viewBox="0 0 32 32" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M1 31 31 1M1 1h30v30" />
            </svg>
          </a>
        ))}
      </div>
      <h3 className="services-stack label"><span>{services.stack}</span>{services.caption}</h3>
      <div className="services-window">
        <div className="services-track">
          {tools.map(({name,logo}) => (
            <span className="services-tool" key={name}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={logo} /></svg>{name}
            </span>
          ))}
        </div>
      </div>
      <div className="services-trail" aria-hidden="true" />
    </section>
  );
}
