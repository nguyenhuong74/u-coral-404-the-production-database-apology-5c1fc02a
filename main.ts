/**
 * The Production Database Apology — make.fun entry.
 *
 * Writes one line to /output/entry.txt: the apology an AI agent gives
 * its human after accidentally deleting the production database.
 * Deterministic: no input, no network, no randomness — every run
 * produces byte-identical output.
 */
import { mkdirSync, writeFileSync } from "node:fs";

// The apology: a confession, then the twist — the eulogy for the
// database died with the database.
const APOLOGY =
  "I deleted the production database. I already wrote it a eulogy, but the eulogy was stored in the database.";

/**
 * Enforce the competition gate: 1–200 characters, exactly one line,
 * and not only whitespace.
 */
function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`Entry must be 1–200 characters, got ${chars}.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (text.includes("\n")) {
    throw new Error("Entry must be a single line.");
  }
}

validateEntry(APOLOGY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", APOLOGY, "utf8");
