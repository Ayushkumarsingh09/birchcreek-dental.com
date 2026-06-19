import fs from "fs";

const files = ["temp-home.html", "temp-doctor.html"];
const uris = new Set();

for (const file of files) {
  const html = fs.readFileSync(file, "utf8").replace(/&quot;/g, '"');
  for (const m of html.matchAll(/"uri":"([a-f0-9]+_[^"]+~mv2\.(png|jpg|jpeg))"/gi)) {
    uris.add(m[1]);
  }
}

console.log([...uris].sort().join("\n"));
