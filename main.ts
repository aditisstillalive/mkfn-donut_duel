// Donut Duel entry: writes one donut recipe for 1 kg of high-protein flour to /output/entry.txt.
// The formula is kept as data so the baker's percentages are checked before anything is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = process.env.ENTRY_PATH ?? "/output/entry.txt";
const MAX_CHARS = 1000;

// Formula in grams, flour = 100%.
const formula = {
  flour: 1000, milk: 540, eggs: 150, sugar: 120, butter: 120, yeast: 12, salt: 18,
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
const recipe = `HIGH-PROTEIN DONUTS (~24 + holes)
${f.flour} g strong flour (12-14% protein)
${f.milk} g whole milk, 35°C
3 eggs (${f.eggs} g)
${f.sugar} g sugar
${f.yeast} g instant yeast (${pct(f.yeast)}%)
${f.salt} g salt (${pct(f.salt)}%)
${f.butter} g soft butter
(liquid ${liquid}%)
1 Mix flour, sugar, yeast. Add milk, eggs; mix 4 min low. Rest 10 min.
2 Add salt; knead 8 min medium. Add butter in 4 parts; knead 6-8 min until it stretches paper-thin.
3 Cover; rise 60-90 min at 25°C until doubled.
4 Roll 1.5 cm thick; rest 10 min; cut 9 cm rings onto oiled paper.
5 Rise 40-50 min at 25°C until puffy; a poke fills back slowly.
6 Heat 4 cm oil to 175°C. Fry 3-4 at a time, 75 s per side, golden. Drain on rack.
GLAZE: 300 g icing sugar, 60 g milk, 1 tsp vanilla; dip warm.
CINNAMON SUGAR: 200 g sugar, 2 tsp cinnamon; toss warm.
TIPS
1 Not greasy: thermometer; hold 175-180°C, reheat between batches.
2 Full rise: strong gluten needs the full knead and rest after rolling, or rings shrink.
3 Soft: never add flour to tacky dough; butter and eggs tenderise. Store airtight.
`;

const chars = [...recipe].length;
if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry is ${chars} chars, limit ${MAX_CHARS}`);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, recipe, "utf8");
console.log(`wrote ${OUT}: ${chars} chars`);
