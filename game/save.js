// REEFKEEPER save.js — export code save, deterministic seeded rng, day advance evolves all reefs
// seededRngMulberry, exportSaveCode, importSaveCode, advanceDayEvolvesAllReefs,
// newReefStateSeeded, deterministicPresetState
"use strict";
function seededRngMulberry(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function newReefStateSeeded(spot, index, rng) {
  const population = [];
  for (let i = 0; i < 24; i++) population.push(seedGenome(rng, spot.trait));
  const avg = populationAverages(population);
  return {
    name: spot.name, gen: [8, 2, 5, 4, 6, 3, 7, 8][index], level: [3, 3, 2, 3, 2, 3, 2, 3][index],
    points: [186, 150, 120, 170, 135, 160, 140, 175][index],
    blood: 0.63 + index * 0.01, releases: 9 + index, population,
    avgSize: avg.size,
  };
}
function advanceDayEvolvesAllReefs(state, rng) {
  state.day++;
  const gensBefore = state.reefs.map(r => r.gen);
  for (const reef of state.reefs) {
    reef.population = evolvePopulationOneGeneration(reef.population, rng);
    reef.gen++;
    const avg = populationAverages(reef.population);
    reef.blood = Math.min(0.97, avg.blood + 0.08);
    reef.avgSize = avg.size;
  }
  state.dayWorth = 0;
  return { gensBefore, gensAfter: state.reefs.map(r => r.gen) };
}
function exportSaveCode(state) {
  const slim = {
    day: state.day, coins: state.coins, caught: state.caughtCount,
    released: state.releasedCount, mutants: state.mutantsBred,
    gens: state.reefs.map(r => r.gen), levels: state.reefs.map(r => r.level),
  };
  return "REEF7-" + btoa(JSON.stringify(slim)).replace(/=/g, "");
}
function importSaveCode(code) {
  if (!code || code.indexOf("REEF7-") !== 0) return null;
  try { return JSON.parse(atob(code.slice(6))); } catch (e) { return null; }
}
function deterministicPresetState() { return 20261214; }
