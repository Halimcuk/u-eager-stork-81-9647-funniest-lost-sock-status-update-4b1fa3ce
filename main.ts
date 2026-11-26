import { mkdirSync, writeFileSync } from "node:fs";

// One fixed line, written byte-identically on every run.
const line = "Day 47 behind the dryer: my twin eloped with a dust rag, and I am still single.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
