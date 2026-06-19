import fs from "fs";

for (const file of ["temp-home.html", "temp-doctor.html"]) {
  const html = fs.readFileSync(file, "utf8").replace(/&quot;/g, '"');
  const comps = ["comp-lhslwsv1", "comp-m9ha07e1", "comp-m9hb429q"];
  for (const comp of comps) {
    const idx = html.indexOf(`id="img-${comp}"`);
    if (idx === -1) continue;
    const chunk = html.slice(idx, idx + 2000);
    const match = chunk.match(/"imageData":(\{[^}]+\})/);
    console.log(file, comp, match?.[1]);
  }
}
