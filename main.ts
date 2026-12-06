// SPDX-License-Identifier: MIT
// One Perfect Dish: The Indonesian Recipe Bounty
// Entry: Rawon Surabaya — black beef soup with keluak.
// The program writes one concrete Indonesian recipe to entry.txt.
// Gate: entry.txt must be UTF-8 text of 1 to 1000 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "RAWON SURABAYA — Black Beef Soup with Keluak (serves 4)",
  "",
  "Dark and earthy: beef slow-simmered in black keluak broth with lemongrass and lime leaf, finished with crisp bean sprouts and fiery sambal.",
  "",
  "INGREDIENTS",
  "500 g beef shin, in 4 cm cubes; 4 keluak nuts, flesh scooped; 6 shallots, 4 garlic cloves, 3 candlenuts, 1 tsp coriander, 1/2 tsp turmeric; 2 stalks lemongrass, bruised; 4 lime leaves; 1.5 L water; salt, palm sugar; bean sprouts, spring onion, fried shallots, sambal, lime.",
  "",
  "STEPS",
  "1. Boil the beef 10 minutes, skim, then simmer on low heat 60 minutes until tender.",
  "2. Blend keluak flesh with shallots, garlic, candlenuts and spices into a smooth paste; fry in 2 tbsp oil over medium heat 5 minutes until dark and fragrant.",
  "3. Stir the paste into the pot with lemongrass and lime leaves; simmer 20 minutes more. Season with salt and a pinch of palm sugar until the broth is black and glossy.",
  "4. Ladle steaming over rice with bean sprouts, spring onion, fried shallots, sambal and lime.",
].join("\n");

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
void inputDir; // This entry needs no input files; the recipe is self-contained.

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`entry length ${RECIPE.length} is outside the 1-1000 character gate`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${RECIPE.length} characters)`);
