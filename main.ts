// The Printer Excuse Open — make.fun entry (program/v1).
// Writes the one-line printer excuse chosen by the funnel in FUNNEL.md
// to entry.txt in the output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "I blamed the printer for the late report, IT checked the logs, and now Dave knows I printed it Tuesday and just forgot to pick it up.";

// The gate wants UTF-8 text of 1–160 characters, not only whitespace,
// and the brief wants ONE spoken line: no embedded newline may sneak in.
// Verify the line against that contract before anything is written,
// so a bad edit fails loudly here instead of at the grader.
const charCount: number = [...LINE].length;
if (charCount < 1 || charCount > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line violates the gate: ${charCount} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line with no newline characters");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target: string = join(outDir, "entry.txt");
writeFileSync(target, LINE, { encoding: "utf8" });

// Read back and compare bytes: the file on disk must be exactly the line.
if (!readFileSync(target).equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("entry.txt on disk does not match the intended line");
}
