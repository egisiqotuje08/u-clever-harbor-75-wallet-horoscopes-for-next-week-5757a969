// Entry for make.fun "Wallet Horoscopes for Next Week"
// (u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969).
//
// Writes one horoscope line to <output dir>/entry.txt, exactly as chosen:
// UTF-8, no trailing newline. Before writing it self-checks both gates
// (1-140 code points, not only whitespace, and the brief's 20-word cap);
// after writing it reads the file back and verifies byte-for-byte equality.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Next week brings an airdrop snapshot. It was yesterday. Your wallet posed for it, empty.";

// Gate 1: 1-140 characters, counted by code point, and not only whitespace.
const characters = [...entry].length;
if (characters < 1 || characters > 140) {
  throw new Error(`gate failed: ${characters} characters, need 1-140`);
}
if (entry.trim().length === 0) {
  throw new Error("gate failed: entry is only whitespace");
}

// Gate 2: the brief caps the line at 20 words (criterion 4 of the judge brief).
const words = entry.trim().split(/\s+/).length;
if (words > 20) {
  throw new Error(`gate failed: ${words} words, need at most 20`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");

const expected = Buffer.from(entry, "utf8");
writeFileSync(outputPath, expected);

// Read back and verify byte-for-byte.
const written = readFileSync(outputPath);
if (!written.equals(expected)) {
  throw new Error(
    `read-back mismatch: wrote ${expected.length} bytes, read ${written.length} bytes`,
  );
}

console.log(
  `wrote ${outputPath}: ${words} words, ${characters} characters, ${expected.length} bytes`,
);
