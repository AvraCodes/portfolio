// The film, drawn in a page of the site. Every frame depends only on its time, so it can be recorded slowly.
// Seconds follow the site's own 18 second clock (src/content/chapters.ts).
import { opening } from "/__film/components/intro/opening";
import { direct } from "/__film/components/method/timeline";
import { mount } from "/__film/components/work/scenes/studies";
import { chapters } from "/__film/content/chapters";
import { projects, number, shortName } from "/__film/content/projects";
import { services } from "/__film/content/services";
import { site } from "/__film/content/site";
import { timecode } from "/__film/lib/timecode";

const { gsap } = window;
const at = Object.fromEntries(chapters.map(({ id, from }) => [id, from]));
const end = 18.2, portrait = innerHeight > innerWidth;
const clamp = gsap.utils.clamp(0, 1);
const span = (t, from, to) => clamp((t - from) / (to - from));

const el = (html) => {
  const box = document.createElement("template");
  box.innerHTML = html.trim();
  return box.content.firstElementChild;
};
const load = async (src) => { const image = new Image(); image.src = src; await image.decode(); return image; };

async function work() {
  const scene = el(`<div class="intro-scene film"><div class="hero-grid"></div><div class="film-wall">${projects.map((project, i) =>
    `<div><div class="screen"></div><p><b>${shortName(project)}</b><span>${number(i + 1)} / ${project.type.split(" · ")[0]}</span></p></div>`).join("")}</div></div>`);
  stage.append(scene);
  const wall = scene.querySelector(".film-wall");
  const players = await Promise.all(projects.map(async ({ slug }, i) => {
    const host = wall.children[i].firstElementChild, player = mount(host, slug);
    while (!host.firstChild) await new Promise((done) => setTimeout(done, 20));
    return player;
  }));
  const w = wall.offsetWidth, h = wall.offsetHeight, first = wall.children[portrait ? 4 : 5]; // dark and without words, so the frame's labels stay readable
  const small = Math.min(innerWidth * 0.88 / w, innerHeight * 0.74 / h);
  const view = { x: first.offsetLeft + first.offsetWidth / 2, y: first.offsetTop + first.firstElementChild.offsetHeight / 2, k: 1.06 };
  const camera = gsap.timeline({ paused: true })
    .to(view, { k: 0.94, duration: 0.45, ease: "none" })
    .to(view, { x: w / 2, y: h / 2, k: small, duration: 0.8, ease: "expo.inOut" }, 0.3)
    .to(view, { k: small * 0.97, duration: 0.4, ease: "none" }, 1.1);
  return { scene, draw(t) {
    camera.time(t);
    wall.style.transform = `scale(${view.k}) translate(${-view.x}px, ${-view.y}px)`;
    players.forEach((player, i) => player.seek((player.duration * 0.3 + t * 1.6 + i * 0.2) % player.duration));
  } };
}

function method(section) {
  const scene = el(`<div class="intro-scene film"></div>`);
  stage.append(scene);
  scene.append(section);
  section.classList.add("method-live");
  section.style.height = "640lvh";
  let y = 0;
  Object.defineProperty(window, "scrollY", { configurable: true, get: () => y });
  scene.style.visibility = "inherit";
  direct(section);
  const h = innerHeight, start = -0.55 * h, run = section.offsetHeight - 0.45 * h;
  return { scene, draw(t, length) { y = start + run * (0.02 + 0.955 * t / length); gsap.ticker.tick(); } };
}

function build() {
  const rows = services.rows.map(({ title, slug }) => {
    const row = (on) => `<div class="row${on}">${title.join(" ")}<span>${shortName(projects.find((project) => project.slug === slug))}</span></div>`;
    return `<li>${row("")}${row(" on")}</li>`;
  }).join("");
  const scene = el(`<div class="intro-scene film film-build"><div class="hero-grid"></div><h2>${[...services.title].map((letter) => `<span class="letter">${letter === " " ? "&nbsp;" : letter}</span>`).join("")}</h2><ul>${rows}</ul></div>`);
  stage.append(scene);
  const edit = gsap.timeline({ paused: true })
    .from(scene.querySelectorAll(".letter"), { yPercent: 60, autoAlpha: 0, duration: 0.5, stagger: 0.035, ease: "expo.out" }, 0)
    .from(scene.querySelectorAll("li"), { y: 60, autoAlpha: 0, duration: 0.5, stagger: 0.05, ease: "expo.out" }, 0.08);
  scene.querySelectorAll(".on").forEach((row, i) => {
    edit.fromTo(row, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.24, ease: "expo.out" }, 0.45 + i * 0.36);
    if (i < 4) edit.to(row, { clipPath: "inset(100% 0% 0% 0%)", duration: 0.24, ease: "expo.out" }, 0.45 + (i + 1) * 0.36);
    edit.call(() => sound("press"), [], 0.45 + i * 0.36);
  });
  return { scene, draw: (t) => edit.time(t) };
}

