import fs from "fs";
import path from "path";

const dir = "public/images";
const images = [
  ["hero.svg", "Hero — Office or Family Photography"],
  ["dr-rounds.svg", "Dr. Jacob Rounds Portrait"],
  ["comfort.svg", "Comfortable Patient Experience"],
  ["cache-valley.svg", "Cache Valley Landscape"],
  ["cta.svg", "Join The Birch Creek Family"],
  ["life-children.svg", "Children Dentistry"],
  ["life-teens.svg", "Teen Dentistry"],
  ["life-adults.svg", "Adult Dentistry"],
  ["life-seniors.svg", "Senior Dentistry"],
  ["office-1.svg", "Reception Area"],
  ["office-2.svg", "Treatment Room"],
  ["office-3.svg", "Patient Care Environment"],
  ["office-4.svg", "Office Exterior"],
];

for (const [file, label] of images) {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="800" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1200" y2="800" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#f3efe8"/>
      <stop offset="40%" stop-color="#e8e4dc"/>
      <stop offset="100%" stop-color="#2b5f8a"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#g)"/>
  <text x="600" y="390" text-anchor="middle" fill="#6b6560" font-family="Georgia, serif" font-size="24">${label}</text>
  <text x="600" y="430" text-anchor="middle" fill="#9a948d" font-family="sans-serif" font-size="14">Replace with real photography</text>
</svg>`;
  fs.writeFileSync(path.join(dir, file), svg);
}

console.log(`Created ${images.length} placeholder SVGs`);
