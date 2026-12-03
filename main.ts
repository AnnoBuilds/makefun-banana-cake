import { mkdirSync, writeFileSync } from "node:fs";

// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes the complete recipe text to /output/entry.txt for the sealed
// gate scorer (UTF-8 text, 1 to 1000 characters). Deterministic: no
// network, no randomness, no clock, no input files.
const ENTRY: string = `One-Pound Banana Cake
1 lb (454g) each: flour, butter, sugar, eggs (9), very ripe bananas (3-4); plus 1 tsp baking soda, 1 tsp vanilla, 1/2 tsp salt.
Oven 350F (175C); grease a 9x5-in loaf pan.
Cream butter and sugar 4 min till pale. Beat in eggs one by one, then mashed banana and vanilla.
Fold in flour, soda and salt in two batches, until the streaks vanish.
Bake 60-70 min until golden, cracked on top, and a skewer comes out clean. Cool 10 min in the pan, then on a rack.
Warm, it smells of caramelised banana; the crumb is tender, buttery, and sweet with banana.
Variations: (1) Fold in dark chocolate chunks and toasted walnuts. (2) Brown the butter; top with cinnamon sugar.
Tips: (1) Moist crumb: stop when the flour vanishes; overmixing makes it tough and dry. (2) Even rise: use room-temperature eggs and butter, bake mid-oven, and do not open the door for 45 min. (3) Banana flavour: use bananas speckled black all over; pale ones stay faint, however much sugar.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
console.log(`---\nchars: ${ENTRY.length}`);
