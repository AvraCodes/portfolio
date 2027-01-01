import { test, expect } from "@playwright/test";
import { tools } from "../src/content/tools";

test("service links work by keyboard, with a mouse-only trail",async ({page,hasTouch})=>{
  const problems:string[]=[];
  page.on("pageerror",e=>problems.push(e.message));
  page.on("console",m=>{ if(m.type()==="error") problems.push(m.text()); });
  await page.goto("/#services",{waitUntil:"networkidle"});
  const list=page.locator(".services-list");
  await list.evaluate(el=>el.scrollIntoView());
  await expect(page.locator(".services-tool")).toHaveCount(tools.length * 2);
  const rows=list.getByRole("link");
  const slugs=["coco","skynet","alvyn","adrian","sidestep"];
  await rows.first().focus();
  for (const [i,slug] of slugs.entries()){
    if(i) await page.keyboard.press("Tab");
    await expect(rows.nth(i)).toBeFocused();
    await expect(rows.nth(i)).toHaveAttribute("href","/work/"+slug);
  }
  await list.evaluate(el=>el.scrollIntoView());
  if(!hasTouch){
    await page.mouse.move(50,12);
    await expect(rows.first()).toHaveAttribute("data-edge","top");
    await page.mouse.move(990,40,{steps:12});
    await expect(page.locator(".services-trail img").first()).toBeAttached();
    expect(await page.locator(".services-trail img").count()).toBeLessThanOrEqual(4);
    await page.mouse.move(40,240);
    await expect(page.locator(".services-trail img")).toHaveCount(0);
  } else {
    await rows.first().dispatchEvent("pointerenter",{pointerType:"touch"});
    await rows.first().dispatchEvent("pointermove",{pointerType:"touch",clientX:260});
    await expect(page.locator(".services-trail img,[data-active].services-row")).toHaveCount(0);
  }
  expect(problems).toEqual([]);
  await rows.last().focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/work\/sidestep$/);
});

test("section widths including landscape phone", async ({page},info)=>{
  test.skip(info.project.name!=="desktop");
  await page.goto("/#services",{waitUntil:"networkidle"});
  for(const [width,height] of [[360,780],[768,1024],[1024,768],[1366,768],[1920,1080],[844,390]]){
    await page.setViewportSize({width,height});
    await page.locator("#services").evaluate(el=>el.scrollIntoView());
    await expect(page.locator(".services-tool")).toHaveCount(tools.length * 2);
    const result=await page.evaluate(()=>({
      overflow:document.documentElement.scrollWidth>innerWidth,
      clipped:Array.from(document.querySelectorAll(".services-line")).filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.textContent)
    }));
    expect.soft(result,String(width)).toEqual({overflow:false,clipped:[]});
  }
});
