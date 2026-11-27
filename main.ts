import { readFileSync } from "node:fs";

// Locate text.txt independently of the working directory.
const entryUrl = new URL("./text.txt", import.meta.url);
const entryText = readFileSync(entryUrl, "utf8");
const lineLength = entryText.trim().length;

if (lineLength > 200) {
  console.error(`Error: text.txt must be at most 200 characters after trimming (found ${lineLength}).`);
  process.exit(1);
}

// Preserve the original whitespace when printing.
process.stdout.write(entryText);
