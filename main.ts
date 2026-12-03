// Last Words at One Percent — a phone battery's final line at 1%.
// Stdlib only. Writes the line to /output/entry.txt and prints it.
// One line, one goodbye: the battery's last words before it dies.
// The joke lands because the warning was ignored, like the fine print.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You ignored my low-battery warning like a terms-of-service page, so here we are. Tell the charger I loved it. Goodbye.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
