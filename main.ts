import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Five snoozes. You set me for 6, laid out gym clothes like a liar, and your 9am meeting is already watching this sequel. Get up.";
const maxChars = 139;

if (line.length < 1 || line.length > maxChars) {
  throw new Error(`entry must be 1-${maxChars} characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
