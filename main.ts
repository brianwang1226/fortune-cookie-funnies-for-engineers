import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A fortune cookie for a software engineer, written as one line:
// your lucky numbers are last night's deploy error codes —
// the joke turns on the third beat: the numbers already won,
// because the deploy already failed.
const line =
  "Your lucky numbers are the error codes from last night's deploy. Play them. They already won.";

// The gate only accepts one line of 1-120 characters; fail loudly
// instead of submitting a line the judge will never read.
if (line.length < 1 || line.length > 120) {
  throw new Error(`entry line is ${line.length} characters, must be 1-120`);
}
if (line.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
