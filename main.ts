// A diner-style smash burger compressed into one breath:
// every step carries a weight, a spoon measure, or a second
// count, finishing with the wrapped steam that melts it all.
import { mkdirSync, writeFileSync } from "node:fs";

const maxLength = 160;
const recipe =
  "Toast bun 20s; smash 80g salted beef at 200°C, 60s, flip, 1 American slice, lid 30s; 1 tsp ketchup, 1/2 tsp mustard, 1 tsp onion, 2 pickles; wrap 60s.";

if (recipe.length > maxLength) {
  throw new Error(`recipe needs ${recipe.length} chars, max ${maxLength}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(recipe);
console.log(`recipe length: ${recipe.length}/${maxLength}`);
