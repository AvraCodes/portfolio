import { flight } from "@/content/projects";
import { player, clamp, pulse, ink, stage } from "./player";

export function mount(element: HTMLElement) {
  return player(element, 10, (p,time,m) => {
    const c = p.ctx, yellow = "#ffcd00";
    const t = (time+1.75)%10;
    const times = [0, .85, 1.23, 3.05, 4.13, 5.23, 6.33, 7.62, 8.85];
    const states = [0,1,0,1,2,3,4,5,6];
    const i = times.filter(start => t>=start).length-1;
    const [state,role] = flight.steps[states[i]];
    const previous = flight.steps[states[(i+states.length-1)%states.length]][0];
    const fail = pulse(t,1.23,2.81,.23);
    const size = m ? 29 : 19;
    const w = m ? 742 : 858;
    stage(p,w,"#151615","#050607");
    for (let n = -20; n <= 20; n++) {
      p.box(w/2+n*42,p.view.y,1,p.view.h,"#ffffff09");
      p.box(p.view.x,315+n*42,p.view.w,1,"#ffffff09");
    }
    c.translate(w/2,315+4*Math.sin(time*Math.PI/5));
    c.scale(m?.87:.8,m?.87:.8);
    c.translate(-w/2,-315);
    p.box(-9,28,w+18,556,"#373732",14);
    p.box(-7,30,w+14,552,"#101111",13);
    p.box(0,39,w,110,yellow,5);
    p.box(0,415,w,154,yellow,5);
    for (const x of [12,w-12]) for(const y of [171,397]) {
      p.dot(x,y,4,"#474740");p.box(x-2,y,4,1,"#171714");
    }
    c.save();
    c.translate(36,60); c.rotate(-.45);
    c.fillStyle = ink;
    c.fill(new Path2D("M-7 43L21 36 24 9 30 4 33 36 61 43 61 50 33 46 33 64 41 69 41 74 28 72 15 74 15 69 22 64 22 46 -7 50Z"));
    c.restore();
    p.text(123,119,flight.code,69,ink,900);
    p.text(w-33,117,flight.aircraft,53,ink,500,"right",true);
    p.box(32,148,w-64,3,ink);
    p.text(32,201,flight.label,size,"#d7d8cf",500,"left",true);
    p.text(w-32,201,role,size,"#d7d8cf",500,"right",true);
    c.save();
    const dt = t-times[i];
    if (i===2) c.translate(0,Math.sin(dt*58)*15*Math.exp(-dt*12));
    p.box(0,222,w,180,"#050505");
    const letters = state;
    const old = previous;
    const count = Math.max(9, letters.length, dt<.5 ? old.length : 0);
    const width = (w-24)/count;
    for(let j=0;j<count;j++) {
      const f = clamp((dt-j*.009)/(i===2?.14:.32));
      const side = (s:string) => s[j-Math.floor((count-s.length)/2)] || "";
      c.save();
      c.translate(12+(j+.5)*width,312);
      c.scale((width-4)/95,1);
      // The fixed halves sit behind the leaf that swings down around the seam.
      const leaf = (top: boolean, value: string, scale = 1) => {
        c.save();
        c.scale(1,scale);
        c.beginPath();
        c.rect(-47,top ? -84 : 0,94,84);
        c.clip();
        p.box(-47,-84,94,168,top ? "#30312d" : "#222320",6);
        c.scale(.81,1.26);
        p.text(0,40,side(value),114,yellow,900,"center");
        c.restore();
      };
      leaf(true, f===0 ? old : letters);
      leaf(false, f===1 ? letters : old);
      if (f>0 && f<1) leaf(f<.5, f<.5 ? old : letters, Math.abs(Math.cos(Math.PI*f)));
      p.box(-48,-2,96,4,ink);
      for(const x of [-48,43]) p.box(x,-10,5,20,ink);
      c.restore();
    }
    c.restore();
    c.globalAlpha=clamp(2*fail-1);
    c.fillStyle=ink;
    c.fill(new Path2D("M31 502L65 440 100 502Z"));
    p.text(65,495,"!",45,yellow,900,"center");
    p.text(117,498,flight.refusal,m?51:60,ink,900);
    for(let x=w-131;x<w-44;x+=14) {
      c.fillStyle=ink;
      c.fill(new Path2D("M"+x+" 502l19 -54h7l-19 54Z"));
    }
    p.text(32,548,flight.cause,m?27:22,ink,500,"left",true);
    c.globalAlpha=clamp(1-2*fail);
    p.text(32,488,state,m?50:60,ink,900);
    for(let j=0;j<7;j++) p.box(33+j*(w-60)/7,526,(w-60)/7-7,12,j<=states[i]?ink:"#dfa900");
  });
}
