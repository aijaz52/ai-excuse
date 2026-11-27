import { readFileSync } from "node:fs";

// Resolve relative to this module so the entry works from any working directory.
const entryUrl = new URL("./text.txt", import.meta.url);
const entryText = readFileSync(entryUrl, "utf8");

// Write verbatim to preserve whitespace without adding a newline.
process.stdout.write(entryText);
