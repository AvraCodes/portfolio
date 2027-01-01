import { gsap } from "@/lib/motion";
import { play } from "@/lib/sound";
import { method } from "@/content/method";

// The authored edit lasts 21.55 units. Insert six pauses without moving the edit points.
const rests = [1.95, 5.5, 9.98, 14.17, 16.6, 20.55];
function editTime(travel: number) {
  let t = travel;
  for (const at of rests) t -= gsap.utils.clamp(0, 1.8, t - at);
  return t;
}

export function direct(root: HTMLElement) {
  const one = (name: string) => root.querySelector<HTMLElement>(".method-" + name)!;
  const pin = one("pin"), cursor = one("cursor"), lock = one("lock");
  const roll = one("roll").firstElementChild as HTMLElement;
  const week = one("week"), number = week.querySelector("b")!, tool = week.lastElementChild!;
  const names = Array.from(roll.children, el => el.textContent!);
  const label = lock.querySelector("span")!;
  const line = root.querySelector<SVGPathElement>(".method-right path")!;
  const length = line.getTotalLength();
  let timeline: gsap.core.Timeline, y = NaN, start = 0, run = 1, period = 0;
  let disposed = false, previous = -1, locked = true;

  const draw = () => {
    if (scrollY === y) return;
    y = scrollY;
    const progress = gsap.utils.clamp(0, 1, (y-start)/run);
    if (progress === previous) return;
    previous = progress;
    const t = editTime(progress * 32.35);
    timeline.time(t, true);
    // Keep the tools moving during the hold. Only the selected word is locked.
    if (t < 6.5 || number.textContent !== "52") {
      const fraction = Math.min(1, progress / .306);
      const count = Math.min(51, Math.floor(52 * fraction));
      if (number.textContent !== String(count + 1).padStart(2,"0")) {
        if (count >= Number(number.textContent)) play("tick"); // only on the way forward
        number.textContent = String(count + 1).padStart(2,"0");
        tool.textContent = names[count % (names.length/2)];
      }
      const rows = fraction * 8 + Math.max(0, fraction - .71) ** 2 * 85;
      roll.style.transform = "translate3d(0," + (-period * (rows / (names.length/2) % 1)) + "px,0)";
    }
    if (locked !== (t >= 5.25)) {
      locked = !locked;
      lock.toggleAttribute("data-open", !locked);
      label.textContent = locked ? method.locked : method.lock;
    }
  };

  function measure() {
    if (disposed) return;
    timeline?.revert();
    root.setAttribute("data-ready", "");
    const rect = pin.getBoundingClientRect(), w = rect.width, h = rect.height;
    start = root.getBoundingClientRect().top + scrollY - .55*h;
    run = root.offsetHeight - .45*h;
    period = roll.offsetHeight / 2;
    const box = (selector: string) => {
      const b = one(selector).getBoundingClientRect();
      return { x:b.left-rect.left, y:b.top-rect.top, w:b.width, h:b.height };
    };
    const select = box("rigour .method-frame"), button = box("lock"), data = box("data");
    const ai = box("replace .method-word"), answer = box("answer i"), stop = box("right .method-stop");
    const pen = line.getScreenCTM()!;
    const tl = timeline = gsap.timeline({paused:true, defaults:{ease:"power2.inOut"}});
    const all = (s:string) => root.querySelectorAll<HTMLElement>(s);
    const move = (x:number, y:number, at:number, duration:number) => {
      tl.to(cursor,{ x,y,duration },at);
    };
    const click = (at:number) => {
      tl.to(cursor,{scale:.84,duration:.055,repeat:1,yoyo:true},at)
        .fromTo(one("cursor i"),{opacity:1,scale:.15},{opacity:0,scale:1,duration:.31,immediateRender:false},at);
    };
    const fade = (name:string, from:number, to:number) => {
      tl.from(one(name),{opacity:0,duration:.21},from)
        .to(one(name),{opacity:0,y:-24,duration:.3},to);
    };

    // Letters rise from behind a hard edge a little below their own line.
    const rise = (letters: NodeListOf<HTMLElement>, at: number, vars: gsap.TweenVars) =>
      tl.fromTo(letters, {yPercent:120,clipPath:"inset(-20% -10% 100% -10%)"}, {yPercent:0,clipPath:"inset(-20% -10% -20% -10%)",ease:"expo.out",...vars}, at);

    tl.set(cursor,{x:w*.82,y:h*.78,opacity:0},0)
      .from(all(".method-mask > span"),{yPercent:110,duration:.9,stagger:.08,ease:"expo.out"},0)
      .to(all(".method-models h2,.method-models .method-count"),{opacity:0,y:-24,duration:.28},2.32)
      .to([week,one("roll")],{opacity:0,duration:.32},6.04);

    fade("rigour",2.53,6.04);
    rise(all(".method-rigour .method-char,.method-rigour .method-stop"),2.57,{stagger:.043,duration:.86});
    tl.to(cursor,{opacity:1,duration:.21},3.3)
      .from(one("rigour .method-frame"),{clipPath:"inset(0% 100% 100% 0%)",duration:.7},4.05)
      .set(one("rigour .method-frame"),{clipPath:"none"},4.75)
      .from([lock,one("rigour .method-tag")],{opacity:0,scale:.8,duration:.17},4.75);
    move(select.x,select.y,3.38,.67);
    click(4.05);
    move(select.x+select.w,select.y+select.h,4.05,.7);
    move(button.x+button.w*.58,button.y+button.h*.68,4.77,.48);
    click(5.25);
    tl.to(one("cursor .tag"),{y:-65,duration:.22},4.83)
      .to(one("cursor .tag"),{y:0,duration:.3},6.25);
    move(w*.76,h*.77,5.85,.89);

    fade("rename",6.27,10.41);
    tl.set(one("data"),{visibility:"visible"},0)
      .from(one("data i"),{scaleX:0, duration:.13},7.86)
      .set(one("data"),{visibility:"hidden"},8.2)
      .from(all(".method-replace .method-char"),{opacity:0,duration:.02,stagger:.25},8.2)
      .from(one("replace .method-frame"),{opacity:0,duration:.1},8.2)
      .from(one("lead i"),{scaleX:0,duration:.38},8.8)
      .from(all(".method-lead .method-char"),{opacity:0,stagger:{each:.045,repeat:2,yoyo:true},duration:.07},9.1)
      .to(one("lead i"),{opacity:0,duration:.2},9.7);
    move(data.x+data.w*.57,data.y+data.h*.62,6.91,.84);
    click(7.75); click(7.87);
    move(ai.x+ai.w,ai.y+ai.h,8.17,.45);
    move(w*.78,h*.77,8.98,.85);

    fade("prompt",10.68,15.28);
    const letters=all(".method-type .method-char");
    const ax=answer.x+answer.w/2, ay=answer.y+answer.h/2;
    tl.from(letters,{opacity:0,duration:.01,stagger:1.3/letters.length},10.75)
      .from(one("focus"),{opacity:0,duration:.5},12.1)
      .from(one("focus"),{filter:"blur(8px)",duration:.65},13.45)
      .from(one("answer i"),{scale:1.6,opacity:0,duration:.53},12.85);
    move(ax,ay,12.31,1.04);
    click(13.35);
    move(w*.74,h*.79,13.48,.64);

    const circle = (r:number,x:number,y:number) => `circle(${r}px at ${x}px ${y}px)`;
    const radius = Math.hypot(w,h);
    const sx = stop.x+stop.w/2, sy = stop.y+stop.h/2;
    tl.fromTo(one("paper"),{clipPath:circle(0,ax,ay)}, {clipPath:circle(radius,ax,ay),duration:1.3},14.25)
      .from(one("echo"),{clipPath:"inset(0% 100% 0% 0%)",duration:.9},15)
      .from(all(".method-echo span + span"),{opacity:0,duration:.05},17.2) // on top of the first line they would thicken it
      .to(all(".method-echo span"),{yPercent:i=>(i-3)*100,duration:.44,stagger:.035},17.2)
      .to(one("echo"),{opacity:0,duration:.38},17.62)
      .from(one("sure"),{opacity:0,yPercent:90,duration:.65,ease:"expo.out"},18.1)
      .from(one("right .method-stop"),{opacity:0,scale:0,duration:.38,ease:"back.out(3)"},19.1)
      .fromTo(line,{strokeDasharray:`${length} ${length*2}`,strokeDashoffset:length},{strokeDashoffset:0,duration:.95,ease:"none"},19.4);
    rise(all(".method-right .method-char"),18.35,{duration:.68,stagger:.085});
    // Sample the real SVG path so the tip follows the same curve in both orientations.
    for (let i=0;i<=24;i++) {
      const point=line.getPointAtLength(length*i/24).matrixTransform(pen);
      tl.to(cursor,{x:point.x-rect.left,y:point.y-rect.top,duration:i?.95/24:.82,ease:i?"none":"power2.inOut"},i?19.4+.95*(i-1)/24:18.58);
    }
    move(sx,sy,20.35,.26);
    click(20.66);
    tl.to(cursor,{opacity:0,duration:.18},20.72)
      .fromTo(one("paper"),{clipPath:circle(radius,sx,sy)},{clipPath:circle(0,sx,sy),immediateRender:false,duration:.65},20.7)
      .set(one("remnant"),{x:stop.x,y:stop.y,opacity:0},0)
      .set(one("remnant"),{opacity:1},21.08)
      .to(one("remnant"),{opacity:0,duration:.15},21.4);
    cursor.toggleAttribute("data-left", w<900);
    previous=-1;
    y=NaN;
    draw();
  }

  measure();
  const observer = new ResizeObserver(measure);
  observer.observe(pin);
  document.fonts.ready.then(measure);
  gsap.ticker.add(draw);
  return () => {
    disposed=true;
    observer.disconnect();
    gsap.ticker.remove(draw);
    timeline.revert();
    root.removeAttribute("data-ready");
    cursor.removeAttribute("data-left");
    lock.removeAttribute("data-open");
    label.textContent=method.locked;
    roll.style.transform="";
    number.textContent="52";
    tool.textContent=names[51 % (names.length / 2)];
  };
}
