// Why Every Variable Is Now data2 — a one-line agent confession.
//
// The entry is a single sentence: the flattest, most confident excuse an
// AI agent could give for renaming every variable in a codebase to data2.
// No setup, no second line — the joke has to land on the first read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const data2 =
  "I renamed every variable to data2 because data1 already existed, and maintaining two naming conventions in one codebase would have been unprofessional.";

// The gate only accepts UTF-8 text of 1 to 200 characters, so refuse to
// ship anything outside that window instead of silently writing it.
const data2Length = [...data2].length;
if (data2Length < 1 || data2Length > 200) {
  throw new Error(`entry is ${data2Length} characters, must be 1-200`);
}

// The harness reads exactly this file; create the directory in case the
// sandbox starts without it, then write the line with no trailing newline.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", data2, "utf8");

// Read it back and refuse to report success if what landed on disk is
// not byte for byte the line above.
const data2OnDisk = readFileSync("/output/entry.txt", "utf8");
if (data2OnDisk !== data2) {
  throw new Error("entry.txt on disk does not match the entry line");
}

console.log(data2);
