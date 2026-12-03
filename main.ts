// One Pound, One Perfect Banana Cake — a beginner-proof recipe.
// Writes the full recipe text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const parts: string[] = [
  "One-Pound Banana Cake: Mash 2 very ripe bananas with 100g soft butter, 100g sugar, and 2 eggs until creamy.",
  "Fold in 100g self-raising flour, a pinch of salt, and 1 tsp cinnamon.",
  "Pour into a greased 1lb loaf tin and bake at 180°C for 40–45 minutes, until a skewer comes out clean.",
  "Cool 10 minutes before slicing.",
  "Variations: swap cinnamon for cocoa, add a handful of walnuts or chocolate chips, or drizzle with honey while warm.",
  "Tips: the blacker the banana, the sweeter and moister the cake; don't overmix once the flour goes in, or it turns tough; if the top browns too fast, tent it with foil.",
];

const recipe = parts.join(" ");

// This bounty caps the entry at 1000 characters. Guard the join so
// a future tweak to a step can never silently push it over the cap.
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`recipe is ${recipe.length} chars, cap is 1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
