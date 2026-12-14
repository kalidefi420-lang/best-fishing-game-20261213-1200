// REEFKEEPER guardians.js — 6 guardian personalities, patterns, phases, evolved prestige variants
// guardianPersonalitiesSix, evolvedGuardianVariant, guardianPhaseTwoCheck,
// guardianReefTiedReward, guardianVariantCollection, guardianFightPatternStep
"use strict";
const GUARDIANS = [
  { name: "VEXA THE DARTING", pattern: "feint-feint-DASH", style: "PHASE-DART", hue: 168, reef: 0, reward: "mutant bloodline" },
  { name: "ORO THE CIRCLER", pattern: "circle-circle-SNAP", style: "MIRROR-CIRCLE", hue: 42, reef: 1, reward: "prism gene seed" },
  { name: "BRAM THE DEEP", pattern: "dive-DIVE-RISE", style: "VOID-DIVE", hue: 222, reef: 3, reward: "giant gene seed" },
  { name: "NOCTIS THE STILL", pattern: "still-still-SURGE", style: "STORM-SURGE", hue: 262, reef: 7, reward: "rare blood seed" },
  { name: "PYRA THE EMBER", pattern: "heat-OVERHEAT-burst", style: "BERSERK", hue: 14, reef: 4, reward: "fierce gene seed" },
  { name: "THALASSA THE FIRST", pattern: "all patterns · final phase", style: "GUARDIAN", hue: 318, reef: 7, reward: "perfect bloodline" },
];
function guardianPersonalitiesSix() { return GUARDIANS; }
function evolvedGuardianVariant(guardian, reefState) {
  const evolved = reefState.level >= 3 || reefState.gen >= 7;
  return {
    name: (evolved ? "EVOLVED " : "") + guardian.name,
    pattern: guardian.pattern + (evolved ? " · PHASE II · MIRROR" : ""),
    style: guardian.style, hue: guardian.hue, evolved,
    prestige: evolved ? "PRESTIGE ★★★" : "PRESTIGE ★",
    staminaMult: evolved ? 1.8 : 1.0,
    reward: guardian.reward, coins: evolved ? 900 : 420,
  };
}
function guardianPhaseTwoCheck(staminaFrac) { return staminaFrac < 0.45; }
function guardianReefTiedReward(guardian, spot) {
  return "REWARD + " + guardian.reward + " for " + spot.name;
}
function guardianVariantCollection(defeated) {
  return defeated.length + " / 6 variants";
}
function guardianFightPatternStep(guardian, tick) {
  const steps = guardian.pattern.split("-");
  return steps[Math.floor(tick / 40) % steps.length];
}
