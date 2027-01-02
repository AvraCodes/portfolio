import type { Slug } from "@/content/projects";
import { risks } from "@/content/risks";
import { player, stage, type Pen } from "./player";

const { PI, sin, cos, floor } = Math;
const TAU = PI * 2, SECONDS = 14;

/** Ground (center, edge), the light along each line, and the body behind the lines. */
type Look = { ground: [string, string]; lines: string[]; body: [string, string, string] };
const violet: Look = { ground: ["#312453", "#0d0919"], lines: ["#8c72ec", "#fcfaff", "#ad95ff", "#6042b4", "#ece5ff", "#a692fd"], body: ["#211541", "#110b20", "#483379"] };
const looks: Partial<Record<Slug, Look>> = {
  coco: { ground: ["#4a2d18", "#130b07"], lines: ["#e08a3c", "#fff6ea", "#ffb871", "#a35a20", "#ffe8cd", "#f2a257"], body: violet.body },
  skynet: { ground: ["#162e50", "#050c1c"], lines: ["#6f8cf0", "#f6fbff", "#7adfff", "#4650bd", "#e2eaff", "#93a6fd"], body: ["#14204a", "#0a1024", "#1a4a80"] },
  adrian: { ground: ["#482139", "#0d0919"], lines: ["#8c72ec", "#fcfaff", "#ffcdbd", "#6042b4", "#ece5ff", "#a692fd"], body: ["#211541", "#110b20", "#763758"] },
  sidestep: { ground: ["#113b3d", "#050f10"], lines: ["#34bfae", "#f4fffc", "#86ead9", "#1c8178", "#d8fff6", "#5fd8c6"], body: ["#0d3436", "#071718", "#1b6560"] },
};

/** One outline, drawn eighty times from back to front. The last ones hide the rest, so only the ridges show. */
function outline(slug: Slug) {
  const p = new Path2D();
  switch (slug) {
    case "skynet":
      p.moveTo(-245, 135); p.lineTo(144, -168); p.lineTo(42, 145); p.lineTo(-22, 42);
      break;
    case "sidestep":
      p.moveTo(-145, -150); p.lineTo(0, -150); p.lineTo(138, 0); p.lineTo(0, 150); p.lineTo(-145, 150); p.lineTo(-12, 0);
      break;
    case "adrian":
      p.moveTo(0, -208);
      p.bezierCurveTo(48, -169, 118, -151, 185, -143); p.bezierCurveTo(187, 16, 165, 135, 0, 217);
      p.bezierCurveTo(-165, 135, -187, 16, -185, -143); p.bezierCurveTo(-118, -151, -48, -169, 0, -208);
      break;
    case "brewweb":
      for (let i = 0; i < 180; i++) { const a = (i * TAU) / 180, r = 163 + 62 * cos(3 * a); p.lineTo(r * cos(a), r * sin(a)); }
      break;
    default: p.ellipse(0, 0, 170, 170, 0, 0, TAU);
  }
  p.closePath();
  return p;
}

/** Turns the canvas for outline `v`, from -1 at the back to 1 in front. Returns how much it scaled the line width. */
function place(c: CanvasRenderingContext2D, slug: Slug, v: number, phase: number) {
  const shrink = 1.19 - 0.44 * (v + 1);
  switch (slug) {
    case "coco": {
      const a = ((v + 1) * PI) / 2 + phase / 2;
      c.rotate(a); c.scale(1.52, 0.48 + 0.08 * sin(phase + 4 * a));
      return 1;
    }
    case "skynet":
      c.translate(31 + v * 61, -8 - v * 80); c.rotate(0.23 * v + 0.1 * sin(phase + v * 2)); c.scale(1.08, 0.84);
      return 1;
    case "sidestep":
      c.translate(v * 165, 34 * sin(v * 3 + phase)); c.rotate(-0.32 + 0.14 * cos(phase + v * 2)); c.scale(0.86, 1.12 + 0.22 * cos(v * 3 + phase));
      return 1;
    case "adrian": c.translate(-57 * v, 30 * v); c.rotate(0.12 + v * 0.46 + 0.16 * sin(phase)); break;
    default: c.rotate(0.55 + v * 0.78 + phase / 3);
  }
  c.scale(shrink, shrink);
  return shrink;
}

