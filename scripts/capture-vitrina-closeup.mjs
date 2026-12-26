import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const outDir = path.resolve('public/projects');
await fs.mkdir(outDir, { recursive: true });

const run = async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1200 },
    deviceScaleFactor: 2,
  });
  await page.goto('https://vitrina-digital-prod.vercel.app/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  const catalogHeading = page.getByText('Donde Marleny').first();
  const catalogCard = catalogHeading.locator('xpath=ancestor::*[contains(@class,"rounded")][1]');
  const catalogBox = await catalogCard.boundingBox();

  const waHeading = page.getByText('ASÍ LLEGA A TU WHATSAPP', { exact: false }).first();
  const waCard = waHeading.locator('xpath=ancestor::*[contains(@class,"rounded")][1]');
  const waBox = await waCard.boundingBox();

  console.log('catalog card box', catalogBox);
  console.log('whatsapp card box', waBox);

  const pad = 10;
  const catalogClip = {
    x: catalogBox.x - pad,
    y: catalogBox.y - pad,
    width: catalogBox.width + pad * 2,
    height: catalogBox.height + pad * 2,
  };
  const waClip = {
    x: waBox.x - pad,
    y: waBox.y - pad,
    width: waBox.width + pad * 2,
    height: waBox.height + pad * 2,
  };

  const catalogPng = await page.screenshot({ type: 'png', clip: catalogClip });
  const waPng = await page.screenshot({ type: 'png', clip: waClip });

  // sample a background color from just outside the cards (same page bg), via actual pixels
  const bgSamplePng = await page.screenshot({
    type: 'png',
    clip: { x: catalogBox.x - 60, y: catalogBox.y + 50, width: 20, height: 20 },
  });

  await browser.close();

  const { data: bgPixels, info: bgInfo } = await sharp(bgSamplePng)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const bgChannels = bgInfo.channels;
  let rSum = 0, gSum = 0, bSum = 0;
  const pixelCount = bgPixels.length / bgChannels;
  for (let i = 0; i < bgPixels.length; i += bgChannels) {
    rSum += bgPixels[i];
    gSum += bgPixels[i + 1];
    bSum += bgPixels[i + 2];
  }
  const background = {
    r: Math.round(rSum / pixelCount),
    g: Math.round(gSum / pixelCount),
    b: Math.round(bSum / pixelCount),
  };
  console.log('sampled bg color', background);

  const catalogMeta = await sharp(catalogPng).metadata();
  const waMeta = await sharp(waPng).metadata();
  console.log('catalog image size', catalogMeta.width, catalogMeta.height);
  console.log('whatsapp image size', waMeta.width, waMeta.height);

  // Target canvas: 1600x1000 (16:10), same as cajasimple.webp
  const CANVAS_W = 1600;
  const CANVAS_H = 1000;
  const OUTER_MARGIN = 48;
  const GAP = 48;
  const colWidth = Math.round((CANVAS_W - OUTER_MARGIN * 2 - GAP) / 2);

  const catalogResized = await sharp(catalogPng)
    .resize({ width: colWidth })
    .toBuffer({ resolveWithObject: true });
  const waResized = await sharp(waPng)
    .resize({ width: colWidth })
    .toBuffer({ resolveWithObject: true });

  const catalogH = catalogResized.info.height;
  const waH = waResized.info.height;

  const catalogTop = Math.round((CANVAS_H - catalogH) / 2);
  const waTop = Math.round((CANVAS_H - waH) / 2);

  const leftX = OUTER_MARGIN;
  const rightX = OUTER_MARGIN + colWidth + GAP;

  await sharp({
    create: {
      width: CANVAS_W,
      height: CANVAS_H,
      channels: 3,
      background,
    },
  })
    .composite([
      { input: catalogResized.data, left: leftX, top: catalogTop },
      { input: waResized.data, left: rightX, top: waTop },
    ])
    .webp({ quality: 90 })
    .toFile(path.join(outDir, 'vitrina-digital-closeup.webp'));

  console.log('Saved vitrina-digital-closeup.webp (landscape composite)');
};

run();
