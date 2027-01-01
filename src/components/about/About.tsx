import { Eyebrow } from "@/components/Eyebrow";
import { about } from "@/content/about";
import { tools } from "@/content/tools";
import { Checks } from "./Checks";
import { Portrait } from "./Portrait";

export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <Portrait />
      <div className="about-copy">
        <Eyebrow id="about" />
        <h2 id="about-title" data-reveal="words">{about.lede}</h2>
        <Checks words={about.checks} />
        <p className="about-story" data-reveal="marks">
          {about.story.split(/\[\[|\]\]/).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}
        </p>
        <div className="about-facts">
          <div>
            <h3 className="label">Experience</h3>
            <ul className="about-jobs label" data-reveal="rows">
              {about.experience.map(({ when, org, role }) => (
                <li key={org}><span>{when}</span><b>{org}</b><em>{role}</em></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="label">Disciplines</h3>
            <ul className="about-list label" data-reveal="rows">
              {about.disciplines.map((name) => <li key={name}>{name}</li>)}
            </ul>
            <h3 className="label">Tools</h3>
            <ul className="about-tools label" data-reveal="rows">
              {tools.map(({ name, logo }) => (
                <li key={name}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={logo} /></svg>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
