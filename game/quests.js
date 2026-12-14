// REEFKEEPER quests.js — 24 varied quests, daily evolution goals, collection milestones, onboarding steps
// questCatalogueTwentyFour, dailyGoalsEvolutionMutants, collectionMilestones,
// onboardingOneSystemAtATime, questProgressCheck, masteryQuestReward
"use strict";
const QUEST_DEFS = [
  ["Raise reef level", "reefLevel", 1], ["Catch a quad-gene", "quadGene", 1],
  ["Release a mutant", "releaseMutant", 1], ["Weak-point win", "weakPoint", 3],
  ["Perfect Hook x3", "perfectHook", 3], ["Release 5 fish", "releases", 5],
  ["Evolve a generation", "generations", 1], ["Catch in every zone", "zones", 4],
  ["Breed a mutant", "mutantsBred", 1], ["Guardian variant", "guardians", 1],
  ["Bloodline past 60%", "bloodline", 60], ["Species chart 50%", "chart", 50],
  ["Keep a Legendary", "legendary", 1], ["Release an Epic", "releaseEpic", 1],
  ["Max a gene bar", "geneMax", 1], ["Day worth 1000", "dayWorth", 1000],
  ["Fish 3 reefs", "reefsFished", 3], ["Upgrade your rod", "rodTier", 2],
  ["Journal 30 species", "journal", 30], ["Evolved Guardian", "evolvedGuardian", 1],
  ["Perfect bloodline 70%", "bloodline", 70], ["Mutants collected 6", "mutantsBred", 6],
  ["Reef Lv5", "reefLevel", 5], ["Complete gene set", "geneSet", 4],
];
function questCatalogueTwentyFour() {
  return QUEST_DEFS.map((q, i) => ({ id: i, label: q[0], stat: q[1], target: q[2], reward: 60 + i * 15 }));
}
const QUESTS = questCatalogueTwentyFour();
function dailyGoalsEvolutionMutants(day) {
  const pool = [QUESTS[0], QUESTS[2], QUESTS[6], QUESTS[8], QUESTS[10], QUESTS[13], QUESTS[19], QUESTS[21]];
  return [pool[day % pool.length], pool[(day + 3) % pool.length], pool[(day + 5) % pool.length], QUESTS[3]];
}
function collectionMilestones(caughtCount) {
  return [12, 24, 36, 48, 60, 72].map(m => ({ milestone: m, done: caughtCount >= m }));
}
const ONBOARDING_STEPS = [
  "STEP 1/5 · SPACE cast into a depth zone",
  "STEP 2/5 · SPACE on the bite — Perfect Hook window!",
  "STEP 3/5 · RELEASE fish — genes evolve the reef!",
  "STEP 4/5 · Watch your bloodlines shape each reef",
  "STEP 5/5 · Face the Evolved Guardian of your reef",
];
function onboardingOneSystemAtATime(step) {
  return ONBOARDING_STEPS[Math.min(step, ONBOARDING_STEPS.length - 1)];
}
function questProgressCheck(quest, stats) {
  return (stats[quest.stat] || 0) >= quest.target;
}
function masteryQuestReward(quest) { return quest.reward + " coins + reef pride"; }
