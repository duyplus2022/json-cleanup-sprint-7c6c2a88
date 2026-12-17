import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = `async function main() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }

  const records = JSON.parse(Buffer.concat(chunks).toString("utf8"));

  // Single O(n) pass: keep the first record seen for each numeric id.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) {
      firstById.set(record.id, record);
    }
  }

  // Sort numerically by id using direct comparisons (safe across all safe integers).
  const sorted = Array.from(firstById.values()).sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0
  );

  process.stdout.write(JSON.stringify(sorted) + "\\n");
}

main();
`;

const outputPath: string = process.env.OUTPUT_PATH || "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
