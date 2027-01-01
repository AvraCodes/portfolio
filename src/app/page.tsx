import { About } from "@/components/about/About";
import { Contact } from "@/components/contact/Contact";
import { Hero } from "@/components/hero/Hero";
import { Intro } from "@/components/intro/Intro";
import { Method } from "@/components/method/Method";
import { Reveals } from "@/components/Reveals";
import { Services } from "@/components/services/Services";
import { Work } from "@/components/work/Work";
import { site } from "@/content/site";

// Tells search engines which Avra Paul this is.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: ["AI engineer", "Data engineer", "Data scientist"],
  sameAs: [site.github, site.linkedin],
};

export default function Home() {
  return (
    <>
      <Intro />
      <div className="stage" aria-hidden="true" />
      <main id="main">
        <Hero />
        <Work />
        <Method />
        <Services />
        <About />
        <Contact />
      </main>
      <Reveals />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    </>
  );
}