async function about() {
  const scene = el(`<div class="intro-scene film film-about"><div class="hero-grid"></div>
    <div class="selection handles"><div class="clip"><img class="sky" src="/about/sky.webp"><img src="/about/me.webp"><canvas></canvas></div><i></i><i></i><i></i><i></i></div>
    <h2><span><span>AI</span><span>Data</span></span><span><span>Engineer</span><span>Scientist</span></span></h2></div>`);
  stage.append(scene);
  const box = scene.querySelector(".selection"), sky = scene.querySelector(".sky"), canvas = scene.querySelector("canvas"), pen = canvas.getContext("2d");
  const [back, front] = await Promise.all([load("/about/sky.webp"), load("/about/me.webp")]);
  const W = canvas.width = Math.round(box.offsetWidth / 4), H = canvas.height = Math.round(box.offsetHeight / 4);
  const small = Object.assign(document.createElement("canvas"), { width: W, height: H }).getContext("2d", { willReadFrequently: true });
  for (const image of [back, front]) {
    const k = Math.max(W / image.naturalWidth, H / image.naturalHeight);
    small.drawImage(image, (W - image.naturalWidth * k) / 2, (H - image.naturalHeight * k) / 2, image.naturalWidth * k, image.naturalHeight * k);
  }
  const light = small.getImageData(0, 0, W, H).data;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);
  const [ai, data, engineer, scientist] = scene.querySelectorAll("h2 span > span");
  const edit = gsap.timeline({ paused: true })
    .from(box, { clipPath: "inset(46% 46% 46% 46%)", duration: 0.7, ease: "expo.inOut" }, 0)
    .set(box, { clipPath: "none" }, 0.7)
    .from(engineer, { yPercent: 105, duration: 0.6, ease: "expo.out" }, 0.35)
    .from(ai, { yPercent: 105, duration: 0.45, ease: "expo.out" }, 0.4)
    .fromTo(sky, { xPercent: 0 }, { xPercent: 7, duration: 2.8, ease: "none" }, 0);
  // AI engineer, data engineer, data scientist: the titles on the site.
  for (const [out, next, time] of [[ai, data, 1.15], [engineer, scientist, 1.9]]) {
    edit.to(out, { yPercent: -110, duration: 0.3, ease: "power3.in" }, time - 0.25)
      .from(next, { yPercent: 105, duration: 0.45, ease: "expo.out" }, time)
      .call(() => sound("tick"), [], time);
  }
  return { scene, draw(t) {
    edit.time(t);
    // The picture starts as dots and turns into a photo from the top down.
    const edge = span(t, 0.55, 1.5) * 1.5, out = pen.createImageData(W, H), pixels = new Uint32Array(out.data.buffer);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const level = BAYER[(y % 4) * 4 + (x % 4)];
      if ((edge - y / H) * 2 > level) continue;
      pixels[y * W + x] = light[(y * W + x) * 4] / 255 > level ? 0xfff1eced : 0xff11090b;
    }
    pen.putImageData(out, 0, 0);
  } };
}

