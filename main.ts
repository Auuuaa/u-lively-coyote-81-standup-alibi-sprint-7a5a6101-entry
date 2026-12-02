import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I missed standup — I got stuck in the elevator with a delivery driver who pitched me his startup for all four floors, and I couldn't bail mid-pitch.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
