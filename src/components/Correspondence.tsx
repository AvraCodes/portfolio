import Link from "next/link";
import { site } from "@/content/site";
import { CopyEmail } from "./CopyEmail";

export function Correspondence() {
  const [user, domain] = site.email.split("@");
  return (
    <footer className="corr" id="contact" data-head="Contact" data-dark="">
      <h2 className="corr__kicker">Contact</h2>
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
        <p>
          <Link href="/#cover" className="colophon__top">
            Back to top
          </Link>
        </p>
      </div>
    </footer>
  );
}
