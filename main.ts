// Deterministic entry: the same excuse line on every run, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "We are delaying once more because our final boss has read the patch notes, hired a lawyer, and is now contesting every defeat since the closed beta.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
