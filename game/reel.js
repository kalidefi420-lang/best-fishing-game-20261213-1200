// REEFKEEPER reel.js — tension zone reeling, stamina, weak points, directional pulls, surges
// tensionZoneForRod, fishSurgePatternByStyle, weakPointDirectionForTick,
// applyReelPull, staminaDrainRate, lineSnapCheck, perfectHookWindowCheck,
// fightStyleByGeneAndDepth, freezeFrameCelebrationTier
"use strict";
function tensionZoneForRod(rod) {
  const half = 0.16 * rod.tensionControl;
  return { low: 0.5 - half, high: 0.5 + half };
}
function fightStyleByGeneAndDepth(fish, zone) {
  if (fish.rarity.name === "Mutant") {
    return ["PHASE-DART", "MIRROR-CIRCLE", "VOID-DIVE", "STORM-SURGE"][zone];
  }
  if (fish.genome.fight > 1.35) return "BERSERK-" + DEPTH_ZONES[zone].fight;
  if (fish.genome.prism > 0.8) return "MIRROR-CIRCLE";
  return fish.species.fight;
}
function fishSurgePatternByStyle(style, tick) {
  const t = tick / 60;
  if (style.indexOf("DART") >= 0) return Math.max(0, Math.sin(t * 2.6)) * 0.55;
  if (style.indexOf("CIRCLE") >= 0) return (Math.sin(t * 1.4) + 1) * 0.22;
  if (style.indexOf("DIVE") >= 0) return Math.max(0, Math.sin(t * 0.9 - 1)) * 0.7;
  if (style.indexOf("SURGE") >= 0) return Math.max(0, Math.sin(t * 1.9)) * 0.62;
  if (style.indexOf("BERSERK") >= 0) return Math.abs(Math.sin(t * 3.4)) * 0.6;
  return Math.max(0, Math.sin(t * 1.7)) * 0.4;
}
function weakPointDirectionForTick(tick) {
  return Math.floor(tick / 110) % 2 === 0 ? "◀ PULL LEFT" : "PULL RIGHT ▶";
}
function perfectHookWindowCheck(biteAgeMs) {
  return biteAgeMs >= 120 && biteAgeMs <= 520;
}
function staminaDrainRate(inZone, weakPointHit) {
  return (inZone ? 0.011 : 0.003) + (weakPointHit ? 0.02 : 0);
}
function lineSnapCheck(tension, rod) {
  return tension > 0.97 * rod.lineStrength || tension < 0.015;
}
function applyReelPull(fight, holding, rod, tick) {
  const surge = fishSurgePatternByStyle(fight.style, tick);
  const target = 0.34 + surge * 0.5 + (holding ? 0.24 : -0.2);
  fight.tension += (target - fight.tension) * 0.045;
  fight.tension = Math.max(0, Math.min(1.05, fight.tension));
  const zone = tensionZoneForRod(rod);
  const inZone = fight.tension >= zone.low && fight.tension <= zone.high;
  fight.stamina -= staminaDrainRate(inZone, fight.weakFlash > 0);
  if (fight.weakFlash > 0) fight.weakFlash--;
  return { inZone, surge, snapped: lineSnapCheck(fight.tension, rod), caught: fight.stamina <= 0 };
}
function freezeFrameCelebrationTier(fish, perfectHook) {
  if (perfectHook && fish.rarity.name === "Mutant") return "PERFECT HOOK! MUTANT FISH!";
  if (perfectHook && quadGeneCheck(fish.genome)) return "PERFECT HOOK! QUAD-GENE!";
  if (perfectHook) return "PERFECT HOOK! " + mutantCelebrationTier(fish);
  return mutantCelebrationTier(fish);
}
