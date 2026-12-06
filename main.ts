import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your codebase is 40% dead code, 40% TODOs, and 20% a single 3,000-line file called utils.js that no one dares to open.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
