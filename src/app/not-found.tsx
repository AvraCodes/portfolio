import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Not in this issue" };

export default function NotFound() {
  return (
    <main id="main" className="nf">
      <p className="nf__code" aria-hidden="true">
        404
      </p>
      <h1 className="nf__title">This page isn’t in the issue.</h1>
      <p>It may have gone outside to touch some grass.</p>
      <p className="nf__links">
        <Link className="btn" href="/">
          Back to the cover
        </Link>
        <Link className="textlink" href="/#contents">
          See the contents
        </Link>
      </p>
    </main>
  );
}
