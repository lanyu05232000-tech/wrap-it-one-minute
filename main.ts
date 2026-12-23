// Cheeseburger recipe with exact quantities and timing: 80g beef
// smashed 60s, cheese 30s, measured sauces, rehydrated onion
// and 2 pickles, then the classic wrap-and-steam finish.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Toast bun 20s; smash 80g salted beef 60s, flip, American cheese 30s; 1 tsp ketchup, 1/2 tsp mustard, rehydrated onion, 2 pickles; wrap 1 min to steam.";
if (line.length > 160) throw new Error("over the 160-char limit");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line} (${line.length}/160)`);
