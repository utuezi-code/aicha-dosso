/**
 * Génère les icônes PNG de l'application à partir de public/photo.jpg.
 * Usage : npm run icons   (nécessite Playwright + Chromium)
 */
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const pub = fileURLToPath(new URL("../public/", import.meta.url));
const photo = "data:image/jpeg;base64," + (await readFile(pub + "photo.jpg")).toString("base64");

/** Fond bleu marine, arc orange, photo ronde cerclée d'orange. `zone` = part occupée par la photo */
const icone = (radius, zone) => `
<div style="width:512px;height:512px;position:relative;overflow:hidden;border-radius:${radius}px;
  background:radial-gradient(120% 90% at 85% 0%,#16305F 0%,#0B1F45 60%)">
  <div style="position:absolute;width:520px;height:520px;right:-330px;top:-300px;border-radius:50%;border:46px solid #E8502A"></div>
  <img src="${photo}" style="position:absolute;left:50%;top:50%;width:${512 * zone}px;height:${512 * zone}px;
    transform:translate(-50%,-50%);border-radius:50%;object-fit:cover;border:${Math.round(18 * zone)}px solid #E8502A;box-sizing:border-box">
</div>`;

const cibles = [
  ["icon-192.png", icone(112, 0.72), 192],
  ["icon-512.png", icone(112, 0.72), 512],
  ["maskable-512.png", icone(0, 0.6), 512], // zone sûre Android : le centre à 80 %
  ["apple-touch-icon.png", icone(0, 0.72), 180], // iOS arrondit lui-même les coins
];

const browser = await chromium.launch();
const page = await browser.newPage();
for (const [fichier, html, taille] of cibles) {
  await page.setViewportSize({ width: 512, height: 512 });
  await page.setContent(`<html><body style="margin:0;background:transparent">${html}</body></html>`);
  const png = await page.locator("body > div").screenshot({ omitBackground: true });
  // Redimensionnement à la taille voulue via un canvas
  const out = await page.evaluate(async ({ b64, taille }) => {
    const img = new Image();
    img.src = "data:image/png;base64," + b64;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = c.height = taille;
    const ctx = c.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, taille, taille);
    return c.toDataURL("image/png").split(",")[1];
  }, { b64: png.toString("base64"), taille });
  const { writeFile } = await import("node:fs/promises");
  await writeFile(pub + "icons/" + fichier, Buffer.from(out, "base64"));
  console.log("✓", fichier);
}
await browser.close();
