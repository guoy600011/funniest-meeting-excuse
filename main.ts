// The Funniest Excuse for Skipping a Meeting — entry program.
//
// Writes the excuse, one line, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 140 characters, not only whitespace,
// so the file holds exactly the line and nothing else: no trailing
// newline, no decoration.
//
// The excuse, for skipping a meeting: I was in the meeting, my camera
// was just practicing social distancing. It is an excuse a person would
// actually give in 2026, and the joke is in how politely it blames the
// camera.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I was in the meeting; my camera was just practicing social distancing.";

// Count what the scorer counts: code points, so a star or an em dash
// never makes the count disagree by one at the boundary.
const n = Array.from(LINE).length;
if (n < 1 || n > 140) {
  throw new Error(`excuse runs ${n} characters; the gate allows 1-140`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
