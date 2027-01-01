import { mouse } from "@/content/projects";
import { player, pulse, stage } from "./player";

const cyan = "#53f6ff";
export function mount(element: HTMLElement) {
  return player(element, 7, (p,time,m,[setup]) => {
    const t = (time+4.4)%7;
    const c = p.ctx;
    const a = pulse(t,.9,2.1)+pulse(t,3.64,6.4);
    const b = pulse(t,2.35,3.55)+pulse(t,4,6.4);
    const w = m?742:858;
    stage(p,w,"#15242e","#070a0e");
    const drift = Math.sin(time*2*Math.PI/7);
    c.save();
    c.translate(w/2-85,296+5*drift);
    c.transform(1,-.048,.025,1,0,0);
    p.box(-212,-209,424,418,"#4c555d",13);
    c.beginPath();c.roundRect(-210,-207,420,414,12);c.clip();
    c.drawImage(setup,-210,-207,420,414);
    c.restore();
    c.save();
    c.translate(w/2-130,483-4*drift);
    p.box(-175,-51,350,114,"#41454a",17);
    p.box(-174,-50,348,112,"#161a1e",16);
    c.strokeStyle="#64717b"; c.lineWidth=1.5;
    c.stroke(new Path2D("M-150 -13v-12H17v12"));
    p.box(-97,-36,60,22,"#161a1e");
    p.text(-67,-20,mouse.system,14,"#c4c6c9",500,"center",true);
    for (let i=0;i<5;i++) {
      const active=[0,0,0,a,b][i]>.5;
      p.text(-126+i*63,39,active?"1":"0",66,active?cyan:"#76848d",500,"center",true);
    }
    c.restore();
    c.translate(w/2+175,325+7*drift);
    c.rotate(.28+.03*(a-b)); c.scale(.76,.76);
    const gradient=(...colors:string[])=>{
      const g=c.createLinearGradient(-175,-98,155,49);
      colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
      return g;
    };
    const shell=gradient("#26374a","#394c63","#1f3048","#0b1527","#050913");
    const rim=gradient("#98bacb","#334662","#10192a");
    function part(d:string, fill:string|CanvasGradient, stroke:string|CanvasGradient="#050913"){
      const path=new Path2D(d);
      c.fillStyle=fill; c.fill(path); c.strokeStyle=stroke; c.stroke(path);
    }
    part("M-163 -140C-147 -237 -92 -274 4 -270C115 -265 171 -206 175 -74L171 86C168 256 106 299 -6 298C-128 297 -192 215 -177 75Z","#0e1b2d");
    part("M-156 -149Q-136 -273 5 -270C119 -266 181 -215 174 -59L172 64Q170 230 68 274Q-64 301 -126 199C-164 132 -106 76 -120 -20Z",shell,rim);
    c.lineWidth=4;
    part("M-155 -146C-131 -239 -98 -265 8 -270L15 -73L-119 -15Z",rim);
    part("M14 -270Q178 -263 175 -72L165 -10L23 -73Z",shell);
    p.box(-10,-234,52,178,"#070e18",25);
    p.box(-2,-219,36,97,"#203148",16);
    for(let i=0;i<14;i++) p.box(2,-211+i*6,28,2,"#526178");
    p.box(8,-100,16,24,"#374961",6);
    c.lineWidth=2; c.strokeStyle="#627589";
    c.stroke(new Path2D("M-148 -131Q-121 -64 -124 1L-136 58Q-165 143 -116 218"));
    [a,b].forEach((v,i)=>{
      const x=-161-i*5,y=-112+i*84;
      p.box(x,y,28,79,"#030912",10);
      p.box(x+2+v*5,y+4,21-v*4,70,v>.5?cyan:"#397e96",6);
    });
    c.transform(1,0,-.34,1,0,0);
    for(let i=0;i<3;i++) p.box(27+i*17,128,8,38,"#687d94");
  }, ["/work/sidestep/setup.webp"]);
}
