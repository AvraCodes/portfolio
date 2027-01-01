import { python } from "@/content/projects";
import { player, clamp, ease, pulse, stage } from "./player";

export function mount(element: HTMLElement) {
  return player(element, 8, (p,time,m) => {
    const t=(time+4.48)%8;
    const c=p.ctx,w=m?742:858,amber="#ffac4b",red="#ff5445";
    const size=(w-38)/12;
    stage(p,w,"#271d18","#0b090a");
    c.translate(w/2,316);
    c.transform(.81,.038,-.015,.73,0,0);
    c.translate(-w/2,-315);
    p.box(-3,-52,w+6,685,"#484440",16);
    p.box(-1,-50,w+2,681,"#211f1e",15);
    for(let i=0;i<3;i++)p.dot(25+i*20,-25,5,["#e16f5d","#edb751","#66ad7a"][i]);
    p.text(w/2,-19,"redteam_v2-s0.jsonl",18,"#e9dfd1",500,"center",true);
    c.beginPath();c.roundRect(0,0,w,630,[0,0,14,14]);c.clip();
    p.box(0,0,w,630,"#100f0e");
    c.save();
    c.translate(0,270*(1-pulse(t,.95,8,.9)));
    p.text(7,31,python.read,(w-14)/(python.read.length*.6),"#847e78",500,"left",true);
    p.text(7,110,python.error,size,red,500,"left",true);
    p.box(0,88,(size*6.6+23)*pulse(t,1.04,8,.57),7,red);
    p.text(w-22,101,python.exception,size*.61,red,500,"right",true);
    const typed=Math.floor(python.fix.length*clamp((t-1.48)/1.12));
    c.globalAlpha=1-ease((t-7.3)/.7);
    const fix=python.fix.slice(0,typed);
    const x=15;
    p.text(x,203,fix.slice(0,9),size,"#f6eada",500,"left",true);
    p.text(x+5.4*size,203,fix.slice(9,19),size,amber,500,"left",true);
    if(typed===20)p.text(x+11.4*size,203,")",size,"#f6eada",500,"left",true);
    if(t>1.45 && typed<20)p.box(x+typed*.6*size,149,5,62,amber);
    c.restore();
    const step=w/63;
    python.risks.forEach((risk,i)=>{
      const delay=2.54+(i*17%29)*.053+i*.008;
      const progress=clamp((t-delay)/1.04);
      if(!progress)return;
      const endX=i*step, endY=627-3.69*risk;
      const start=i%python.fix.length;
      const release=clamp((t-6.68-i*.006)/.88);
      const y=232+(endY-232)*progress**2+470*release**2;
      const px=endX+((start+.5)*size*.6+x-endX)*(1-progress)**2;
      const convert=clamp((progress-.48)*2.3);
      if(convert>0){
        c.globalAlpha=convert;
        p.box(px-step*.23,y,step*.46,Math.max(0,650-y),"#c0742f");
        p.dot(px,y,step*.50,amber);
      }
      if(convert<1){
        c.globalAlpha=(1-convert)*Math.min(1,progress*6);
        c.save(); c.translate(px,y); c.rotate(Math.sin(i*13)*progress);
        p.text(0,9,python.fix[start],size*(.63-.32*progress),amber,500,"center",true);
        c.restore();
      }
      c.globalAlpha=1;
    });
  });
}
