import { writeFileSync } from "node:fs";

const line =
  "For 31 years Tomas set two plates for his dead wife; on morning 11,316 he set one, ate alone, then filled a second plate with soup and carried it next door, where the widower he'd ignored for years opened his door.";

writeFileSync("/output/entry.txt", line + "\n", "utf8");
