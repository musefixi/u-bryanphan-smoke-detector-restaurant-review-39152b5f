import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The only critic in the kitchen with a built-in alarm bell.
const line = "1 star: he called it 'seared salmon,' I called it arson with garnish — ten minutes of stove smoke, zero windows opened, and somehow I'm the dramatic one for screaming.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n");
}
console.log(line);
