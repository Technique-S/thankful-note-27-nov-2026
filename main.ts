import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { ENTRY_TEXT, codePoints } from "./word.ts";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT = join(OUTPUT_DIR, "entry.txt");

// The gate wants 1..1000 Unicode code points and not only whitespace.
function validate(text: string): string {
  if (typeof text !== "string") throw new Error("entry is not text");
  const n = codePoints(text);
  if (n < 1 || n > 1000) throw new Error("entry is outside 1..1000 code points: " + n);
  if (!/\S/.test(text)) throw new Error("entry is only whitespace");
  return text;
}

function main(): void {
  const text = validate(ENTRY_TEXT);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT, text, "utf8");
  // Read it back so a silent write failure cannot pass as a valid entry.
  const back = readFileSync(OUTPUT, "utf8");
  if (back !== text) throw new Error("entry.txt read-back did not match what was written");
  console.log("wrote entry.txt (" + codePoints(back) + " code points)");
}

main();
