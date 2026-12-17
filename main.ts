// SPDX-License-Identifier: MIT
import { writeFileSync, mkdirSync } from "node:fs";

const entry =
  "Whisk 4g ceremonial matcha (sifted) with 40g water at 75°C in a W motion 20 seconds until glossy, no clumps; stir in 9g honey/agave until dissolved. Fill a 350ml glass with 120g ice, pour 150g cold whole milk (or oat), then slowly pour matcha over the back of a spoon so it floats in a green layer. Stir once, or sip through the layers. Tip: never use boiling water—it scorches matcha bitter; 75°C + 1:10 matcha-to-water keeps it sweet, vivid, and smooth.";

if ([...entry].length > 500) throw new Error("entry exceeds 500 characters");

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  writeFileSync("./entry.txt", entry, "utf8");
}

console.log(entry);
console.log(`characters: ${[...entry].length}`);
