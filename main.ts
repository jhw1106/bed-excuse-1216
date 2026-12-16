// The Warm Spot Hostage — the bed explains itself.
// One funny line in the bed's own voice: its excuse for not
// letting you get up, at most 280 characters, written to
// /output/entry.txt for the judge to weigh head to head.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I'm not keeping you here; I'm holding the warm spot hostage until you admit last night's 'early night' was a lie we both told at 1 a.m. Five more minutes, then I'll release you to the cold floor and your choices.";

// Refuse anything the gate would reject: 1-280 non-blank
// characters on a single line, so the excuse lands exactly
// as the bed delivered it, warm spot and all.
if (entry.trim().length < 1 || entry.length > 280 || entry.includes("\n")) {
  throw new Error(`line is ${entry.length} chars; gate needs 1-280 on one line`);
}

// The bed has said its piece; now hand the line over.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/280 chars)`);
