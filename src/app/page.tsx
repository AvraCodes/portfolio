import { Hero } from "@/components/hero/Hero";
import { Intro } from "@/components/intro/Intro";

export default function Home() {
  return (
    <>
      <Intro />
      <main id="main">
        <Hero />
      </main>
    </>
  );
}
