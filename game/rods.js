// REEFKEEPER rods.js — 12 rods with real tension and line effects, 16 baits, meaningful upgrades
// rodCatalogueTwelve, baitCatalogueSixteen, rodTensionControlBonus, rodLineStrength,
// upgradeRodMeaningful, baitRarityBias, gearUpgradeCostCurve
"use strict";
const ROD_NAMES = ["Driftwood", "Kelpweave", "Coralglass", "Prismthread", "Moonsteel",
  "Embercore", "Thornvine", "Glassline", "Tidecaller", "Aurora", "Guardianbone", "Reefkeeper"];
function rodCatalogueTwelve() {
  return ROD_NAMES.map((name, i) => ({
    name: name + " Rod", tier: i + 1,
    tensionControl: 1 + i * 0.045,       // widens the safe tension zone
    lineStrength: 1 + i * 0.14,          // survives harder surges
    cost: Math.round(120 * Math.pow(1.55, i)),
  }));
}
const RODS = rodCatalogueTwelve();
const BAIT_NAMES = ["Prism Shrimp", "Kelp Worm", "Golden Midge", "Moon Moth", "Ember Crab",
  "Glass Minnow", "Thorn Berry", "Sun Plankton", "Tide Snail", "Coral Polyp", "Abyss Squid",
  "Aurora Krill", "Bloodworm Royal", "Mutant Lure", "Guardian Chum", "Bloodline Bait"];
function baitCatalogueSixteen() {
  return BAIT_NAMES.map((name, i) => ({
    name, rarityBias: i * 0.7, geneBias: ["size", "prism", "fight", "blood"][i % 4],
    cost: 15 + i * 12,
  }));
}
const BAITS = baitCatalogueSixteen();
function rodTensionControlBonus(rod) { return rod.tensionControl; }
function rodLineStrength(rod) { return rod.lineStrength; }
function gearUpgradeCostCurve(tier) { return Math.round(120 * Math.pow(1.55, tier)); }
function upgradeRodMeaningful(state) {
  const next = RODS[state.rodTier + 1];
  if (!next) return "MAX ROD — Reefkeeper Rod";
  if (state.coins < next.cost) return "Need " + next.cost + " coins for " + next.name;
  state.coins -= next.cost; state.rodTier++;
  return "Upgraded: " + next.name + " · tension control x" + next.tensionControl.toFixed(2);
}
function baitRarityBias(bait) { return bait.rarityBias; }
