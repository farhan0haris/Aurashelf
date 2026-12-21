const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:"no-preference",colorScheme:"light"});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  const base=process.env.BASE_URL||"http://127.0.0.1:3000";
  await page.goto(base);await page.locator(".meadow-fallback[data-frames]").waitFor();
  const canvas=page.locator(".meadow-fallback");
  const frame=()=>canvas.evaluate(c=>c.toDataURL());
  const first=await frame();await page.waitForTimeout(1200);assert.notEqual(await frame(),first,"animated pixels must change");
  console.log("Canvas measured FPS:",await canvas.getAttribute("data-fps"));
  await page.getByRole("button",{name:"Switch to dark mode"}).click();
  await page.waitForFunction(()=>document.documentElement.classList.contains("dark"));
  await page.reload();await page.getByRole("button",{name:"Switch to light mode"}).waitFor();
  await page.getByRole("button",{name:"Switch to light mode"}).click();
  await page.goto(base+"/shelf/new");await page.getByLabel("Title").fill("Smoke test story");await page.getByLabel("Notes").fill("Ocean memory");await page.getByRole("button",{name:"Add to shelf",exact:true}).click();
  await page.waitForURL(/\/shelf\/\d+$/);await page.getByRole("heading",{name:"Smoke test story"}).waitFor();
  await page.getByRole("button",{name:"♡ Favorite"}).click();await page.getByRole("button",{name:"♥ Favorited"}).waitFor();
  await page.getByRole("link",{name:"Edit",exact:true}).click();await page.getByLabel("Title").fill("Revised story");await page.getByRole("button",{name:"Save changes"}).click();await page.getByRole("heading",{name:"Revised story"}).waitFor();
  await page.reload();await page.getByRole("heading",{name:"Revised story"}).waitFor();
  await page.goto(base+"/shelf?q=Ocean");await page.getByRole("heading",{name:"Revised story"}).waitFor();
  await page.goto(base+"/discover");await page.getByRole("heading",{name:"Find your next feeling."}).waitFor();
  await page.goto(base+"/dashboard");await page.getByRole("heading",{name:"A life in stories."}).waitFor();
  const downloadPromise=page.waitForEvent("download");await page.getByRole("button",{name:"Export JSON"}).click();const download=await downloadPromise;
  const backup=await download.path();assert.ok(backup);
  await page.goto(base+"/shelf/1");page.once("dialog",d=>d.accept());await page.getByRole("button",{name:"Delete story"}).click();await page.waitForURL(/\/shelf$/);
  await page.goto(base+"/dashboard");page.once("dialog",d=>d.accept());await page.locator('input[type=file]').setInputFiles(backup);await page.getByText("Backup restored.").waitFor();
  await page.goto(base+"/shelf/1");await page.getByRole("heading",{name:"Revised story"}).waitFor();
  await page.emulateMedia({reducedMotion:"reduce"});await page.waitForTimeout(500);const still=await frame();await page.waitForTimeout(700);assert.equal(await frame(),still,"reduced motion should stop movement");
  await page.setViewportSize({width:390,height:844});await page.goto(base+"/shelf");await page.getByRole("heading",{name:"Stories on your shelf."}).waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),"mobile horizontal overflow");
  assert.deepEqual(errors,[]);
  console.log("Browser smoke checks passed.");
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
