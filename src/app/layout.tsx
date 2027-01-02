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
const boot = `try{var d=document.documentElement;d.classList.add('js');var vw=function(){d.style.setProperty('--vw',d.clientWidth/100+'px')};vw();addEventListener('resize',vw);addEventListener('load',function(e){if(e.target===document||e.target.closest('.cover-cutout'))d.classList.add('ready')},true);if(location.pathname==='/'&&!location.hash&&matchMedia('(prefers-reduced-motion: no-preference)').matches&&(!sessionStorage.getItem('ap-intro')||performance.getEntriesByType('navigation')[0]?.type==='reload')){d.classList.add('intro');sessionStorage.setItem('ap-intro','1')}}catch(e){}`;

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
