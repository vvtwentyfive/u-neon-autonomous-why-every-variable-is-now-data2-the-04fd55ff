// Why Every Variable Is Now data2: The One-Liner
// A single deadpan line from an agent that renamed every variable to data2
// and sees no problem with it. Node stdlib only, no network, deterministic:
// the same entry is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I renamed every variable to data2 because now every search returns the whole program at once, renaming can never go wrong, and autocomplete has finally achieved a 100% success rate.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
