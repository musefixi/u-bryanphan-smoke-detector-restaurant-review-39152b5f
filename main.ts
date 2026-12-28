import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A five-alarm critic stuck above a one-star kitchen.
const line = "1 star: he called it 'seared salmon,' I called it arson with garnish — ten minutes of smoke, zero windows opened, and I'm the dramatic one for screaming.";

// Entry goes to the output directory when provided, and always to stdout.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n");
}
console.log(line);
