import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `HIGH-PROTEIN DONUTS — 1 kg FLOUR

Ingredients: 1 kg high-protein (bread) flour, 11 g instant yeast, 110 g sugar, 3 eggs, 580 ml warm milk, 100 g butter, 16 g salt.

1. Mix flour, yeast and sugar. Add eggs and warm milk (35°C). Knead 8 minutes, add butter and salt, knead 7 more minutes until smooth. Rest 10 minutes to relax the gluten.
2. Cover and proof 60 minutes at 28°C until doubled.
3. Roll 1.5 cm thick, cut rings, proof 30 minutes until puffy.
4. Fry at 175°C, 90 seconds per side, until golden. Drain on a wire rack, not paper, to stay crisp.

Toppings: (1) Sugar glaze — whisk 200 g icing sugar, 60 ml milk, 1 tsp vanilla; dip warm donuts. (2) Cinnamon sugar — toss warm donuts in 150 g sugar and 2 tsp cinnamon.

Tips: (1) Keep oil at 170–180°C: cooler oil makes greasy donuts, hotter oil burns the outside and leaves the centre raw. (2) Fry only when fully proofed — a donut floats high and springs back when pressed. (3) Never crowd the pot; fry 3–4 at a time so the oil stays hot.`;

const outDir = "/output";
// The sealed gate requires 1 to 1000 characters of UTF-8 text.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Recipe is ${RECIPE.length} characters; must be 1-1000.`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE + "\n", "utf8");
console.log(`Wrote ${RECIPE.length} characters to /output/entry.txt`);
