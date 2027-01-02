import { HowrahBridge } from "./HowrahBridge";
import { KolkataTime } from "./KolkataTime";
import Link from "next/link";
import { site } from "@/content/site";
import { CopyEmail } from "./CopyEmail";

export function Correspondence() {
  const [user, domain] = site.email.split("@");
  return (
    <footer className="corr" id="contact" data-head="Contact" data-dark="">
      <div className="corr__kicker">
        <h2>Contact</h2>
        <KolkataTime />
      </div>
      <a className="corr__email" href={`mailto:${site.email}`}>
        {user}
        <wbr />@{domain}
      </a>
      <div className="corr__actions">
        <CopyEmail email={site.email} />
        <a href={`tel:${site.phone.replaceAll(" ", "")}`}>{site.phone}</a>
        <a href={site.resume} target="_blank" rel="noopener">
          Résumé (PDF)
        </a>
        <a href={site.github} target="_blank" rel="noopener">
          GitHub
        </a>
        <a href={site.linkedin} target="_blank" rel="noopener">
          LinkedIn
        </a>
      </div>
      <HowrahBridge />
      <div className="colophon">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p className="colophon__hint">Tap the sky, or the ferry.</p>
        <p>
          <Link href="/#cover" className="colophon__top">
            Back to top
          </Link>
        </p>
      </div>
    </footer>
  );
}
