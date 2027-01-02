import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Cursor } from "@/components/chrome/Cursor";
import { Film } from "@/components/film/Film";
import { Hud } from "@/components/chrome/Hud";
import { Nav } from "@/components/chrome/Nav";
import { SmoothScroll } from "@/components/chrome/SmoothScroll";
import { site } from "@/content/site";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/chrome.css";
import "@/styles/hero.css";
import "@/styles/intro.css";
import "@/styles/stage.css";
import "@/styles/work.css";
import "@/styles/method.css";
import "@/styles/services.css";
import "@/styles/case.css";
import "@/styles/case-brewweb.css";
import "@/styles/case-skynet.css";
import "@/styles/case-sidestep.css";
import "@/styles/case-adrian.css";
import "@/styles/case-zoya.css";
import "@/styles/case-kaggle.css";
import "@/styles/case-alvyn.css";
import "@/styles/about.css";
import "@/styles/contact.css";

const satoshi = localFont({
  variable: "--font-satoshi",
  src: [
    { path: "../fonts/satoshi-400.woff2", weight: "400" },
    { path: "../fonts/satoshi-500.woff2", weight: "500" },
    { path: "../fonts/satoshi-700.woff2", weight: "700" },
    { path: "../fonts/satoshi-900.woff2", weight: "900" },
  ],
});
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title: site.title, description: site.description, url: "/", siteName: site.name, type: "website" },
};

export const viewport: Viewport = { themeColor: "#0c0815", colorScheme: "dark" };

// Runs before the first paint, so neither the intro nor the motion setting can flash the wrong state.
const early = `(function(d,l,m){
  try{l=localStorage;m=l.motion}catch(e){}
  var on=m?m==="on":!matchMedia("(prefers-reduced-motion: reduce)").matches;
  d.motion=on?"on":"off";
  if(on&&l&&!l.intro&&location.pathname==="/"&&!location.hash&&!(navigator.connection||{}).saveData)d.intro="on";
})(document.documentElement.dataset)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${satoshi.variable} ${mono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: early }} /></head>
      <body>
        <SmoothScroll /> {/* first, so it can measure the page before any section starts its motion */}
        <a className="skip-link label" href="#main">Skip to content</a>
        <Nav />
        {children}
        <Hud />
        <Cursor />
        <Film />
      </body>
    </html>
  );
}
