import fs from "fs";

const html = ["temp-home.html", "temp-doctor.html"]
  .map((f) => fs.readFileSync(f, "utf8").replace(/&quot;/g, '"'))
  .join("\n");

for (const m of html.matchAll(
  /"imageData":\{"uri":"(5f2738_[^"]+\.jpg)","width":(\d+),"height":(\d+),"alt":"([^"]*)"/g
)) {
  console.log(`${m[1]} | ${m[2]}x${m[3]} | ${m[4]}`);
}
