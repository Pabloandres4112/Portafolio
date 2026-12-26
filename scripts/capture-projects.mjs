import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const outDir = path.resolve('public/projects');
await fs.mkdir(outDir, { recursive: true });

const run = async () => {
  const browser = await chromium.launch();

  // 1. Vitrina Digital homepage (used in the Hero)
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('https://vitrina-digital-prod.vercel.app/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const vitrinaPng = await page.screenshot({ type: 'png' });
  await sharp(vitrinaPng).webp({ quality: 82 }).toFile(path.join(outDir, 'vitrina-digital.webp'));
  console.log('Saved vitrina-digital.webp');
  await page.close();

  // 1b. Close-up of the example catalog ("Donde Marleny") + WhatsApp order preview
  // (used in the Projects row, distinct from the Hero screenshot)
  const closeupPage = await browser.newPage({
    viewport: { width: 1440, height: 1200 },
    deviceScaleFactor: 2,
  });
  await closeupPage.goto('https://vitrina-digital-prod.vercel.app/', { waitUntil: 'networkidle' });
  await closeupPage.waitForTimeout(500);
  const closeupPng = await closeupPage.screenshot({
    type: 'png',
    clip: { x: 760, y: 140, width: 500, height: 650 },
  });
  await sharp(closeupPng).webp({ quality: 88 }).toFile(path.join(outDir, 'vitrina-digital-closeup.webp'));
  console.log('Saved vitrina-digital-closeup.webp');
  await closeupPage.close();

  await browser.close();

  // 2. CajaSimple "El producto en acción" image — fetch the original asset directly
  const res = await fetch('https://vitrina-digital-prod.vercel.app/cajasimple/app-vender.webp');
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(path.join(outDir, 'cajasimple.webp'), buf);
  console.log('Saved cajasimple.webp');
};

run();
