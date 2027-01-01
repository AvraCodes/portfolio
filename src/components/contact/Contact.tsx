import { Eyebrow } from "@/components/Eyebrow";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { Available } from "./Available";
import { Clock } from "./Clock";
import { ClosingName } from "./ClosingName";
import { CopyEmail } from "./CopyEmail";
import { Marquees } from "./Marquees";

export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <Marquees />
      <div className="contact-body">
        <Eyebrow id="contact" />
        <h2 id="contact-title" data-reveal="chars">
          {contact.title[0]} <br />{contact.title[1]}<i className="square" />
        </h2>
        <p className="contact-note" data-reveal="words">{contact.note}</p>
        <Available />
        <CopyEmail />
        <ul className="contact-links label" data-reveal="rows">
          {contact.links.map(({ code, name, label, href }) => (
            <li key={code}>
              <a href={href} aria-label={label} {...(href.startsWith("mailto") ? {} : { target: "_blank", rel: "noopener" })}>
                <span>{code}</span>{name}<i aria-hidden="true">↗</i>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <footer>
        <ClosingName />
        <p className="closing-role label">AI engineer <span aria-hidden="true">/</span> Data engineer <span aria-hidden="true">/</span> Data scientist</p>
        <p className="closing-line label">Build it <span aria-hidden="true">×</span> Break it</p>
        <div className="footer-row label">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p>Design inspired by <a href="https://diegogomes.nl/" target="_blank" rel="noopener">Diego Gomes</a></p>
          <Clock />
          <a href="#identity">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </section>
  );
}
