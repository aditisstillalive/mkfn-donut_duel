// Donut Duel entry: writes one donut recipe for 1 kg of high-protein flour to /output/entry.txt.
// The formula is kept as data so the baker's percentages are checked before anything is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = process.env.ENTRY_PATH ?? "/output/entry.txt";
const MAX_CHARS = 1000;

// Formula in grams, flour = 100%.
const formula = {
  flour: 1000, milk: 540, eggs: 150, sugar: 120, butter: 120, yeast: 15, salt: 18,
};
const pct = (g: number) => (100 * g) / formula.flour;
const liquid = pct(formula.milk + formula.eggs);

// Workable ranges for an enriched fried dough on strong flour.
const checks: [string, number, number, number][] = [
  ["liquid (milk+eggs)", liquid, 62, 72],
  ["instant yeast", pct(formula.yeast), 1, 1.5],
  ["salt", pct(formula.salt), 1.5, 2],
  ["sugar", pct(formula.sugar), 8, 15],
  ["butter", pct(formula.butter), 8, 15],
];
for (const [name, v, lo, hi] of checks) {
  if (v < lo || v > hi) throw new Error(`${name} ${v.toFixed(1)}% outside ${lo}-${hi}%`);
}

const f = formula;
const recipe = `DONUTS, ~24 + holes
${f.flour} g strong flour (12-14% protein)
${f.milk} g whole milk, 28-30°C
3 room-temp eggs (${f.eggs} g)
${f.sugar} g sugar
${f.yeast} g instant yeast (${pct(f.yeast)}%)
${f.salt} g salt (${pct(f.salt)}%)
${f.butter} g soft butter
1 Mixer, dough hook: all but salt and butter; 4 min low. Rest 10 min.
2 Add salt; knead 8 min medium. Add butter in 4 parts; knead 6-8 min till it stretches thin.
3 Cover; rise 60-90 min at 25°C until doubled.
4 Roll 1.5 cm thick; rest 10 min; cut 9 cm rings, 3 cm holes, each on oiled paper.
5 Cover; rise 40-50 min at 25°C until puffy; a poke fills back slowly.
6 Heat 5 cm neutral oil; hold 175-180°C by thermometer. Slide 3-4 rings off the paper into oil; 75 s per side (holes 45 s). Drain on rack.
GLAZE: 300 g icing sugar, 60 g milk, 1 tsp vanilla; dip warm.
CINNAMON SUGAR: 200 g sugar, 2 tsp cinnamon; toss warm.
TIPS
1 Tender: strong gluten; rest before salt, butter last.
2 No shrinking: rest rolled dough 10 min, rerolled scraps 15 min.
3 Soft: strong flour needs tacky dough; add no extra flour.
`;

const chars = [...recipe].length;
if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry is ${chars} chars, limit ${MAX_CHARS}`);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, recipe, "utf8");
console.log(`wrote ${OUT}: ${chars} chars`);
