import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";

export const alt = `${site.name} | ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Bodoni Moda subset for exactly the glyphs on the card, fetched at build time.
async function bodoni(text: string) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@96,400&text=${encodeURIComponent(text)}`,
  ).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error("Bodoni Moda subset not found");
  return fetch(url).then((r) => r.arrayBuffer());
}

export default async function OpenGraphImage() {
  const lines = [`Issue ${site.issue}`, "The Data Issue", "AVRA PAUL", hero.headline.join(" "), site.season];
  const font = await bodoni(lines.join("")).catch(() => null);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4f3ef",
          color: "#000",
          padding: "56px 64px",
          fontFamily: font ? "Bodoni" : "serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, borderBottom: "2px solid #000", paddingBottom: 18 }}>
          <span>{lines[0]}</span>
          <span>{lines[1]}</span>
          <span>{lines[4]}</span>
        </div>
        <div style={{ fontSize: 200, lineHeight: 0.85, letterSpacing: -6, marginTop: 20 }}>{lines[2]}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 60 }}>{lines[3]}</span>
          <span style={{ width: 22, height: 22, borderRadius: 11, background: "#c8102e" }} />
        </div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Bodoni", data: font, style: "normal", weight: 400 }] : [] },
  );
}
