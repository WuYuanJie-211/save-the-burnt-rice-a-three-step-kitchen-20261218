import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "1. Set pot base in 2cm cold water for 2 minutes to stop further scorching. 2. Lift only the clean top layer into a fresh bowl; never scrape the dark bottom. 3. Lay half a raw onion on top, cover 10 minutes to draw out burnt odor, then remove it.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} outside 1..280`);
}

const steps = entry.match(/(?:^|\s)([123])\.\s/g) ?? [];
if (steps.length !== 3 || !entry.startsWith("1.") || !entry.includes(" 2. ") || !entry.includes(" 3. ")) {
  throw new Error(`expected exactly three numbered steps, found ${steps.length}`);
}
if (/(?:^|\s)4\.\s/.test(entry)) {
  throw new Error("entry must not contain a fourth step");
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
chmodSync(out, 0o644);
console.log(entry);
