import { mkdirSync, writeFileSync } from "node:fs";

// The entry is exactly one line: 62 characters, no trailing newline,
// so /output/entry.txt holds the roast byte for byte, run after run.
const ENTRY =
  "Go writes `if err != nil` so often errors need error handling.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
