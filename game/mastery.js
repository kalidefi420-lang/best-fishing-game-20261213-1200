// REEFKEEPER mastery.js — gene sets, max reefs, guardian variants, perfect bloodline, records
// masteryPanelGoals, masteryPercent, perfectBloodlineProgress, recordsBestOfDay,
// geneSetCompletion, guardianVariantMastery, mutantCollectionMastery
"use strict";
function geneSetCompletion(genomeAverages) {
  let n = 0;
  if (genomeAverages.size > 1.1) n++;
  if (genomeAverages.prism > 0.42) n++;
  if (genomeAverages.fight > 1.08) n++;
  if (genomeAverages.blood > 0.48) n++;
  return n;
}
function perfectBloodlineProgress(reefStates) {
  let best = 0;
  for (const r of reefStates) best = Math.max(best, r.blood);
  return Math.round(best * 100);
}
function masteryPanelGoals(state) {
  const avg = populationAverages(state.reefs[state.reefIndex].population);
  const maxLevel = Math.max.apply(null, state.reefs.map(r => r.level));
  return [
    { label: "Complete gene set", value: geneSetCompletion(avg) + " / 4", frac: geneSetCompletion(avg) / 4 },
    { label: "Max-level reef (Lv10)", value: "Lv" + maxLevel + " / 10", frac: maxLevel / 10 },
    { label: "Guardian variants", value: state.guardiansDefeated.length + " / 6", frac: state.guardiansDefeated.length / 6 },
    { label: "Mutants collected", value: state.mutantsBred + " / 12", frac: Math.min(1, state.mutantsBred / 12) },
    { label: "Perfect bloodline", value: perfectBloodlineProgress(state.reefs) + "%", frac: perfectBloodlineProgress(state.reefs) / 100 },
  ];
}
function masteryPercent(state) {
  const goals = masteryPanelGoals(state);
  let sum = 0;
  for (const g of goals) sum += g.frac;
  return Math.round((sum / goals.length) * 100);
}
function recordsBestOfDay(state) {
  return {
    bestFish: state.records.bestFish, bestKg: state.records.bestKg,
    bestDayCoins: state.records.bestDayCoins,
    mutantsBred: state.mutantsBred, perfectHooks: state.stats.perfectHook,
  };
}
function guardianVariantMastery(state) { return state.guardiansDefeated.length + " / 6"; }
function mutantCollectionMastery(state) { return state.mutantsBred + " / 12"; }
