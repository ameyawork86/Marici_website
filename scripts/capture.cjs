const { chromium } = require("@playwright/test");
const fs = require("node:fs");
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const out = ".impeccable/review";
  fs.mkdirSync(out, { recursive: true });
  const page = await browser.newPage();
  for (const [name, path, width, height] of [
    ["desktop", "/", 1440, 1000],
    ["mobile", "/", 390, 844],
    ["remote-desktop", "/remote-development", 1440, 1000],
    ["stories-desktop", "/customer-stories", 1440, 1000],
    ["contact-mobile", "/connect-with-us", 390, 844],
    ["assessment-mobile", "/devops-assessment", 390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("http://localhost:3001" + path, {
      waitUntil: "networkidle",
    });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map(async (img) => {
          img.loading = "eager";
          await img.decode();
        }),
      );
    });
    await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
    console.log(name, "captured");
  }
  await browser.close();
})();