function threads({ ctx: c, view }: Pen, w: number, phase: number) {
  const silk = c.createLinearGradient(0, 130, w, 460);
  silk.addColorStop(0, "#b39bfd"); silk.addColorStop(0.5, "#fff3f0"); silk.addColorStop(1, "#fb9676");
  c.strokeStyle = silk;
  c.lineWidth = 1.35;
  for (let i = 0; i < 72; i++) {
    const u = i / 71, a = phase + u * 2;
    const from = 320 + sin(a) * 95, up = -150 + u * 545 + sin(a) * 135, down = 830 - u * 350 + cos(a) * 115, to = 260 + cos(a) * 135;
    c.beginPath();
    // Frames wider than the artwork: each thread runs on in the direction it had.
    c.moveTo(view.x, from + ((up - from) / (w * 0.28)) * view.x);
    c.lineTo(0, from);
    c.bezierCurveTo(w * 0.28, up, w * 0.58, down, w, to);
    c.lineTo(view.x + view.w, to + ((to - down) / (w * 0.42)) * -view.x);
    c.stroke();
  }
}

function marks(pen: Pen, w: number, phase: number) {
  const { ctx: c, view } = pen;
  pen.box(view.x, view.y, view.w, view.h, "#e8e6f0");
  for (let col = -13; col <= 13; col++) for (let row = -8; row <= 8; row++) {
    const group = floor((col + 13) / 9), ink = ["#171029", "#7955dd", "#3b3098"][group];
    const x = w / 2 + col * 26 + (group - 1) * 14, y = 315 + row * 26 + sin(col * 0.25 + row * 0.4 + phase * 2) * 24;
    const size = 6 + 13 * (0.5 + 0.5 * cos(col * 0.47 - row * 0.27 + phase));
    if (group === 1) { pen.dot(x, y, size * 0.55, ink); continue; }
    c.save();
    c.translate(x, y); c.rotate(group === 2 ? PI / 4 : 0);
    pen.box(-size / 2, -size / 2, size, size, ink);
    c.restore();
  }
}

function plot(pen: Pen, w: number, phase: number) {
  const x = (i: number) => 52 - w / 2 + (i * (w - 104)) / (risks.length - 1);
  const active = floor((((phase / TAU) * 2) % 1) * risks.length);
  pen.text(x(0), -242, "ILLUSTRATION  /  64 MADE-UP SCORES", 17, "#a1bedc", 500, "left", true);
  pen.text(x(0), -180, 'plt.stem(df["risk"])', Math.round(w * 0.063), "#eef6ff", 500, "left", true);
  risks.forEach((value, i) => {
    const top = 196 - value * 3, color = active === i ? "#ffffff" : i < active ? "#8de7ff" : "#baacff";
    pen.box(x(i) - 1.5, top, 3, 196 - top, color);
    pen.dot(x(i), top, active === i ? 8 : 4.6, color);
  });
  pen.box(x(active) - 1, -126, 2, 346, "#ffffff66");
}

function grid(pen: Pen, w: number) {
  const { ctx: c, view } = pen, right = view.w / 2, bottom = view.h / 2;
  c.lineWidth = 1;
  c.strokeStyle = "#c7b9ff13";
  c.beginPath();
  for (let at = 0; at <= Math.max(right, bottom); at += 60) for (const side of [-at, at]) {
    c.moveTo(side, -bottom); c.lineTo(side, bottom);
    c.moveTo(-right, side); c.lineTo(right, side);
  }
  c.stroke();
  for (const x of [34 - w / 2, w / 2 - 34]) for (const y of [-281, 281]) {
    pen.box(x - 7, y, 15, 1, "#dbd2ff99"); pen.box(x, y - 7, 1, 15, "#dbd2ff99");
  }
}

/** Every project's picture: an abstract study that loops without a seam. */
export function mount(host: HTMLElement, slug: Slug) {
  const shape = outline(slug), look = looks[slug] ?? violet;
  return player(host, SECONDS, (pen, t, mobile) => {
    const c = pen.ctx, w = mobile ? 742 : 858, phase = (t * TAU) / SECONDS;
    if (slug === "comment-category-prediction") return marks(pen, w, phase);
    if (slug === "zoya") { stage(pen, w, "#653d68", "#180f25"); return threads(pen, w, phase); }
    const [center, edge] = slug === "alvyn" ? looks.skynet!.ground : look.ground;
    stage(pen, w, center, edge);
    c.translate(w / 2, 315);
    grid(pen, w);
    if (slug === "alvyn") return plot(pen, w, phase);

    const light = c.createLinearGradient(-215, -200, 185, 205), body = c.createLinearGradient(-150, 160, 145, -160);
    [0, 0.22, 0.46, 0.65, 0.85, 1].forEach((at, i) => light.addColorStop(at, look.lines[i]));
    [0, 0.5, 1].forEach((at, i) => body.addColorStop(at, look.body[i]));
    c.lineJoin = "round";
    c.fillStyle = body;
    c.strokeStyle = light;
    for (let i = 0; i <= 80; i++) {
      c.save();
      c.lineWidth = 1.55 / place(c, slug, i / 40 - 1, phase);
      if (slug !== "coco") c.fill(shape); // the iris is open wire, and its rings leave the pupil free
      c.stroke(shape);
      c.restore();
    }
  });
}
