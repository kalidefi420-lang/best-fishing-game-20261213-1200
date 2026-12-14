// REEFKEEPER fish.js — 72 species catalogue, rarity tiers, mutant celebration tiers
// speciesByFamily72, rarityTierForRoll, mutantCelebrationTier, quadGeneCheck,
// legendarySilhouetteKind, speciesJournalEntry, bestBaitForSpecies, habitatZoneForSpecies
"use strict";
const FISH_FAMILIES = [
  { family: "Prismfin", hue: 318, zone: 1, fight: "PHASE-DART", bait: "Prism Shrimp" },
  { family: "Kelpdart", hue: 96, zone: 2, fight: "MIRROR-CIRCLE", bait: "Kelp Worm" },
  { family: "Bellringer", hue: 42, zone: 2, fight: "CIRCLING", bait: "Golden Midge" },
  { family: "Moonveil", hue: 222, zone: 3, fight: "VOID-DIVE", bait: "Moon Moth" },
  { family: "Emberjaw", hue: 14, zone: 3, fight: "STORM-SURGE", bait: "Ember Crab" },
  { family: "Glasswing", hue: 186, zone: 0, fight: "DARTING", bait: "Glass Minnow" },
  { family: "Thorntail", hue: 348, zone: 2, fight: "BERSERK", bait: "Thorn Berry" },
  { family: "Sunspill", hue: 52, zone: 0, fight: "DARTING", bait: "Sun Plankton" },
  { family: "Tidecaller", hue: 202, zone: 1, fight: "CIRCLING", bait: "Tide Snail" },
  { family: "Coralwing", hue: 8, zone: 1, fight: "PHASE-DART", bait: "Coral Polyp" },
  { family: "Abyssal", hue: 262, zone: 3, fight: "VOID-DIVE", bait: "Abyss Squid" },
  { family: "Aurorafin", hue: 152, zone: 0, fight: "MIRROR-CIRCLE", bait: "Aurora Krill" },
];
const FISH_PREFIXES = ["Primal", "Golden", "Ancient", "Royal", "Luminous", "Elder"];
const RARITY_TIERS = [
  { name: "Common", weight: 46, coinMult: 1, stamina: 1.0, color: "#bfe8ef" },
  { name: "Rare", weight: 28, coinMult: 2.2, stamina: 1.35, color: "#5ec8ff" },
  { name: "Epic", weight: 16, coinMult: 5, stamina: 1.9, color: "#c77dff" },
  { name: "Legendary", weight: 7, coinMult: 12, stamina: 2.7, color: "#ffb703" },
  { name: "Mutant", weight: 3, coinMult: 24, stamina: 3.6, color: "#ff4fd8" },
];
function speciesByFamily72() {
  const out = [];
  for (let f = 0; f < FISH_FAMILIES.length; f++) {
    for (let v = 0; v < 6; v++) {
      const fam = FISH_FAMILIES[f];
      out.push({
        id: f * 6 + v,
        name: FISH_PREFIXES[v] + " " + fam.family,
        family: fam.family, hue: (fam.hue + v * 9) % 360,
        zone: (fam.zone + (v > 3 ? 1 : 0)) % 4,
        fight: fam.fight, bait: fam.bait,
        baseKg: 0.8 + f * 0.55 + v * 1.7,
        silhouette: v >= 4 ? "legendary-crest" : (v >= 2 ? "sail-fin" : "sleek"),
      });
    }
  }
  return out; // exactly 72
}
const ALL_SPECIES = speciesByFamily72();
function rarityTierForRoll(roll, epicBonus) {
  let r = roll * 100 - (epicBonus || 0);
  for (const tier of RARITY_TIERS) { if (r < tier.weight) return tier; r -= tier.weight; }
  return RARITY_TIERS[0];
}
function geneCountOf(genome) {
  let n = 0;
  if (genome.size > 1.25) n++;
  if (genome.prism > 0.62) n++;
  if (genome.fight > 1.22) n++;
  if (genome.blood > 0.6) n++;
  return n;
}
function quadGeneCheck(genome) { return geneCountOf(genome) >= 4; }
function mutantCelebrationTier(fish) {
  if (fish.rarity.name === "Mutant") return "MUTANT FISH!";
  if (quadGeneCheck(fish.genome)) return "QUAD-GENE LEGEND!";
  if (geneCountOf(fish.genome) === 3) return "TRIPLE-GENE!";
  if (fish.rarity.name === "Legendary") return "LEGENDARY!";
  if (fish.rarity.name === "Epic") return "EPIC!";
  return fish.rarity.name.toUpperCase() + " CATCH!";
}
function legendarySilhouetteKind(species) { return species.silhouette; }
function bestBaitForSpecies(species) { return species.bait; }
function habitatZoneForSpecies(species) {
  return ["Sunlit Shallows", "Coral Gardens", "Kelp Cliffs", "Moonlit Trench"][species.zone];
}
function speciesJournalEntry(species, caught) {
  return {
    name: species.name, caught: !!caught,
    habitat: habitatZoneForSpecies(species),
    bestBait: bestBaitForSpecies(species),
    familyTree: species.family + " line · " + species.silhouette,
  };
}
function fishCoinValue(fish) {
  return Math.round(fish.kg * 2.2 * fish.rarity.coinMult * (1 + geneCountOf(fish.genome) * 0.15));
}
function fishRewardBreakdown(fish, perfectHook) {
  const base = fishCoinValue(fish);
  const geneBonus = Math.round(base * geneCountOf(fish.genome) * 0.07);
  const perfectBonus = perfectHook ? Math.round(base * 0.25) : 0;
  const mutantBonus = fish.rarity.name === "Mutant" ? Math.round(base * 0.4) : 0;
  return { base, geneBonus, perfectBonus, mutantBonus, total: base + geneBonus + perfectBonus + mutantBonus };
}
