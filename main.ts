// Sell Ice to a Penguin in One Line — entry program.
//
// Writes one original pitch line to /output/entry.txt, then validates the
// gate (1-199 characters, UTF-8, not only whitespace) and verifies the
// written file by reading it back.
//
// The pitch: a penguin already owns all the ice in the world, so the sale
// is not about ice in general — it is about the one piece of it that fits
// in a drink, dressed up with a cube, a glass and a tiny umbrella. No snow
// joke, no cold joke, no fish joke, no tired pun.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "You already own the whole frozen continent. I\u2019m just here to sell you the one piece of it that fits in your drink \u2014 cube, glass, tiny umbrella.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 199;

function main(): void {
  const chars = [...LINE].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`line is ${chars} characters, outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line is only whitespace");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");

  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== LINE) {
    throw new Error("verification failed: file contents differ from the line");
  }
  if ([...written].length !== chars) {
    throw new Error("verification failed: character count changed on disk");
  }

  console.log(`wrote ${chars} characters to ${OUTPUT_PATH}`);
}

main();
