import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

// BTC at $43,948, down 17% in 24 hours; broken $46,000 support is now resistance.
const entry = "Bitcoin will trade below $43,948 at 13:50 UTC on December 5 as the 17% crash turns broken $46,000 support into resistance that caps rallies.";
const outputPath = process.argv[2] ?? "/output/entry.txt";

async function writeEntry() {
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, entry, "utf8");
}

await writeEntry();
