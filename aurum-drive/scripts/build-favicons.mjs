import sharp from 'sharp';
import fs from 'fs';

const SOURCE_LOGO =
  process.env.RDL_SOURCE_LOGO || 'public/images/rdl-logo.png';

function createIco(images) {
  const count = images.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  let offset = 6 + count * 16;
  const entries = [];
  for (const img of images) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(img.width >= 256 ? 0 : img.width, 0);
    entry.writeUInt8(img.height >= 256 ? 0 : img.height, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(img.buffer.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += img.buffer.length;
  }

  return Buffer.concat([header, ...entries, ...images.map((img) => img.buffer)]);
}

async function buildAllFavicons() {
  // 1. Trim transparent padding cleanly -> save public/images/rdl-logo.png
  const trimmedBuffer = await sharp(SOURCE_LOGO).trim().png().toBuffer();
  fs.writeFileSync('public/images/rdl-logo.png', trimmedBuffer);

  const meta = await sharp(trimmedBuffer).metadata();
  console.log('Saved rdl-logo.png:', meta.width, 'x', meta.height);

  // 2. Create dark-background variant: neutral black/dark pixels -> white, red stays red
  const { data, info } = await sharp(trimmedBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const darkData = Buffer.from(data);
  for (let i = 0; i < darkData.length; i += 4) {
    const r = darkData[i];
    const g = darkData[i + 1];
    const b = darkData[i + 2];
    const a = darkData[i + 3];
    if (a === 0) continue;

    const redDominance = r - Math.max(g, b);
    if (redDominance > 30) {
      darkData[i] = Math.min(255, Math.round(r * 1.05));
    } else {
      const lum = (r + g + b) / 3;
      const inverted = Math.min(255, Math.max(210, 255 - Math.round(lum * 0.25)));
      darkData[i] = inverted;
      darkData[i + 1] = inverted;
      darkData[i + 2] = inverted;
    }
  }

  await sharp(darkData, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .png()
    .toFile('public/images/rdl-logo-dark.png');
  console.log('Saved rdl-logo-dark.png');

  // 3. Build 512x512 Apple squircle icon & favicons using rdl-logo.png
  const size = 512;
  const padding = 16;
  const cardSize = size - padding * 2;
  const radius = Math.round(cardSize * 0.23);

  const svgCard = `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="shadow" x="-5%" y="-5%" width="110%" height="115%" filterUnits="userSpaceOnUse">
          <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="rgba(15,23,42,0.12)" />
          <feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="rgba(15,23,42,0.08)" />
        </filter>
      </defs>
      <rect x="${padding}" y="${padding}" width="${cardSize}" height="${cardSize}" rx="${radius}" ry="${radius}" fill="#FFFFFF" filter="url(#shadow)" />
      <rect x="${padding}" y="${padding}" width="${cardSize}" height="${cardSize}" rx="${radius}" ry="${radius}" fill="#FFFFFF" stroke="rgba(0,0,0,0.08)" stroke-width="6" />
    </svg>
  `;

  const aspect = info.width / info.height;
  const targetLogoWidth = Math.round(cardSize * 0.86);
  const targetLogoHeight = Math.round(targetLogoWidth / aspect);

  const resizedLogo = await sharp(trimmedBuffer)
    .resize(targetLogoWidth, targetLogoHeight, {
      fit: 'contain',
      kernel: 'lanczos3',
    })
    .png()
    .toBuffer();

  const logoLeft = Math.round((size - targetLogoWidth) / 2);
  const logoTop = Math.round((size - targetLogoHeight) / 2);

  const master512Buffer = await sharp(Buffer.from(svgCard))
    .composite([{ input: resizedLogo, top: logoTop, left: logoLeft }])
    .png()
    .toBuffer();

  const png16 = await sharp(master512Buffer).resize(16, 16, { kernel: 'lanczos3' }).png().toBuffer();
  const png32 = await sharp(master512Buffer).resize(32, 32, { kernel: 'lanczos3' }).png().toBuffer();
  const png48 = await sharp(master512Buffer).resize(48, 48, { kernel: 'lanczos3' }).png().toBuffer();
  const png180 = await sharp(master512Buffer).resize(180, 180, { kernel: 'lanczos3' }).png().toBuffer();
  const png192 = await sharp(master512Buffer).resize(192, 192, { kernel: 'lanczos3' }).png().toBuffer();

  const icoBuffer = createIco([
    { width: 16, height: 16, buffer: png16 },
    { width: 32, height: 32, buffer: png32 },
    { width: 48, height: 48, buffer: png48 },
  ]);

  fs.writeFileSync('public/favicon.ico', icoBuffer);
  fs.writeFileSync('public/favicon-16x16.png', png16);
  fs.writeFileSync('public/favicon-32x32.png', png32);
  fs.writeFileSync('public/favicon-48x48.png', png48);
  fs.writeFileSync('public/apple-touch-icon.png', png180);
  fs.writeFileSync('public/android-chrome-192x192.png', png192);
  fs.writeFileSync('public/android-chrome-512x512.png', master512Buffer);
  fs.writeFileSync('public/icon.png', master512Buffer);

  fs.writeFileSync('src/app/favicon.ico', icoBuffer);
  fs.writeFileSync('src/app/apple-icon.png', png180);
  fs.writeFileSync('src/app/icon.png', master512Buffer);

  console.log('Generated all favicons and app icons for RDL!');
}

buildAllFavicons().catch((err) => {
  console.error(err);
  process.exit(1);
});
