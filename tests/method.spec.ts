import { test, expect } from "@playwright/test";
import { tools } from "../src/content/tools";

test("the five edits scrub in both directions and release on motion off", async ({page}) => {
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", msg => { if (msg.type()==="error") errors.push(msg.text()); });
  await page.goto("/#method");
  const method = page.locator("#method");
  await method.evaluate(el => el.scrollIntoView());
  await expect(method).toHaveAttribute("data-ready","");
  const seek = async (fraction:number) => {
    await method.evaluate((el,f) => {
      const pin = el.firstElementChild!;
      scrollTo({top:el.getBoundingClientRect().top+scrollY+(el.clientHeight-pin.clientHeight)*f,behavior:"instant"});
    },fraction);
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  };
  const state = () => method.evaluate(el => Array.from(el.querySelectorAll(
    ".method-beat,.method-char,.method-lock,.method-data,.method-cursor,.method-paper,.method-frame,.method-week,.method-right path"
  ), node => {
    const s = getComputedStyle(node);
    // Chrome can serialize a full circle a thousandth of a pixel differently on reverse.
    const clip = s.clipPath.replace(/[0-9.]+px/g, px => parseFloat(px).toFixed(2)+"px");
    const transform = s.transform==="none" ? new DOMMatrix().toString() : s.transform;
    return [s.opacity,s.visibility,transform,clip,s.strokeDashoffset,node.textContent];
  }));
  const frames = new Map<number,Awaited<ReturnType<typeof state>>>();
  for (const f of [0,.13,.2,.27,.41,.62,.76,.94]) {
    await seek(f);
    frames.set(f,await state());
  }
  await expect(page.locator(".method-right path")).toHaveCSS("stroke-dashoffset","0px");
  await seek(1);
  for (const [f,expected] of [...frames].reverse()) {
    await seek(f);
    expect(await state(),String(f)).toEqual(expected);
  }
  await page.getByRole("button",{name:/motion/i}).evaluate(el=>(el as HTMLElement).click());
  await expect(method).not.toHaveClass(/method-live/);
  await expect(page.locator(".method-cursor")).toBeHidden();
  expect(errors).toEqual([]);
});

for (const mode of ["no script","reduced"] as const) {
  test.describe(mode,()=>{
    test.use(mode==="no script"?{javaScriptEnabled:false}:{reducedMotion:"reduce"});
    test("five stacked headings and five working service links",async ({page})=>{
      await page.goto("/#method");
      const headings=page.locator("#method h2");
      await expect(headings).toHaveCount(5);
      const bounds=await headings.evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect()));
      for(let i=1;i<5;i++) expect(bounds[i].top).toBeGreaterThan(bounds[i-1].bottom);
      await expect(page.locator("#services a")).toHaveCount(5);
      await expect(page.locator(".services-tool")).toHaveCount(tools.length);
      await expect(page.locator(".method-cursor")).toBeHidden();
    });
  });
}

test("links to later sections land on them, and switching motion keeps the place", async ({ page }) => {
  const top = (id: string) => page.locator("#" + id).evaluate((el) => Math.round(el.getBoundingClientRect().top));
  for (const id of ["services", "about", "contact"]) {
    await page.goto("/404-first");
    await page.goto("/#" + id);
    await page.waitForSelector(".method-live");
    await expect.poll(async () => Math.abs(await top(id)), { message: id }).toBeLessThan(20); // Services and About grow a few pixels when their motion starts
  }
  const motion = page.getByRole("button", { name: /motion/i });
  for (const section of [".method-section", "#services", "#about", "#contact"]) {
    const part = () => page.locator(section).evaluate((el) => { const box = el.getBoundingClientRect(); return -box.top / box.height; });
    await page.locator(section).evaluate((el) => {
      const box = el.getBoundingClientRect();
      scrollTo({ top: scrollY + box.top + box.height * 0.4, behavior: "instant" });
    });
    await page.waitForTimeout(200);
    const start = await part();
    for (const mode of ["off", "on"]) {
      await motion.evaluate((el: HTMLElement) => el.click());
      await expect(page.locator("html")).toHaveAttribute("data-motion", mode);
      await page.waitForTimeout(300);
      expect(Math.abs(await part() - start), `${section} ${mode}`).toBeLessThan(0.05);
    }
  }
});

test("the system's reduced-motion switch also keeps the place", async ({ page }) => {
  await page.goto("/#services");
  await page.waitForSelector(".method-live");
  const top = () => page.locator("#services").evaluate((el) => Math.abs(el.getBoundingClientRect().top));
  for (const reducedMotion of ["reduce", "no-preference"] as const) {
    await page.emulateMedia({ reducedMotion });
    await expect(page.locator("html")).toHaveAttribute("data-motion", reducedMotion === "reduce" ? "off" : "on");
    await page.waitForTimeout(300);
    expect(await top(), reducedMotion).toBeLessThan(20);
  }
});

test("a link past the film still lands if the film fails to load, and it can start later", async ({ page }) => {
  await page.route("**/*.js", async (route) => {
    const response = await route.fetch();
    if ((await response.text()).includes("method-count")) await route.abort(); // the film's own script
    else await route.fulfill({ response });
  });
  await page.goto("/404-first");
  await page.goto("/#services");
  await expect(page.locator(".method-section")).toHaveAttribute("data-still", "");
  expect(await page.locator("#services").evaluate((el) => Math.abs(el.getBoundingClientRect().top))).toBeLessThan(20);
  const motion = page.getByRole("button", { name: /motion/i });
  await motion.evaluate((el: HTMLElement) => el.click());
  await expect(page.locator(".method-section")).not.toHaveAttribute("data-still");
});
