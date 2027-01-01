import { parcel } from "@/content/projects";
import { ink, player, pulse, stage, reflection } from "./player";

export function mount(element: HTMLElement) {
  return player(element, 8, (p, time, m, [dog]) => {
    const w = m ? 742 : 858, c = p.ctx;
    const angle = time * Math.PI / 4;
    const focus = pulse((time + 3) % 8, 1.55, 6.9, .8);
    stage(p, w, "#30202a", "#0c0813");
    const drift = 210 * Math.sin(angle) ** 3;
    for (let i = -4; i <= 4; i++) {
      const x = i * 257 + drift;
      if (Math.abs(x)>p.view.w/2+135) continue;
      const panel = ((i+4)%3)-1;
      const position = Math.abs(x / 257);
      c.save();
      c.translate(w / 2 + x, 306);
      c.transform(.99, -.042 * x / 257, 0, 1 + position * .06, 0, 0);
      c.beginPath(); c.roundRect(-121,-204,242,408,13); c.clip();
      p.box(-121,-204,242,408,panel === -1 ? "#252327" : "#ca8450");
      if (panel === 0) {
        c.drawImage(dog,390,0,394,700,-134,-187,268,476);
        p.box(-121,-205,242,42,"#fff1de");
        p.text(0,-116,"coco",69,ink,900,"center",false,-.075);
      } else if (panel === -1) {
        p.text(0,-160,"Messages",19,"#f4f2ef",700,"center");
        const y = 5 + Math.sin(angle) * 47;
        const bubble = (top:number, label:string) => {
          p.box(-99,top,188,42,"#39373c",18);
          p.text(-86,top+27,label,17,"#e1dfe4");
        };
        bubble(y-121,parcel[0]);
        bubble(y+86,parcel[3]);
        p.box(-99,y-46,202,82,"#eee9df",17);
        p.text(-87,y-13,parcel[1],17,ink,700);
        p.text(-87,y+12,parcel[2],15,ink);
        c.globalAlpha = focus;
        c.strokeStyle="#ffaf62"; c.lineWidth=1.5;
        c.strokeRect(-105,y-52,214,94);
        for (const x of [-105,109]) for (const yy of [y-52,y+42]) p.box(x-3,yy-3,6,6,"#ffaf62");
      } else if (panel === 1) {
        p.box(-121,-204,242,408,"#d49960");
        p.text(-100,-157,"0 ≠ O",22,ink,500,"left",true);
        p.box(-100,-134,199,1,ink);
        c.translate(0,28*(1-focus));
        const domain = parcel[2].split(" ").at(-1)!;
        p.text(-102,6,domain.slice(0,4),72,ink,900);
        p.text(-102,70,domain.slice(4,8),72,ink,900);
        p.text(-100,124,domain.slice(8),36,ink,500,"left",true);
        c.globalAlpha=focus;
        p.box(-37,-54,91,68,ink);
        p.text(-34,3,"00",70,"#ffb568",500,"left",true);
      }
      c.globalAlpha=1;
      const shade = c.createLinearGradient(-120,0,120,0);
      shade.addColorStop(0,"rgba(0,0,0," + (x < 0 ? .29 : .08) + ")");
      shade.addColorStop(1,"rgba(0,0,0," + (x > 0 ? .29 : .08) + ")");
      c.fillStyle=shade; c.fillRect(-121,-204,242,408);
      c.restore();
    }
    reflection(p,540,"#0c0813");
  }, ["/work/coco/dog.webp"]);
}
