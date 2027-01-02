import Link from "next/link";
import { site } from "@/content/site";
import { Clock } from "./Clock";
import { CopyEmail } from "./CopyEmail";

// Closing spread and footer. The page lifts off it like a curtain (see .curtain in globals.css).
export function Correspondence() {
  const [user, domain] = site.email.split("@");
  return (
    // The running head watches the curtain: the footer itself is fixed, so it never scrolls under the header.
    <div className="curtain" data-head="Correspondence" data-dark="">
      <footer className="corr" id="contact">
        <div className="corr__in">
          <p className="corr__kicker">Correspondence</p>
          <p className="corr__lede">
            I’m open to AI and data engineering internships, and freelance work through BrewWeb.
          </p>
          <a className="corr__email" href={`mailto:${site.email}`}>
            {user}
            <wbr />@{domain}
          </a>
          <div className="corr__actions">
            <CopyEmail email={site.email} />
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
          <div className="colophon">
            <p>© {new Date().getFullYear()} {site.name}</p>
            <p><Link href="/#masthead">Experience &amp; education</Link></p>
            <p>
              In India, it is <Clock />
            </p>
            <p>
              <Link href="/#cover" className="colophon__top">
                Back to the cover
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
