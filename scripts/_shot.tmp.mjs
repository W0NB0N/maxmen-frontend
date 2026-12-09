import { chromium } from "playwright";
const [,, url = "http://localhost:3100/", out = "C:/Users/Lenovo/AppData/Local/Temp/claude/s/538263068925/scratchpad/shots", w = "1440", h = "900", sel = ""] = process.argv;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
await page.addInitScript(() => sessionStorage.setItem("mm-intro", "1"));
await page.goto(url, { waitUntil: "networkidle", timeout: 120000 });
await page.waitForTimeout(3500);
await page.screenshot({ path: `${out}/hero-${w}.png` });
const targets = (sel || "#statement,#faq,#experts,#pocket").split(",");
for (const s of targets) {
  const ok = await page.evaluate((s) => { const el = document.querySelector(s); if (!el) return false; el.scrollIntoView({ block: "center" }); return true; }, s);
  if (!ok) { console.log("missing", s); continue; }
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${out}/${s.replace(/[^a-z]/gi, "")}-${w}.png` });
}
await browser.close();
