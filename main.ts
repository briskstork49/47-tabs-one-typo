import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "The typo was 'definately'. I opened 47 tabs: one to fix it, and 46 to check whether I have ever spelled anything correctly in my entire life.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
