import { readFileSync } from "node:fs";

process.stdout.write(readFileSync(new URL("./text.txt", import.meta.url), "utf8"));
