import { gsap } from "@/lib/motion";

export function direct(root: HTMLElement) {
  const find = (name: string) => root.querySelector<HTMLElement>(".services-" + name)!;
  const words = Array.from(find("intro").children) as HTMLElement[];
  const track = find("track"), strip = find("window"), trail = find("trail");
  const rows = root.querySelectorAll<HTMLAnchorElement>(".services-row");
  const events = new AbortController();
  const options = { signal: events.signal };
  const pool = Array.from({ length: 4 }, () => new Image());
  let lastX = 0, lastY = 0, distance = 0, count = 0;
  const lines = root.querySelectorAll<HTMLElement>(".services-line");
  for (const line of lines) {
    const letters = Array.from(line.textContent, (char,index) => {
      const letter = document.createElement("span");
      letter.textContent = letter.dataset.char = char;
      letter.style.transitionDelay = index * 16 + "ms";
      return letter;
    });
    line.replaceChildren(...letters);
  }

  for (const row of rows) {
    const pictures = [new Image(), new Image()];
    row.addEventListener("pointerenter", e => {
      if (e.pointerType !== "mouse") return;
      if (!pictures[0].src) [row.pathname, row.dataset.also].forEach((path, i) => { pictures[i].src = path + "/desktop.webp"; }); // only a mouse ever shows them
      const box = row.getBoundingClientRect();
      row.dataset.edge = e.clientY < box.top + box.height / 2 ? "top" : "bottom";
      row.dataset.active = "";
      lastX = e.clientX;
      lastY = e.clientY;
      distance = 0;
    }, options);
    row.addEventListener("pointerleave", () => { delete row.dataset.active; }, options);
    row.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse" || !pictures[count % 2].naturalWidth) return;
      distance += Math.hypot(e.clientX-lastX,e.clientY-lastY);
      lastX = e.clientX;
      lastY = e.clientY;
      if (distance < 120) return;
      distance %= 120;
      const picture = pictures[count % 2], img = pool[count++ % pool.length];
      gsap.killTweensOf(img);
      img.src = picture.src;
      trail.append(img);
      gsap.fromTo(img, { x:lastX, y:lastY, xPercent:-50, yPercent:-50, rotation:count%2?8:-7, scale:.55, opacity:0 },
        { scale:1, opacity:1, ease:"expo.out", duration:.45 });
      gsap.to(img, { scale:.7, opacity:0, delay:.5, duration:.42, ease:"power3.in", onComplete:()=>img.remove() });
    }, options);
  }

  const originals = Array.from(track.children);
  for (const child of originals) {
    const clone = child.cloneNode(true) as HTMLElement;
    clone.setAttribute("aria-hidden","true");
    track.append(clone);
  }
  let visible = false, hovering = false, width = 1, top = 0, prev = NaN;
  let x = 0, speed = 46;
  strip.addEventListener("pointerenter", e => { hovering = e.pointerType === "mouse"; }, options);
  strip.addEventListener("pointerleave", () => { hovering = false; }, options);
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; prev = NaN; });
  seen.observe(root);
  const resize = new ResizeObserver(() => {
    width = track.getBoundingClientRect().width / 2;
    top = find("intro").getBoundingClientRect().top + scrollY;
    prev = NaN;
  });
  resize.observe(root);
  resize.observe(track);
  const tick = (_time:number, delta:number) => {
    if (!visible || document.hidden) return;
    const y = scrollY;
    if (prev !== y) {
      const progress = (y + innerHeight*.92 - top) / (innerHeight*.36);
      words.forEach((word,i) => {
        const opacity = String(.22 + .78 * gsap.utils.clamp(0,1,progress*(words.length+3)-i));
        if (word.style.opacity !== opacity) word.style.opacity = opacity;
      });
    }
    const boost = Number.isFinite(prev) ? Math.min(420, Math.abs(y-prev)*12) : 0;
    prev = y;
    const dt = Math.min(64,delta)/1000;
    speed += ((hovering ? 8 : 46) + boost - speed)*(1-Math.exp(-7*dt));
    x = (x + speed*dt) % width;
    track.style.transform = "translate3d("+(-x)+"px,0,0)";
  };
  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    seen.disconnect();
    resize.disconnect();
    events.abort();
    gsap.killTweensOf(pool);
    trail.replaceChildren();
    track.replaceChildren(...originals);
    track.style.transform = "";
    words.forEach(word => word.style.opacity = "");
    lines.forEach(line => line.textContent = line.textContent);
    rows.forEach(row => { delete row.dataset.active; delete row.dataset.edge; });
  };
}
