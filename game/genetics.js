// REEFKEEPER genetics.js — living genomes, GA selection crossover mutation, mutants bred by releases
// genomeOfReleasedFish, crossoverGenomes, mutateGenome, selectionReplaceWeakest,
// evolvePopulationOneGeneration, traitInheritanceOnRelease, mutantBredByReleasesCheck,
// geneColorLanguage, releaseOnlyRareGene, familyTreeOfBloodline
"use strict";
const GENE_COLORS = { size: "#2ee6a8", prism: "#ff4fd8", fight: "#ff8a3d", blood: "#ff4757" };
const GENE_LABELS = { size: "SIZE", prism: "PRISM", fight: "FIGHT", blood: "BLOOD" };
function geneColorLanguage(gene) { return GENE_COLORS[gene]; }
function seedGenome(rng, bias) {
  return {
    size: 1.02 + rng() * 0.58 + (bias === "size" ? 0.18 : 0),
    prism: rng() * 0.9 + (bias === "prism" ? 0.22 : 0),
    fight: 0.98 + rng() * 0.55 + (bias === "fight" ? 0.18 : 0),
    blood: rng() * 0.85 + (bias === "blood" ? 0.22 : 0),
    rareGene: null,
  };
}
function crossoverGenomes(a, b, rng) {
  const pick = (x, y) => (rng() < 0.5 ? x : y);
  return {
    size: (a.size + b.size) / 2 + (rng() - 0.5) * 0.08,
    prism: pick(a.prism, b.prism) + (rng() - 0.5) * 0.06,
    fight: (a.fight + b.fight) / 2 + (rng() - 0.5) * 0.08,
    blood: Math.max(a.blood, b.blood) * 0.92 + rng() * 0.08,
    rareGene: a.rareGene || b.rareGene || null,
  };
}
function mutateGenome(genome, rng) {
  const g = Object.assign({}, genome);
  if (rng() < 0.22) g.size *= 1.06;
  if (rng() < 0.18) g.prism = Math.min(1.2, g.prism + 0.09);
  if (rng() < 0.18) g.fight *= 1.05;
  if (rng() < 0.14) g.blood = Math.min(1, g.blood + 0.07);
  if (rng() < 0.05 && !g.rareGene) g.rareGene = "AURORA PRISM";
  return g;
}
function genomeFitness(genome) {
  return genome.size + genome.prism + genome.fight + genome.blood * 1.4;
}
function selectionReplaceWeakest(population, child) {
  let weakest = 0;
  for (let i = 1; i < population.length; i++) {
    if (genomeFitness(population[i]) < genomeFitness(population[weakest])) weakest = i;
  }
  if (genomeFitness(child) > genomeFitness(population[weakest])) population[weakest] = child;
  return population;
}
function evolvePopulationOneGeneration(population, rng) {
  const next = [];
  for (let i = 0; i < population.length; i++) {
    const a = population[Math.floor(rng() * population.length)];
    const b = population[Math.floor(rng() * population.length)];
    next.push(mutateGenome(crossoverGenomes(a, b, rng), rng));
  }
  // elitism: the single fittest genome always survives
  let best = population[0];
  for (const g of population) if (genomeFitness(g) > genomeFitness(best)) best = g;
  next[0] = best;
  return next;
}
function populationAverages(population) {
  const avg = { size: 0, prism: 0, fight: 0, blood: 0 };
  for (const g of population) { avg.size += g.size; avg.prism += g.prism; avg.fight += g.fight; avg.blood += g.blood; }
  for (const k in avg) avg[k] /= population.length;
  return avg;
}
function traitInheritanceOnRelease(population, releasedGenome, rng) {
  const mate = population[Math.floor(rng() * population.length)];
  const child = mutateGenome(crossoverGenomes(releasedGenome, mate, rng), rng);
  selectionReplaceWeakest(population, child);
  return child;
}
function mutantBredByReleasesCheck(genome, reefState) {
  return genome.blood > 0.62 && genome.prism > 0.6 && reefState.releases >= 8;
}
function releaseOnlyRareGene(genome) {
  return genome.rareGene || (genome.prism > 0.85 ? "AURORA PRISM" : null);
}
function strongestGeneOf(genome) {
  const entries = [["size", genome.size - 0.8], ["prism", genome.prism], ["fight", genome.fight - 0.8], ["blood", genome.blood]];
  entries.sort((a, b) => b[1] - a[1]);
  return entries[0][0];
}
function familyTreeOfBloodline(species, gen) {
  return species.family + " bloodline · Gen " + gen + " · " + species.silhouette;
}
function spawnOffspringGenome(population, rng) {
  const a = population[Math.floor(rng() * population.length)];
  const b = population[Math.floor(rng() * population.length)];
  return mutateGenome(crossoverGenomes(a, b, rng), rng);
}
