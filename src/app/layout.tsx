import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import { shareImage, site } from "@/content/site";
import { Header } from "@/components/Header";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./print-motion.css";

const display = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});

const sans = Jost({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  openGraph: { images: [shareImage], type: "website", siteName: site.name, locale: "en_IN", url: "/" },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

export const viewport: Viewport = { themeColor: "#f4f3ef" };

// Runs before first paint. Marks JS as present, holds the cover art until the portrait is there to cover it, and plays the cover intro on a first visit or a refresh, leaving Back and anchors alone.
// It also measures how much of the edge-to-edge lines (x -1400 to 1100) is off screen, less .02 because the lines in a pattern differ in length. A photo's load event stops at the document, so it has its own listener. Resizing finishes the draw at once.
const boot = `try{var d=document.documentElement;d.classList.add('js');var vw=function(){d.style.setProperty('--vw',d.clientWidth/100+'px')};vw();addEventListener('resize',vw);var ink=function(e){var a=document.querySelector('.cover-art');if(!a)return;a.querySelectorAll('.waves,.ribbon').forEach(function(s){var m=s.getScreenCTM(),l=s.querySelector('path').getTotalLength(),v=''+Math.max(0,(1400-m.e/m.a)/l-.02),o=s.style.getPropertyValue('--lead');s.style.setProperty('--lead',v);s.style.setProperty('--tail',Math.max(0,(1100-(innerWidth-m.e)/m.a)/l));if(e&&o&&o!==v)s.getAnimations({subtree:true}).forEach(function(x){x.finish()})})};addEventListener('resize',ink);var go=function(){ink();d.classList.add('ready')};addEventListener('load',go);document.addEventListener('load',function(e){if(e.target.closest('.cover-cutout'))go()},true);if(location.pathname==='/'&&!location.hash&&matchMedia('(prefers-reduced-motion: no-preference)').matches&&(!sessionStorage.getItem('ap-intro')||performance.getEntriesByType('navigation')[0]?.type==='reload')){d.classList.add('intro');sessionStorage.setItem('ap-intro','1')}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light only" />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
