export type Scene = {
  play(): void; pause(): void; seek(seconds: number): void; destroy(): void; duration: number;
};
export const clamp = (n: number) => Math.min(1, Math.max(0, n));
export const ease = (n: number) => 1 - (1 - clamp(n)) ** 4;
export const pulse = (t: number, start: number, end: number, ramp = .35) =>
  ease((t - start) / ramp) * ease((end - t) / ramp);
export const ink = "#101012";

export class Pen {
  constructor(readonly ctx: CanvasRenderingContext2D, readonly sans: string, readonly mono: string) {}
  box(x: number, y: number, w: number, h: number, color: string, radius = 0) {
    const c = this.ctx;
    c.fillStyle = color;
    if (!radius) c.fillRect(x,y,w,h);
    else { c.beginPath(); c.roundRect(x,y,w,h,radius); c.fill(); }
  }
  dot(x: number, y: number, r: number, color: string) {
    const c = this.ctx;
    c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fillStyle = color; c.fill();
  }
  text(x: number, y: number, value: string, size: number, color: string, weight = 500,
       align: CanvasTextAlign = "left", mono = false, tracking = mono ? 0 : -.035) {
    const c = this.ctx;
    c.fillStyle = color;
    c.font = weight + " " + size + "px " + (mono ? this.mono : this.sans);
    c.textAlign = align;
    c.letterSpacing = size * tracking + "px";
    c.fillText(value,x,y);
  }
}

type Paint = (pen: Pen, t: number, mobile: boolean, images: HTMLImageElement[]) => void;

// Each frame depends only on local seconds and dimensions. Playback never advances a paused clock.
export function player(host: HTMLElement, duration: number, paint: Paint, assets: string[] = []): Scene {
  const canvas = document.createElement("canvas");
  const c = canvas.getContext("2d", { alpha: false })!;
  const css = getComputedStyle(host);
  const pen = new Pen(c, css.getPropertyValue("--font-satoshi"), css.getPropertyValue("--font-mono"));
  const images = assets.map(src => { const image = new Image(); image.src = src; return image; });
  let seconds = 0, playing = false, ready = false, dead = false, last = 0, raf = 0;
  const draw = () => {
    if (!ready || dead) return;
    const mobile = host.clientWidth / host.clientHeight < 1.27;
    c.save();
    c.scale(canvas.width / (mobile ? 742 : 858), canvas.height / 630);
    paint(pen, seconds, mobile, images);
    c.restore();
  };
  const measure = () => {
    const ratio = Math.min(devicePixelRatio, 2, 1800 / host.clientWidth);
    canvas.width = Math.max(1, Math.round(host.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(host.clientHeight * ratio));
    draw();
  };
  const resize = new ResizeObserver(measure);
  function frame(now: number) {
    seconds = (seconds + Math.max(0, now - last) / 1000) % duration;
    last = now;
    draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (ready && playing && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }
  Promise.all([document.fonts.ready, ...images.map(image => image.decode())]).then(() => {
    if (dead) return;
    ready = true;
    measure();
    host.append(canvas);
    resize.observe(host);
    start();
  }).catch(() => { /* Leave the poster visible if an asset cannot decode. */ });
  function pause() { playing = false; cancelAnimationFrame(raf); raf = 0; }
  return {
    duration, pause,
    play() { if (!dead) { playing = true; start(); } },
    seek(time) { seconds = ((time % duration) + duration) % duration; last = performance.now(); draw(); },
    destroy() { dead = true; pause(); resize.disconnect(); canvas.remove(); },
  };
}

// A low-contrast studio backdrop. The reflected strip samples only the finished artwork.
export function stage(p: Pen, width: number, center: string, edge: string) {
  const c = p.ctx;
  const light = c.createRadialGradient(width / 2, 310, 0, width / 2, 310, width * .67);
  light.addColorStop(0, center);
  light.addColorStop(1, edge);
  c.fillStyle = light;
  c.fillRect(0, 0, width, 630);
}
export function reflection(p: Pen, width: number, floor: number, color: string) {
  const c = p.ctx;
  c.save();
  c.beginPath(); c.rect(0, floor+5, width, 630-floor-5); c.clip();
  c.translate(0, floor * 2 + 10);
  c.scale(1, -1);
  c.globalAlpha = .18;
  c.drawImage(c.canvas, 0, 0, width, 630);
  c.restore();
  const fade = c.createLinearGradient(0, floor, 0, 625);
  fade.addColorStop(0, "transparent");
  fade.addColorStop(1, color);
  c.fillStyle = fade;
  c.fillRect(0, floor, width, 630-floor);
}
