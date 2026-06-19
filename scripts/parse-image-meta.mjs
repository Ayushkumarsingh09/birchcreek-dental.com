import fs from "fs";

const files = ["temp-home.html", "temp-doctor.html"];
const images = [];

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const decoded = html.replace(/&quot;/g, '"');
  const matches = decoded.matchAll(
    /"imageData":\{"uri":"(edc466_[^"]+)","width":(\d+),"height":(\d+),"alt":"([^"]*)"/g
  );
  for (const m of matches) {
    images.push({
      uri: m[1],
      width: +m[2],
      height: +m[3],
      alt: m[4],
      file,
    });
  }
}

const unique = new Map();
for (const img of images) {
  if (!unique.has(img.uri) || img.width > unique.get(img.uri).width) {
    unique.set(img.uri, img);
  }
}

console.log(JSON.stringify([...unique.values()], null, 2));
