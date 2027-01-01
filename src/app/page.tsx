import { About } from "@/components/about/About";
import { Contact } from "@/components/contact/Contact";
import { Hero } from "@/components/hero/Hero";
import { Intro } from "@/components/intro/Intro";
import { Reveals } from "@/components/Reveals";

export default function Home() {
  return (
    <>
      <Intro />
      <div className="stage" aria-hidden="true" />
      <main id="main">
        <Hero />
        <About />
        <Contact />
      </main>
      <Reveals />
    </>
  );
}
