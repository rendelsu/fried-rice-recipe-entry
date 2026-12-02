import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const recipe = [
  "Smoky Miso-Corn Fried Rice (serves 2)",
  "Use 3 cups cold cooked jasmine rice, clumps broken.",
  "Sauce: 2 tbsp soy, 1 tsp dark soy, 1 tbsp mirin, 1 tsp white miso, 1 tsp vinegar, 1/2 tsp sugar, 1/4 tsp white pepper.",
  "Add-ins: 150g shrimp; 2 eggs, beaten, pinch salt; 1 cup peas; 1/2 cup corn; 3 scallions split white/green; 2 garlic cloves, minced; 1 tsp grated ginger; 1 sliced red chili.",
  "Cook: Wok high 1 min. Add 1 tbsp oil + 1 tbsp butter; foam 20 sec. Eggs 20 sec; out. Shrimp 45 sec/side; out. Char corn 2 min. Medium-high: scallion whites, garlic, ginger, chili 20 sec. Add rice; spread 45 sec, toss; repeat 3 min. Sauce wok edge; toss 30 sec. Back egg/shrimp + peas 30 sec. Off heat: greens + 1 tsp sesame oil.",
  "Variations: 150g smoked tofu instead of shrimp; or 100g squeezed kimchi with the rice.",
  "Tips: 1 Cold dry rice, clumps broken. 2 Keep wok crackling; batch if cool. 3 Sauce the wok edge so grains stay separate, smoky, never soggy."
].join("\n") + "\n";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
const outputFile = join(outputDir, "entry.txt");
writeFileSync(outputFile, recipe, { encoding: "utf8", mode: 0o644 });
chmodSync(outputFile, 0o644);
