import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Gallery wall card, year 3026: one sentence, no winking.
const PLACARD =
  "Television remote control, circa 2026: as its batteries faded, its buttons were pressed harder, as though force could replace charge, before the batteries were rolled between the palms, reinserted, and the device restored to the sofa cushions.";

function entryPath(): string {
  const dir = process.env.OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

async function main(): Promise<void> {
  const dir = process.env.OUTPUT_DIR ?? "/output";
  await mkdir(dir, { recursive: true });
  await writeFile(entryPath(), PLACARD, "utf8");
  console.log(`wall card filed for the gallery: ${[...PLACARD].length} characters`);
}

await main();
