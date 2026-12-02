// Last Words at One Percent — entry program.
//
// Writes the one line a phone battery says at 1% before the screen
// goes black, to /output/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space. The program validates the
// line against that gate before writing, so an invalid line can never
// reach the judge. The output is a fixed string, so repeated runs write
// byte-identical files.
//
// Run: node main.ts  (the grader runs Node 22.23.4; main.ts runs as-is)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: 53 characters, one line, two short sentences — a countdown
// of ignored warnings, then the verdict.
// The battery kept a countdown of every warning its owner shrugged
// off — 20%, 10%, 5% — and spends its last breath on the verdict:
// enjoy the dark. It is not a goodbye to the world; it is a scolding
// from a device that warned you three times and was ignored three
// times. "Enjoy the dark" is the punch: the screen going black is
// both the battery's death and the owner's punishment.
const LINE =
  "You ignored me at 20%, at 10%, at 5%. Enjoy the dark.";

const MAX_CHARS = 200;

function main(): void {
  const text = LINE.trim();

  // One line only: no line breaks, no narration, just the last words.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Gate: 1 to 200 characters of UTF-8 text, not only white space.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`${text.length} chars: ${text}`);
}

main();
