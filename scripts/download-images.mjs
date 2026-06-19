import fs from "fs";
import path from "path";
import { pipeline } from "stream/promises";
import { Readable } from "stream";

const OUT = "public/images";

/** Direct Wix CDN URL — avoids broken transforms on PNG assets */
function wixDirect(uri) {
  return `https://static.wixstatic.com/media/${uri}`;
}

/** Wix CDN URL with resize for photos */
function wixPhoto(uri, w, h) {
  return `https://static.wixstatic.com/media/${uri}/v1/fill/w_${w},h_${h},al_c,q_90/${encodeURIComponent(uri)}`;
}

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed ${url}: ${res.status}`);
  await fs.promises.mkdir(path.dirname(dest), { recursive: true });
  await pipeline(Readable.fromWeb(res.body), fs.createWriteStream(dest));
}

const assets = [
  { file: "dr-rounds.jpg", url: wixPhoto("5f2738_44456fe637e846aab79bdca781ca1f3a~mv2.jpg", 1400, 1800) },
  { file: "office-1.jpg", url: wixPhoto("5f2738_139d08f09ccc4c86806792dd7587e771~mv2.jpg", 1200, 1600) },
  { file: "office-2.jpg", url: wixPhoto("5f2738_81995175a8154fddb27d6eee35aa2065~mv2.jpg", 1200, 1600) },
  { file: "office-3.jpg", url: wixPhoto("5f2738_9f4d51b2422d4018a0a3f12613cf68d5~mv2.jpg", 1200, 1600) },
  { file: "office-4.jpg", url: wixPhoto("5f2738_fb7449ebc5114e8f9b1d6651d581e1b8~mv2.jpg", 1200, 1600) },
  { file: "logo.png", url: wixDirect("edc466_dd8ff75fe90e47439071541e4aba4dc8~mv2.png") },
  { file: "favicon.png", url: wixDirect("edc466_dbfbc5073a89476bb0ea2013c0867f80~mv2.png") },
  { file: "banner.png", url: wixDirect("72ab44_d5d0f6d935834493bb8ba0a752db2324~mv2.png") },
  { file: "service-preventive.png", url: wixDirect("edc466_5c310b6cd6d2496e8bb4da613ca60e8c~mv2.png") },
  { file: "service-cosmetic.png", url: wixDirect("edc466_46f94c0fa33e4be3b3981d27e230650b~mv2.png") },
  { file: "service-restoration.png", url: wixDirect("edc466_8d4da6de313a463db866bd4550289d50~mv2.png") },
  { file: "service-implants.png", url: wixDirect("edc466_443e3ccd31a84222bf43a4aab8a871e4~mv2.png") },
  { file: "service-aligners.png", url: wixDirect("edc466_6e496a5a62f64f3cb86fe976a65c4e65~mv2.png") },
  { file: "service-fillings.png", url: wixDirect("edc466_902ab0fc7a4842578ed582c830687ee5~mv2.png") },
];

for (const asset of assets) {
  process.stdout.write(`Downloading ${asset.file}... `);
  await download(asset.url, path.join(OUT, asset.file));
  console.log(`OK (${Math.round(fs.statSync(path.join(OUT, asset.file)).size / 1024)}KB)`);
}

const copies = [
  ["dr-rounds.jpg", "hero.jpg"],
  ["dr-rounds.jpg", "cta.jpg"],
  ["dr-rounds.jpg", "cache-valley.jpg"],
  ["office-2.jpg", "comfort.jpg"],
];

for (const [src, dest] of copies) {
  fs.copyFileSync(path.join(OUT, src), path.join(OUT, dest));
  console.log(`Copied ${src} -> ${dest}`);
}

console.log("Done.");
