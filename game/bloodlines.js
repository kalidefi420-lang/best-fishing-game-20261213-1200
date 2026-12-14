// REEFKEEPER bloodlines.js — Your Bloodlines influence log, cause to effect, personal reef history
// bloodlineInfluenceLog, recordReleaseInfluence, recordEvolutionInfluence,
// bloodlineCauseEffectLine, yourReleasesDidThis, shapedReefHighlight
"use strict";
function bloodlineInfluenceLog() {
  return [
    "Gen 6 · Your Golden Kelpdart seeded PRISM in Coral Gardens",
    "Gen 7 · Your Ancient Bellringer raised blood to 46%",
    "Gen 8 · Your MUTANT Prismfin woke the evolved Guardian",
    "Gen 8 · Coral Gardens now breeds larger EPICS because of you",
  ];
}
function recordReleaseInfluence(log, fish, spot, gen) {
  const gene = GENE_LABELS[strongestGeneOf(fish.genome)];
  log.push("Gen " + gen + " · Your " + fish.species.name + " seeded " + gene + " in " + spot.name);
  return log.slice(-6);
}
function recordEvolutionInfluence(log, spot, gen) {
  log.push("Gen " + gen + " · " + spot.name + " evolved because of your releases");
  return log.slice(-6);
}
function bloodlineCauseEffectLine(entry) { return "• " + entry; }
function yourReleasesDidThis(mutantsBred) {
  return "MUTANTS BRED: " + mutantsBred + " · your releases did this";
}
function shapedReefHighlight(reefState) {
  return reefState.releases >= 10 ? "★ SHAPED BY YOU" : "";
}
function bloodlinePrideScore(reefStates) {
  let score = 0;
  for (const r of reefStates) score += r.releases * 2 + r.gen + r.level * 3;
  return score;
}
