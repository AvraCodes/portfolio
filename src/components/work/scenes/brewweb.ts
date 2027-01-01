import { clients } from "@/content/projects";
import { player, clamp, stage, reflection } from "./player";

export function mount(element: HTMLElement) {
  return player(element, 9, (p,time,m,images) => {
    const c=p.ctx,w=m?742:858, h= m?62:48;
    const step=Math.floor(time/3);
    const width=w/3;
    stage(p,w,"#302318","#0c0c0c");
    c.save();
    c.translate(w/2,298+4*Math.sin(time*Math.PI*2/9));
    c.transform(.86,-.027,.015,.735,0,0);
    c.translate(-w/2,-315);
    p.box(-3,-3,w+6,636,"#4a4440",16);
    c.beginPath();c.roundRect(0,0,w,630,14);c.clip();
    p.box(0,0,w,630,"#100f0d");
    for(let j=0;j<3;j++){
      const phase=clamp((time%3-1.65-j*.17)/.86);
      const fold=Math.cos(Math.PI*phase);
      const id=(step+j+(phase>=.5?1:0))%3;
      const center=width*(j+.5);
      const side=j-1;
      c.save();
      c.translate(center, (630+h)/2);
      c.transform(Math.abs(fold)*(side?.974:1),-.056*side+.19*Math.sin(phase*Math.PI),0,1,0,0);
      c.translate(-width/2,-(630-h)/2);
      c.beginPath();c.rect(0,0,width,630-h);c.clip();
      const color=["#241811","#42160e","#100d10"][id];
      const accent=["#ffe4c2","#ffdec0","#ff961d"][id];
      p.box(0,0,width,630,color);
      if(id===0) {
        c.drawImage(images[0],0,0,436,724,0,117,width,Math.round(width*724/436));
      } else if(id===1) {
        const size=m?310:350;
        c.drawImage(images[1],width/2-size*.8,101,size*530/366,size);
        const shade=c.createLinearGradient(0,101,0,101+size);
        shade.addColorStop(0,color);shade.addColorStop(.22,"transparent");
        shade.addColorStop(.78,"transparent");shade.addColorStop(1,color);
        c.fillStyle=shade;c.fillRect(0,100,width,size+2);
        c.strokeStyle=accent;c.lineWidth=1.4;
        c.beginPath();c.arc(width/2,472,6,0,7);c.stroke();
        for(const x of [24,width/2+21])p.box(x,471,width/2-45,1,accent);
      } else {
        c.save();c.translate(width/2,294);
        const r=width*.472;
        c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.clip();
        c.drawImage(images[2],-r*1.17,-r,r*2.34,r*2);
        c.rotate(-.3+Math.sin(time*Math.PI*2/9)*.14);
        c.strokeStyle="#ff8d29";c.lineWidth=1.5;
        for(let i=1;i<=4;i++) {
          c.beginPath();c.ellipse(0,0,r*i/4,r,0,0,7);c.stroke();
          c.beginPath();c.ellipse(0,0,r,r*i/4,0,0,7);c.stroke();
        }
        c.restore();
        p.box(width/2-24,474,48,3,accent);
      }
      p.text(width/2,83,clients[id],m?43:50,accent,id===1?500:900,"center");
      c.globalAlpha=.48*(1-Math.abs(fold));
      p.box(0,0,width,630,"black");
      c.restore();
    }
    p.box(0,0,w,h,"#191819");
    for(let i=0;i<3;i++)p.dot(23+19*i,h/2,5,["#f7efe5","#b8b1ac","#787570"][i]);
    p.box(w*.24,7,w*.52,h-14,"#2b2929",6);
    p.text(w/2,h/2+(m?10:6),clients[(step+1+(time%3>2.25?1:0))%3],m?28:17,"white",500,"center",true);
    p.box(w-39,h/2,19,2,"white");p.box(w-30,h/2-9,2,19,"white");
    c.restore();
    reflection(p,w,544,"#0c0c0c");
  },["coffee","dancer","globe"].map(name=>"/work/brewweb/"+name+".webp"));
}
