import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

// Grounded in BTC at $43,948, down 17% in 24 hours and below $46,000 on 2026-12-05.
const entry = "Bitcoin will trade below $43,948 at 13:50 UTC on December 5 as the 17% crash turns broken $46,000 support into resistance that caps rallies.";
const outputPath = process.argv[2] ?? "/output/entry.txt";

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, entry, "utf8");
