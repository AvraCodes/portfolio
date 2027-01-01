import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = { title: `Page not found, ${site.name}` };

export default function NotFound() {
  return (
    <>
      <div className="stage" aria-hidden="true" />
      <main id="main" className="lost">
        <p className="eyebrow label"><span>404</span>Page not found</p>
        <h1>0 rows returned<i className="square" /></h1>
        <p>There is no page at this address. It may have moved when I rebuilt the site.</p>
        <div>
          <Link className="button solid" href="/">Back to the start</Link>
          <Link className="button ghost" href="/#contact">Contact me</Link>
        </div>
      </main>
    </>
  );
}
