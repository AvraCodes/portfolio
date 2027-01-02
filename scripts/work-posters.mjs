// Redraws the still picture of every project from its scene. After changing a scene, start the site and run:
// node scripts/work-posters.mjs http://localhost:3000
// The scene modules are served to the page under /__poster, so the site's own fonts apply and no debug route is needed.
import { chromium } from "@playwright/test";
import ts from "typescript";
import { mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";

const base = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch({channel:"chrome"});
try {
  const page = await browser.newPage({reducedMotion:"reduce",viewport:{width:1440,height:900},deviceScaleFactor:2});
  await page.route("**/__poster/**",async route=>{
    const key = new URL(route.request().url()).pathname.split("/__poster/")[1];
    if(!/^(?:content\/(?:projects|risks)|scenes\/(?:player|studies))$/.test(key)) return route.abort();
    const path = key.startsWith("content") ? key : "components/work/"+key;
    const source = (await readFile("src/"+path+".ts","utf8")).replaceAll("@/content/","/__poster/content/");
    const body = ts.transpile(source,{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext});
    await route.fulfill({contentType:"text/javascript",body});
  });
  await page.goto(base+"/#work",{timeout:90000});
  await page.waitForSelector(".work-card");
  await page.evaluate(async()=>{
    await document.fonts.ready;
    const css=getComputedStyle(document.body);
    await Promise.all(["500","700","900"].map(weight=>document.fonts.load(weight+" 42px "+css.getPropertyValue("--font-satoshi"))));
    await document.fonts.load("500 42px "+css.getPropertyValue("--font-mono"));
  });
  for (const slug of await page.locator(".work-card").evaluateAll(cards=>cards.map(c=>c.dataset.project))){
    const dir = "public/work/"+slug+"/";
    await mkdir(dir,{recursive:true});
    for(const mobile of [false,true]){
      const size=mobile?"mobile":"desktop";
      // Wider than any frame: the page crops the empty backdrop at the sides, never the artwork.
      const [width,height]=mobile?[640,320]:[750,315];
      const quality=.8;
      const data=await page.evaluate(async({slug,width,height,quality})=>{
        const {mount}=await import("/__poster/scenes/studies");
        const el=document.createElement("div");
        el.style.cssText="position:fixed;top:0;left:0;width:"+width+"px;height:"+height+"px";
        document.body.append(el);
        const scene=mount(el,slug);
        for(let n=0;!el.firstChild && n<150;n++)await new Promise(resolve=>setTimeout(resolve,20));
        if(!el.firstChild)throw new Error(slug+" failed to paint");
        const capture=t=>{scene.seek(t);return el.firstChild.toDataURL()};
        const poster=capture(0);
        if(poster!==capture(scene.duration)||capture(1.34)!==capture(1.34+scene.duration)) throw new Error("Loop mismatch "+slug);
        if(poster===capture(2.7)) throw new Error("Static scene "+slug);
        scene.seek(0);
        const webp=el.firstChild.toDataURL("image/webp",quality);
        scene.destroy();el.remove();
        return webp.split(",")[1];
      },{slug,width,height,quality});
      await writeFile(dir+size+".webp",Buffer.from(data,"base64"));
    }
    let bytes=0;
    for (const name of await readdir(dir)) bytes+=(await stat(dir+name)).size;
    console.log(slug,bytes,"bytes");
    assert(bytes<=300000);
  }
} finally {await browser.close()}
