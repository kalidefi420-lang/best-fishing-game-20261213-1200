// REEFKEEPER reef.js — reef growth spectacle, milestones, before-after reaction, predicted impact
// reefLevelFromPoints, reefMilestoneEvery25, predictedReleaseImpact, reefReactsBeforeAfter,
// evolutionTransformationScene, directReleaseFeedback, coinConsolationForRelease,
// coralBloomCountForLevel, reefLightingForGeneration
"use strict";
function reefLevelFromPoints(points) {
  return Math.min(10, 1 + Math.floor(points / 90));
}
function reefMilestoneEvery25(points) {
  return Math.floor(points / 25);
}
function coralBloomCountForLevel(level, gen) {
  return 18 + level * 9 + gen * 2;
}
function reefLightingForGeneration(gen) {
  return ["dawn gold", "prism noon", "aurora dusk", "moonlit silver"][gen % 4];
}
function predictedReleaseImpact(fish, spot) {
  const gene = strongestGeneOf(fish.genome);
  const strength = fish.genome[gene] > 0.85 || fish.genome[gene] > 1.35 ? "STRONGLY" : "gently";
  const rare = releaseOnlyRareGene(fish.genome);
  let line = "Releasing this " + fish.species.name + " " + strength + " boosts " +
    GENE_LABELS[gene] + " gene in " + spot.name;
  if (fish.rarity.name === "Mutant") line += " · MUTANT traits enter the bloodline!";
  else if (rare) line += " · carries " + rare + " (release-only)";
  return line;
}
function releaseReefPoints(fish) {
  let pts = Math.round(6 + fish.kg * 0.5 + geneCountOf(fish.genome) * 4);
  if (fish.rarity.name === "Epic") pts = Math.round(pts * 1.4);
  if (fish.rarity.name === "Legendary") pts = Math.round(pts * 1.7);
  if (fish.rarity.name === "Mutant") pts *= 2;
  return pts;
}
function coinConsolationForRelease(fish) {
  return Math.round(fishCoinValue(fish) * 0.22);
}
function reefReactsBeforeAfter(before, after) {
  return {
    coralBefore: coralBloomCountForLevel(before.level, before.gen),
    coralAfter: coralBloomCountForLevel(after.level, after.gen),
    levelBefore: before.level, levelAfter: after.level,
    bloodBefore: Math.round(before.blood * 100), bloodAfter: Math.round(after.blood * 100),
    leveledUp: after.level > before.level,
  };
}
function directReleaseFeedback(fish, spot, points, gen) {
  return "YOUR " + fish.species.name.toUpperCase() + " GREW " + spot.name.toUpperCase() +
    " +" + points + " · traits inherited Gen " + gen;
}
function evolutionTransformationScene(spot, reefState) {
  return {
    banner: spot.name.toUpperCase() + " EVOLVED! GEN " + reefState.gen,
    sub: reefLightingForGeneration(reefState.gen) + " · new coral blooms · fish school bursts · your releases did this",
    coral: coralBloomCountForLevel(reefState.level, reefState.gen),
  };
}
function keepVsReleaseAdvice(fish) {
  if (fish.rarity.name === "Mutant") return "RELEASE — mutant bloodline is priceless";
  if (quadGeneCheck(fish.genome)) return "RELEASE — quad-gene seed for the reef";
  if (fishCoinValue(fish) > 900) return "KEEP pays big · RELEASE grows bloodline";
  return "RELEASE grows the reef · KEEP sells now";
}
