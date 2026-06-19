import fs from "fs";

const files = ["temp-home.html", "temp-doctor.html"];
const uris = new Set();
const altMap = new Map();

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const uriMatches = html.matchAll(/edc466_[a-f0-9]+~mv2\.(png|jpg|jpeg|webp)/gi);
  for (const m of uriMatches) uris.add(m[0]);

  const imageInfoMatches = html.matchAll(/"uri":"(edc466_[^"]+)"[^}]*"alt":"([^"]*)"/g);
  for (const m of imageInfoMatches) {
    altMap.set(m[1], m[2]);
  }
}

console.log("Unique URIs:", uris.size);
for (const uri of [...uris].sort()) {
  console.log(uri, "->", altMap.get(uri) || "");
}