function closing() {
  const scene = el(`<div class="intro-scene film film-end"><div class="hero-grid"></div><canvas></canvas>
    <p class="roles label">AI engineer / Data engineer / Data scientist</p><p class="mail label">${site.email}</p></div>`);
  stage.append(scene);
  const canvas = scene.querySelector("canvas"), ratio = devicePixelRatio, pen = canvas.getContext("2d");
  const W = innerWidth, H = innerHeight, lines = portrait ? site.name.toUpperCase().split(" ") : [site.name.toUpperCase()];
  canvas.width = W * ratio; canvas.height = H * ratio;
  const size = portrait ? W * 0.3 : W * 0.145, step = Math.max(2.2, size / 62);
  const sample = Object.assign(document.createElement("canvas"), { width: W, height: H }).getContext("2d", { willReadFrequently: true });
  sample.font = `900 ${size}px ${getComputedStyle(document.documentElement).getPropertyValue("--font-satoshi")}`;
  sample.letterSpacing = `${-0.045 * size}px`;
  sample.textAlign = "center";
  lines.forEach((line, i) => sample.fillText(line, W / 2, H * 0.5 + size * (0.3 + (i - (lines.length - 1)) * 0.86)));
  const alpha = sample.getImageData(0, 0, W, H).data, dots = [];
  let right = 0;
  for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
    if (alpha[(Math.round(y) * W + Math.round(x)) * 4 + 3] < 128) continue;
    if (y > H * 0.5) right = Math.max(right, x);
    dots.push([x, y, x + (Math.random() - 0.5) * W * 1.1, y + (Math.random() - 0.5) * H * 1.3, Math.random() * 0.25]);
  }
  const words = gsap.timeline({ paused: true }).from(scene.querySelectorAll("p"), { y: 16, autoAlpha: 0, duration: 0.4, stagger: 0.08, ease: "expo.out" }, 0.55);
  return { scene, draw(t) {
    words.time(t);
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    pen.clearRect(0, 0, W, H);
    pen.fillStyle = "#edecf1";
    for (const [x, y, fx, fy, late] of dots) {
      const k = 1 - (1 - span(t, late * 0.8, 0.6 + late)) ** 4;
      pen.fillRect(fx + (x - fx) * k, fy + (y - fy) * k, step * 0.74, step * 0.74);
    }
    const pop = gsap.parseEase("back.out(3)")(span(t, 0.75, 1)), dot = size * 0.15 * pop;
    pen.fillStyle = "#b4a1fb";
    pen.fillRect(right + size * 0.11 - dot / 2, H * 0.5 + size * (0.3 - 0.075) - dot / 2, dot, dot);
  } };
}

const stage = document.querySelector(".intro-film"), hud = stage.querySelector(".hud");
const intro = document.querySelector(".intro");
/** Everything that made a noise, with its time: the soundtrack is built from this list. */
const noises = [];
let now = 0;
const sound = (shot) => noises.push([now, shot]);
window.film = { sound, noises };

const section = document.querySelector("#method");
await document.fonts.ready;
const start = opening(intro);
const scenes = [
  { from: 0, draw: (t) => start.time(t), scene: null },
  { from: at.work, label: "04 / 08 — Selected work", ...await work() },
  { from: at.method, label: "05 / 08 — Method", ...method(section) },
  { from: at.services, label: "06 / 08 — Services", ...build() },
  { from: at.about, label: "07 / 08 — About", ...await about() },
  { from: at.contact, label: "08 / 08 — Contact", ...closing() },
];
stage.append(hud);
const [clock] = hud.querySelectorAll(".hud-foot > span"), bar = hud.querySelector(".hud-bar > span"), chapter = hud.querySelector(".intro-chapter");
await document.fonts.load("900 40px " + getComputedStyle(document.documentElement).getPropertyValue("--font-satoshi"));

scenes.slice(1).forEach(({ scene }) => { scene.style.visibility = "hidden"; });
let shown = -1;
window.seek = (t) => {
  now = t;
  const index = scenes.findLastIndex(({ from }) => t >= from), { from, draw, label } = scenes[index];
  if (index !== shown) {
    if (index) stage.querySelectorAll(".intro-scene").forEach((scene) => { scene.style.visibility = scene === scenes[index].scene ? "inherit" : "hidden"; });
    if (label) chapter.textContent = label;
    if (shown >= 0) sound("chapter");
    shown = index;
  }
  draw(t - from, (scenes[index + 1]?.from ?? end) - from);
  clock.textContent = timecode(Math.min(t, 18));
  bar.style.transform = `scaleX(${clamp(t / 18)})`;
};
window.ready = { end };
