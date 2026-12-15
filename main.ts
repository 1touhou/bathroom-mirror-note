import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Morning. Coffee's poured, your good shirt's on the chair, and that hair? Leave it — it's the most honest thing about you, and I love it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
