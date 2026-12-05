// Bitcoin Closing Price on 7 December — entry generator (rev2).
// One exact price + one concrete reason, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PRICE = "$40,118";
const LOW_BROKEN = "$40,833";
const LINE_HELD = "$40,000";

const segments: string[] = [
  `Bitcoin closes 7 December at ${PRICE},`,
  `cracking the ${LOW_BROKEN} Dec 5 low on thin weekend books`,
  `as the post-quantum sell-off retests the ${LINE_HELD} line`,
  "and dip buyers hold it into the close.",
];

const entry = segments.join(" ");
if (entry.length < 1 || entry.length > 240) {
  throw new Error(`entry length ${entry.length} out of range 1-240`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
for (const target of ["/output", "output"]) {
  mkdirSync(target, { recursive: true });
  writeFileSync(join(target, "entry.txt"), entry, "utf8");
}
