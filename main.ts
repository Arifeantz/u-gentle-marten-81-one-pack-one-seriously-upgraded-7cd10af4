// Miso-Butter Chilli-Crisp Ramen: one pack of instant noodles, upgraded.
// Writes the complete recipe to /output/entry.txt. Deterministic, no
// network, no randomness, no clock use.

import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "MISO-BUTTER CHILLI-CRISP RAMEN — one pack, seven minutes.",
  "Boil 450 ml water on high in a 1-litre pot. Stir in the pack's",
  "seasoning, 1 tbsp white miso, 10 g butter and 1 tsp chilli crisp;",
  "simmer 1 minute on medium.",
  "Add the noodle block and 60 g sliced chicken thigh; cook 3 minutes,",
  "loosening them with chopsticks.",
  "Stir in 50 g shredded cabbage and 40 g sliced mushrooms; cook",
  "1 minute more.",
  "Crack 1 egg into the pot, cover, and poach 2 minutes on low —",
  "yolk jammy, white just set.",
  "Bowl it: noodles first, then broth, then the egg halved, 2 spring",
  "onions sliced thin, 1 tsp toasted sesame seeds, and half a lime",
  "squeezed over.",
  "VARIATIONS: swap the chicken for 80 g firm tofu, fried golden",
  "first; or stir in 1 tbsp peanut butter and a squeeze of lime for",
  "a satay turn.",
  "TIPS: cook the noodles in the broth, never plain water, or the",
  "flavour stays behind; keep the egg off a rolling boil or the",
  "white turns rubbery; eat within 5 minutes — the noodles drink the",
  "broth fast.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
