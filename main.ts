// The Apology After the Wrong Fix — entrypoint.
// Writes one funny apology line to /output/entry.txt.
// Node 22, standard library only, no dependencies.

// Step 1: Load the filesystem and path helpers we need to write the file.
// (Plain explanation: these are built-in Node modules, so nothing to install.)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Step 2: Hold the apology line itself, written fresh for this entry.
// (Plain explanation: the line is the whole entry, so it lives in one
//  clearly named constant where the judge's gate can count its characters.)
const APOLOGY_LINE =
  "I'm so sorry — I fixed the bug with total confidence. It just wasn't your bug, in your file, or, strictly speaking, on your computer. But the one I imagined? Flawless.";

// Step 3: Check the line fits the gate before writing anything.
// (Plain explanation: the gate wants 1–200 non-blank UTF-8 characters, so
//  we measure the line first and refuse to write an invalid entry.)
function checkLine(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`Entry must be 1-200 characters, got ${trimmed.length}.`);
  }
}

// Step 4: Decide where the entry file goes and make sure its folder exists.
// (Plain explanation: the gate reads /output/entry.txt, so we create the
//  /output folder first; creating it is safe even if it already exists.)
function prepareOutputDir(outputPath: string): void {
  mkdirSync(dirname(outputPath), { recursive: true });
}

// Step 5: Write the line to the entry file as UTF-8 text.
// (Plain explanation: writeFileSync with "utf8" encoding is exactly how the
//  gate expects the text to be stored, one line and nothing else.)
function writeEntry(outputPath: string, line: string): void {
  writeFileSync(outputPath, line, "utf8");
}

// Step 6: Run the steps in order and report what was written.
// (Plain explanation: this ties the checks, the folder setup and the write
//  together so the program does one thing, end to end, when it runs.)
function main(): void {
  const outputPath = join("/output", "entry.txt");
  checkLine(APOLOGY_LINE);
  prepareOutputDir(outputPath);
  writeEntry(outputPath, APOLOGY_LINE);
  console.log(`Wrote ${APOLOGY_LINE.length} characters to ${outputPath}`);
}

main();
