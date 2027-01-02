// Records the film from the site's own pieces. Build and start the site, then run:
//   node scripts/film/render.mjs http://localhost:3000            both cuts, into public/film
//   node scripts/film/render.mjs http://localhost:3000 wide 2.4,9  pictures at these seconds, into film-stills
// It needs Chrome and ffmpeg. The fonts, styles and markup come from the running site.
import { chromium } from "@playwright/test";
import ts from "typescript";
import { execFileSync, spawn } from "node:child_process";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";

const [base = "http://localhost:3000", only, stills] = process.argv.slice(2);
const FPS = 60;
const cuts = {
  wide: { viewport: { width: 1440, height: 810 }, deviceScaleFactor: 4 / 3 },
  tall: { viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 },
};
// The site's modules import these two; here they answer to the film's clock instead.
const stubs = {
  "lib/motion": "export const gsap = window.gsap;",
  "lib/sound": "export const play = (shot) => window.film?.sound(shot);",
};
const script = (body) => ({ contentType: "text/javascript", body });
const here = new URL(".", import.meta.url);

async function open(browser, cut) {
  const page = await browser.newPage(cut);
  page.on("pageerror", (error) => { console.error(error); process.exitCode = 1; });
  await page.addInitScript(() => {
    let seed = 7; // the same "random" numbers on every run
    Math.random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  });
  await page.route(`${base}/`, async (route) => {
    const response = await route.fetch(), html = await response.text();
    await route.fulfill({ response, body: html.replace(/<script\b[\s\S]*?<\/script>/g, "").replace("<html", '<html data-motion="on" data-intro="on"') });
  });
  await page.route("**/__film/**", async (route) => {
    const path = new URL(route.request().url()).pathname.split("/__film/")[1];
    if (!/^[\w/-]+$/.test(path)) return route.abort();
    if (stubs[path]) return route.fulfill(script(stubs[path]));
    const source = (await readFile(`src/${path}.ts`, "utf8")).replaceAll("@/", "/__film/");
    await route.fulfill(script(ts.transpile(source, { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext })));
  });
  await page.goto(`${base}/`);
  await page.addStyleTag({ path: new URL("film.css", here).pathname });
  await page.addScriptTag({ path: "node_modules/gsap/dist/gsap.min.js" });
  await page.evaluate(() => { window.gsap.ticker.lagSmoothing(0); });
  await page.addScriptTag({ type: "module", content: await readFile(new URL("scenes.js", here), "utf8") });
  await page.waitForFunction(() => window.ready);
  return page;
}

/** The site's synth, playing the chapters' chords and every sound the scenes made. */
async function soundtrack(page, seconds) {
  return Buffer.from(await page.evaluate(async (seconds) => {
    const { createSynth } = await import("/__film/lib/synth");
    const { chapters } = await import("/__film/content/chapters");
    const rate = 48000, context = new OfflineAudioContext(2, rate * seconds, rate), synth = createSynth(context);
    const at = (time, run) => context.suspend(Math.max(0, Math.round((time * rate) / 128) * 128) / rate).then(() => { run(); context.resume(); });
    const events = new Map(), add = (time, run) => { const key = Math.round(time * 60) / 60; events.set(key, [...(events.get(key) ?? []), run]); };
    for (const { number, from } of chapters) add(from, () => synth.chapter(number));
    for (const [time, shot] of window.film.noises) add(time, () => synth.play(shot));
    add(seconds - 0.5, () => synth.level(0));
    synth.level(1);
    for (const [time, runs] of events) if (time > 0 && time < seconds) at(time, () => runs.forEach((run) => run()));
    const audio = await context.startRendering(), left = audio.getChannelData(0), right = audio.getChannelData(1);
    const wav = new DataView(new ArrayBuffer(44 + left.length * 4));
    [..."RIFF"].forEach((c, i) => wav.setUint8(i, c.charCodeAt(0)));
    wav.setUint32(4, 36 + left.length * 4, true);
    [..."WAVEfmt "].forEach((c, i) => wav.setUint8(8 + i, c.charCodeAt(0)));
    wav.setUint32(16, 16, true); wav.setUint16(20, 1, true); wav.setUint16(22, 2, true); wav.setUint32(24, rate, true);
    wav.setUint32(28, rate * 4, true); wav.setUint16(32, 4, true); wav.setUint16(34, 16, true);
    [..."data"].forEach((c, i) => wav.setUint8(36 + i, c.charCodeAt(0)));
    wav.setUint32(40, left.length * 4, true);
    for (let i = 0; i < left.length; i++) { wav.setInt16(44 + i * 4, left[i] * 32767, true); wav.setInt16(46 + i * 4, right[i] * 32767, true); }
    let text = "";
    const bytes = new Uint8Array(wav.buffer);
    for (let i = 0; i < bytes.length; i += 32768) text += String.fromCharCode(...bytes.subarray(i, i + 32768));
    return btoa(text);
  }, seconds), "base64");
}

const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const [name, cut] of Object.entries(cuts)) {
    if (only && only !== name) continue;
    const page = await open(browser, cut), { end } = await page.evaluate(() => window.ready);
    if (stills) {
      await mkdir("film-stills", { recursive: true });
      for (const time of stills.split(",")) {
        await page.evaluate((t) => { for (let s = Math.max(0, t - 1); s < t; s += 1 / 60) window.seek(s); window.seek(t); }, Number(time));
        await page.screenshot({ path: `film-stills/${name}-${time.padStart(5, "0")}.png`, scale: "css" });
      }
      continue;
    }
    await mkdir("public/film", { recursive: true });
    const silent = `public/film/${name}-silent.mp4`, wav = `public/film/${name}.wav`, out = `public/film/${name}.mp4`;
    const encode = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
      "-c:v", "libx264", "-preset", "slow", "-crf", "25", "-pix_fmt", "yuv420p", silent], { stdio: ["pipe", "inherit", "inherit"] });
    const finished = new Promise((done, fail) => encode.on("close", (code) => (code ? fail(new Error(`ffmpeg ${code}`)) : done())));
    for (let frame = 0; frame < end * FPS; frame++) {
      await page.evaluate((t) => window.seek(t), frame / FPS);
      const picture = await page.screenshot({ type: "jpeg", quality: 96 });
      if (!encode.stdin.write(picture)) await new Promise((done) => encode.stdin.once("drain", done));
      if (frame === 150) await page.screenshot({ type: "jpeg", quality: 70, path: `public/film/${name}.jpg` });
      if (frame % 120 === 0) console.log(name, `${frame / FPS} s`);
    }
    encode.stdin.end();
    await finished;
    await writeFile(wav, await soundtrack(page, end));
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", silent, "-i", wav, "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", "-shortest", out]);
    await rm(silent);
    await rm(wav);
    await page.close();
  }
} finally { await browser.close(); }
