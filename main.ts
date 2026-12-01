// One Word for Monday — entry for
// make.fun bounty u-jackxyz72-one-word-for-monday-b652034d
// Deterministic, standard library only, no network, no paid API.
// Writes the single word to output/entry.txt (and /output/entry.txt
// when that directory exists, as in the grading sandbox).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Startday";

// "Startday" follows the weekday pattern (Sunday, Monday...) and reads as a
// name, not a mood: the day the week starts. "See you on Startday."

// Self-checks: one word, 1-20 characters, no spaces, no surrounding whitespace.
if (/\s/.test(ENTRY)) throw new Error("entry must be a single word with no spaces");
if (ENTRY.length === 0 || ENTRY.length > 20) throw new Error(`entry must be 1-20 characters, got ${ENTRY.length}`);
if (ENTRY !== ENTRY.trim()) throw new Error("entry must not have leading/trailing whitespace");

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", ENTRY, "utf8");
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
} catch {
  // No absolute /output here (e.g. local run); the relative copy is the entry.
}
console.log(ENTRY);
console.log(`characters: ${ENTRY.length}`);
