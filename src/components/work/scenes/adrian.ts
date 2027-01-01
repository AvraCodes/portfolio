import { shop } from "@/content/projects";
import { player, ink, pulse, stage } from "./player";

export function mount(element: HTMLElement) {
  return player(element, 8, (p,time,m,[home,report]) => {
    const c=p.ctx, w=m?742:858, t=(time+6.12)%8;
    const score=pulse(t,4.55,7.95,.82);
    const fan=.82+.18*pulse(t,.06,7.99,1.2);
    const red="#d73d20";
    stage(p,w,"#292828","#0f0e10");
    const scan=112+379*((t%1.45)/1.45);

    // Two captured mobile pages flank a reconstruction of the fixture sign-up form.
    for (const side of [-1,1,0]) {
      const i=side===-1 ? 0 : side===1 ? 1 : 2;
      const stamp=pulse(t,.95+1.45*i,7.92,.35);
      const scale=side ? .91 : 1;
      c.save();
      c.translate(w/2 + side*(m?181:201)*fan,303+Math.abs(side)*13+4*Math.sin(time*Math.PI/4+i));
      c.rotate(side*.13*fan-.035);
      c.scale(scale,scale);
      p.box(-118,-233,236,466,"#515051",32);
      p.box(-116,-231,232,462,"#0b0a0b",31);
      c.beginPath();c.roundRect(-110,-225,220,450,26);c.clip();
      p.box(-110,-225,220,450,"#faf9f6");
      if(side) {
        const y=side===1 ? -218-238*(1-score) : -219;
        c.drawImage(side===1?report:home,-110,y,220,751);
        p.box(-110,-225,220,450,"#15101732");
      } else {
        p.text(-88,-166,shop.name,18,ink,900);
        p.box(-110,-146,220,1,"#d2d1ce");
        p.text(-88,-92,shop.pages[2][0],38,ink,900);
        p.text(-88,-49,shop.pages[2][1],15,ink);
        c.strokeStyle="#bcbbb8";c.strokeRect(-88,-38,176,35);
        p.box(-88,20,13,13,red);
        c.strokeStyle="white"; c.lineWidth=1.5;
        c.stroke(new Path2D("M-86 26l4 4 5 -8"));
        p.text(-68,31,shop.consent,12,ink);
        p.box(-88,67,176,41,ink,4);
        p.text(0,93,shop.action,16,"white",700,"center");
        c.globalAlpha=score;
        p.box(-110,-225,220,450,"#faf9f6");
        p.text(-86,-163,"Adrian",20,ink,900);
        p.text(-86,-88,shop.name,25,ink,700);
        p.text(-91,20,String(shop.score),102,ink,900);
        p.text(33,17,"/100",27,ink,500);
        for(let k=0;k<50;k++) p.box(-86+k*3.5,49,2.9,16,k<shop.score/2?red:"#d9d6d2");
        p.text(-86,105,"Fix these first",19,ink,900);
        p.text(-86,138,shop.pages[2][2],14,red,500,"left",true);
      }
      c.globalAlpha=1;
      p.box(-33,-216,66,15,"#080809",10);
      p.box(-32,210,64,4,ink,3);
      c.restore();

      if (side || score<1) {
        c.save();
        c.globalAlpha=stamp*(side?1:1-score);
        const x=w/2+side*(m?228:250);
        c.translate(x,side===1?225:side===-1?397:340);
        c.scale(1.12-.12*stamp,1.12-.12*stamp);
        p.box(-92,-28,184,56,red,9);
        p.text(0,6,shop.pages[i][2],side?21:16,"white",500,"center",true);
        c.restore();
      }
    }
    c.globalAlpha=(1-score)*Math.sin(Math.PI*(t%1.45)/1.45);
    p.box(50,scan,w-100,2,red);
  }, ["/work/adrian/home.webp","/work/adrian/report.webp"]);
}
