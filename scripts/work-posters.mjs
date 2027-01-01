// Redraws the still picture of every project from its scene. Run it with the dev server on port 3000 after changing a scene.
// The scene modules are served to the page under /__poster, so the site's own fonts apply and no debug route is needed.
import { chromium } from "playwright";
import ts from "typescript";
import sharp from "sharp";
import { readFile, readdir, stat } from "node:fs/promises";
import assert from "node:assert/strict";

const browser = await chromium.launch({channel:"chrome"});
try {
  const page = await browser.newPage({reducedMotion:"reduce",viewport:{width:1440,height:900}});
  await page.route("**/__poster/**",async route=>{
    const key = new URL(route.request().url()).pathname.split("/__poster/")[1];
    if(!/^(?:content\/projects|scenes\/(?:player|[a-z]+))$/.test(key)) return route.abort();
    const path = key.startsWith("content") ? key : "components/work/"+key;
    const source = (await readFile("src/"+path+".ts","utf8")).replace("@/content/","/__poster/content/");
    const body = ts.transpile(source,{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext});
    await route.fulfill({contentType:"text/javascript",body});
  });
  await page.goto("http://localhost:3000/#work",{timeout:90000});
  await page.waitForSelector(".work-card");
  await page.evaluate(async()=>{
    await document.fonts.ready;
    const css=getComputedStyle(document.body);
    await Promise.all(["500","700","900"].map(weight=>document.fonts.load(weight+" 42px "+css.getPropertyValue("--font-satoshi"))));
    await document.fonts.load("500 42px "+css.getPropertyValue("--font-mono"));
  });
  for (const slug of await page.locator(".work-card").evaluateAll(cards=>cards.map(c=>c.dataset.project))){
    const dir = "public/work/"+slug+"/";
    for(const mobile of [false,true]){
      const size=mobile?"mobile":"desktop";
      const [width,height]=mobile?[358,304]:[858,630];
      const data=await page.evaluate(async({slug,width,height})=>{
        const {mount}=await import("/__poster/scenes/"+slug);
        const el=document.createElement("div");
        el.style.cssText="position:fixed;top:0;left:0;width:"+width+"px;height:"+height+"px";
        document.body.append(el);
        const scene=mount(el);
        for(let n=0;!el.firstChild && n<150;n++)await new Promise(resolve=>setTimeout(resolve,20));
        if(!el.firstChild)throw new Error(slug+" failed to paint");
        const capture=t=>{scene.seek(t);return el.firstChild.toDataURL()};
        const poster=capture(0);
        if(poster!==capture(scene.duration)||capture(1.34)!==capture(1.34+scene.duration)) throw new Error("Loop mismatch "+slug);
        if(poster===capture(2.7)) throw new Error("Static scene "+slug);
        scene.destroy();el.remove();
        return poster.split(",")[1];
      },{slug,width,height});
      const raw=Buffer.from(data,"base64");
      await sharp(raw).webp({quality:["brewweb","adrian","sidestep"].includes(slug)?88:96}).toFile(dir+size+".webp");
    }
    let bytes=0;
    for (const name of await readdir(dir)) bytes+=(await stat(dir+name)).size;
    console.log(slug,bytes,"bytes");
    assert(bytes<=300000);
  }
} finally {await browser.close()}
