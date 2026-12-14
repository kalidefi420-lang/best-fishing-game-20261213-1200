// REEFKEEPER main.js — game loop, cast hook reel choice, scenes, deterministic test hooks
// newGameStatePreset, spawnFishFromReefPopulation, castIntoDepthZone, hookPerfectWindow,
// fightFishWithWeakPoints, keepFishForCoins, releaseFishGrowReef, nextDayAllReefsEvolve,
// guardianBossFightStart, renderCoverHeroMoment, renderAtlasBloodlines, renderKeepRelease,
// renderEvolvedGuardian, renderGameToText, advanceTimeDeterministic
"use strict";
const W = 1280, H = 720;
let canvas, ctx, rng;
let state;

function heroMutantFish() {
  const species = ALL_SPECIES[0]; // Primal Prismfin
  return {
    species, rarity: RARITY_TIERS[4], kg: 39.8,
    genome: { size: 1.52, prism: 0.94, fight: 1.44, blood: 0.88, rareGene: "AURORA PRISM" },
    style: "PHASE-DART",
  };
}
function newGameStatePreset() {
  rng = seededRngMulberry(deterministicPresetState());
  const reefs = REEF_SPOTS.map((spot, i) => newReefStateSeeded(spot, i, rng));
  const caught = new Set();
  for (let i = 0; i < 41; i++) caught.add((i * 7) % 72);
  return {
    screen: "cover", mode: "fight", day: 3, coins: 640, reefIndex: 0, zone: 1,
    rodTier: 4, baitIndex: 13, reefs, caughtIds: caught, caughtCount: 24,
    releasedCount: 15, mutantsBred: 10, dayWorth: 1340, onboardingStep: 2,
    guardiansDefeated: ["VEXA", "ORO"], log: bloodlineInfluenceLog(),
    stats: { perfectHook: 6, weakPoint: 8, quadGene: 2, releaseMutant: 3, releases: 15,
      generations: 8, zones: 4, mutantsBred: 10, guardians: 2, bloodline: 71, chart: 57,
      legendary: 1, releaseEpic: 2, geneMax: 1, dayWorth: 1340, reefsFished: 5,
      rodTier: 5, journal: 41, evolvedGuardian: 1, geneSet: 4, reefLevel: 3 },
    records: { bestFish: "Primal Prismfin", bestKg: 38.2, bestDayCoins: 1340 },
    currentFish: heroMutantFish(), perfectHook: true,
    fight: { tension: 0.52, stamina: 0.62, style: "PHASE-DART", tick: 90, weakFlash: 0, guardian: null },
    banner: "PERFECT HOOK! MUTANT FISH!",
    bannerSub: "CORAL GARDENS EVOLVED! GEN 8 — your releases did this",
    feedback: "", freezeMs: 0, trauma: 0, particles: [], biteAgeMs: 0, waitMs: 0,
    lastReaction: null, soundOn: false, tick: 0,
  };
}
function currentReef() { return state.reefs[state.reefIndex]; }
function currentSpot() { return REEF_SPOTS[state.reefIndex]; }
function currentRod() { return RODS[state.rodTier]; }

function spawnFishFromReefPopulation() {
  const reef = currentReef(), spot = currentSpot();
  const pool = ALL_SPECIES.filter(s => s.zone === state.zone);
  const species = pool[Math.floor(rng() * pool.length)] || ALL_SPECIES[0];
  const chances = rarityChancesForReef(reef, spot);
  let rarity = rarityTierForRoll(rng(), chances.epic * 0.35 + BAITS[state.baitIndex].rarityBias);
  const genome = spawnOffspringGenome(reef.population, rng);
  if (mutantBredByReleasesCheck(genome, reef) && rng() < 0.3) rarity = RARITY_TIERS[4];
  const kg = Math.round(species.baseKg * genome.size * (0.7 + rng() * 0.9) * rarity.stamina * 10) / 10;
  const fish = { species, rarity, genome, kg };
  fish.style = fightStyleByGeneAndDepth(fish, state.zone);
  return fish;
}
function castIntoDepthZone() {
  state.mode = "wait"; state.waitMs = 700 + rng() * 1400; state.biteAgeMs = 0;
  state.feedback = "Cast into " + DEPTH_ZONES[state.zone].name + " · " + depthZoneChoiceMatters(state.zone);
  splashParticles(430, 300, 14);
}
function hookPerfectWindow() {
  state.currentFish = spawnFishFromReefPopulation();
  state.perfectHook = perfectHookWindowCheck(state.biteAgeMs);
  if (state.perfectHook) {
    state.stats.perfectHook++; state.trauma = Math.min(1, state.trauma + 0.45);
    state.freezeMs = 110; splashParticles(560, 330, 30); beep(880);
  }
  state.mode = "fight"; state.screen = "cover";
  state.fight = { tension: 0.5, stamina: 1, style: state.currentFish.style, tick: 0, weakFlash: 0, guardian: null };
  state.banner = freezeFrameCelebrationTier(state.currentFish, state.perfectHook);
  state.bannerSub = state.currentFish.species.name + " · " + state.fight.style + " · " + weakPointDirectionForTick(0);
}
function splashParticles(x, y, n) {
  for (let i = 0; i < n; i++) {
    state.particles.push({ x, y, vx: (rng() - 0.5) * 7, vy: -2 - rng() * 5, life: 42 + rng() * 30 });
  }
}
function beep(freq) {
  if (!state.soundOn || typeof AudioContext === "undefined") return;
  try {
    const ac = beep.ctx || (beep.ctx = new AudioContext());
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = freq * (0.95 + rng() * 0.1); o.type = "sine";
    g.gain.value = 0.06; o.connect(g); g.connect(ac.destination);
    o.start(); o.stop(ac.currentTime + 0.14);
  } catch (e) { /* sound is optional juice */ }
}
function catchCurrentFish() {
  const fish = state.currentFish;
  state.caughtCount++; state.caughtIds.add(fish.species.id);
  state.stats.chart = Math.round(state.caughtIds.size / 72 * 100);
  state.stats.journal = state.caughtIds.size;
  if (quadGeneCheck(fish.genome)) state.stats.quadGene++;
  if (fish.rarity.name === "Legendary") state.stats.legendary++;
  if (fish.kg > state.records.bestKg) { state.records.bestKg = fish.kg; state.records.bestFish = fish.species.name; }
  state.trauma = Math.min(1, state.trauma + 0.55); state.freezeMs = 90;
  splashParticles(560, 340, 36); beep(660);
  if (state.fight.guardian) { defeatGuardian(); return; }
  state.mode = "choice"; state.screen = "consequence";
}
function defeatGuardian() {
  const g = state.fight.guardian;
  if (!state.guardiansDefeated.includes(g.baseName)) state.guardiansDefeated.push(g.baseName);
  state.stats.guardians = state.guardiansDefeated.length;
  if (g.evolved) state.stats.evolvedGuardian++;
  state.coins += g.coins; state.dayWorth += g.coins;
  state.banner = g.name + " DEFEATED!";
  state.bannerSub = guardianReefTiedReward(g, currentSpot()) + " · +" + g.coins + " coins";
  state.mode = "idle"; state.screen = "boss";
}
function keepFishForCoins() {
  const fish = state.currentFish;
  const reward = fishRewardBreakdown(fish, state.perfectHook);
  state.coins += reward.total; state.dayWorth += reward.total;
  state.records.bestDayCoins = Math.max(state.records.bestDayCoins, state.dayWorth);
  state.feedback = "KEPT " + fish.species.name + " +" + reward.total + " coins · genes leave the reef";
  state.mode = "idle"; state.screen = "cover";
  state.banner = "KEPT! +" + reward.total + " COINS";
  state.bannerSub = "base " + reward.base + " · gene +" + reward.geneBonus + " · perfect +" + reward.perfectBonus;
}
function releaseFishGrowReef() {
  const fish = state.currentFish, reef = currentReef(), spot = currentSpot();
  const before = { level: reef.level, gen: reef.gen, blood: reef.blood };
  const points = releaseReefPoints(fish);
  const consolation = coinConsolationForRelease(fish);
  traitInheritanceOnRelease(reef.population, fish.genome, rng);
  reef.points += points; reef.releases++; state.releasedCount++; state.stats.releases++;
  reef.level = reefLevelFromPoints(reef.points);
  const avg = populationAverages(reef.population);
  reef.blood = Math.min(0.97, avg.blood + 0.1); reef.avgSize = avg.size;
  if (fish.rarity.name === "Mutant") { state.mutantsBred++; state.stats.mutantsBred = state.mutantsBred; state.stats.releaseMutant++; }
  if (fish.rarity.name === "Epic") state.stats.releaseEpic++;
  state.coins += consolation; state.dayWorth += consolation;
  state.lastReaction = reefReactsBeforeAfter(before, reef);
  state.log = recordReleaseInfluence(state.log, fish, spot, reef.gen);
  state.feedback = directReleaseFeedback(fish, spot, points, reef.gen);
  state.banner = state.lastReaction.leveledUp ? spot.name.toUpperCase() + " LEVELED UP! Lv" + reef.level : "RELEASED — REEF GROWS!";
  state.bannerSub = state.feedback;
  state.trauma = Math.min(1, state.trauma + 0.35); splashParticles(560, 420, 34); beep(990);
  state.mode = "idle"; state.screen = "cover";
  return state.lastReaction;
}
function nextDayAllReefsEvolve() {
  const result = advanceDayEvolvesAllReefs(state, rng);
  state.stats.generations++;
  state.log = recordEvolutionInfluence(state.log, currentSpot(), currentReef().gen);
  const scene = evolutionTransformationScene(currentSpot(), currentReef());
  state.banner = scene.banner; state.bannerSub = scene.sub;
  state.feedback = "All 8 reefs evolved a generation · big fish in " + bigFishZoneToday(state.day);
  state.screen = "cover"; state.mode = "idle";
  splashParticles(500, 380, 44);
  return result;
}
function guardianBossFightStart() {
  const guardian = GUARDIANS[state.reefIndex % GUARDIANS.length];
  const variant = evolvedGuardianVariant(guardian, currentReef());
  variant.baseName = guardian.name.split(" ")[0];
  state.currentFish = {
    species: { name: variant.name, family: "Guardian", hue: guardian.hue, zone: state.zone,
      fight: guardian.style, bait: "Guardian Chum", baseKg: 30, silhouette: "legendary-crest", id: 71 },
    rarity: RARITY_TIERS[3], kg: 34.5,
    genome: { size: 1.55, prism: 0.8, fight: 1.5, blood: 0.9, rareGene: "AURORA PRISM" },
    style: guardian.style,
  };
  state.fight = { tension: 0.58, stamina: 0.72, style: guardian.style, tick: 130, weakFlash: 0, guardian: variant };
  state.mode = "fight"; state.screen = "boss"; state.perfectHook = false;
  return variant;
}
function updateGame(dtMs) {
  state.tick++;
  if (state.trauma > 0) state.trauma = Math.max(0, state.trauma - dtMs / 900);
  for (const p of state.particles) { p.x += p.vx; p.y += p.vy; p.vy += 0.22; p.life--; }
  state.particles = state.particles.filter(p => p.life > 0);
  if (state.freezeMs > 0) { state.freezeMs -= dtMs; return; }
  if (state.mode === "wait") {
    state.waitMs -= dtMs;
    if (state.waitMs <= 0) { state.mode = "bite"; state.biteAgeMs = 0; state.feedback = "BITE! SPACE now for Perfect Hook!"; }
  } else if (state.mode === "bite") {
    state.biteAgeMs += dtMs;
    if (state.biteAgeMs > 1600) { state.mode = "idle"; state.feedback = "It slipped away… cast again"; }
  } else if (state.mode === "fight") {
    state.fight.tick++;
    const result = applyReelPull(state.fight, state.holding, currentRod(), state.fight.tick);
    if (result.snapped) {
      state.mode = "idle"; state.screen = "cover";
      state.banner = "LINE SNAPPED!"; state.bannerSub = "Upgrade your rod · watch the red zone";
      state.trauma = 0.7;
    } else if (result.caught) catchCurrentFish();
  }
}
function handleKey(key) {
  if (key === " ") {
    if (state.mode === "idle") castIntoDepthZone();
    else if (state.mode === "bite") hookPerfectWindow();
  } else if (key === "ArrowUp") state.zone = Math.max(0, state.zone - 1);
  else if (key === "ArrowDown") state.zone = Math.min(3, state.zone + 1);
  else if (key === "ArrowLeft" || key === "ArrowRight") {
    const want = weakPointDirectionForTick(state.fight.tick);
    const correct = (key === "ArrowLeft" && want.indexOf("LEFT") >= 0) ||
      (key === "ArrowRight" && want.indexOf("RIGHT") >= 0);
    if (state.mode === "fight" && correct) {
      state.fight.weakFlash = 26; state.stats.weakPoint++; splashParticles(620, 330, 12); beep(740);
    } else if (state.mode === "fight") state.fight.tension = Math.min(1.02, state.fight.tension + 0.09);
  }
  else if (key === "a" || key === "A") { state.reefIndex = (state.reefIndex + 7) % 8; }
  else if (key === "d" || key === "D") { state.reefIndex = (state.reefIndex + 1) % 8; }
  else if ((key === "k" || key === "K") && state.mode === "choice") keepFishForCoins();
  else if ((key === "r" || key === "R") && state.mode === "choice") releaseFishGrowReef();
  else if (key === "m" || key === "M") state.screen = "atlas";
  else if (key === "g" || key === "G") guardianBossFightStart();
  else if (key === "n" || key === "N") nextDayAllReefsEvolve();
  else if (key === "u" || key === "U") state.feedback = upgradeRodMeaningful(state);
  else if (key === "b" || key === "B") { state.baitIndex = (state.baitIndex + 1) % 16; state.feedback = "Bait: " + BAITS[state.baitIndex].name; }
  else if (key === "j" || key === "J") state.screen = "journal";
  else if (key === "s" || key === "S") state.soundOn = !state.soundOn;
  else if (key === "Escape") state.screen = "cover";
  render();
}

// ---------- scenes ----------
function drawParticles() {
  ctx.save(); ctx.fillStyle = "rgba(235,252,255,0.92)";
  for (const p of state.particles) { ctx.beginPath(); ctx.arc(p.x, p.y, 3.4, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}
function renderCoverHeroMoment() {
  drawReefBackdropGodRays(ctx, W, H, "dawn");
  drawReefFloor(ctx, W, H, coralBloomCountForLevel(currentReef().level, currentReef().gen));
  drawFishingLine(ctx, 205, 106, 752, 322);
  drawHeroFishIllustrated(ctx, state.currentFish, 495, 348, 590, { tilt: -0.05 });
  drawSplashBurst(ctx, 770, 430, 1.15);
  drawParticles();
  drawHeadlineBand(ctx, W, "RELEASED FISH GROW THE REEF");
  drawTopStrip(ctx, W, state);
  drawOneFocalBanner(ctx, 66, 118, 680, state.banner, state.bannerSub);
  // species chart panel
  drawCreamPanel(ctx, 940, 118, 312, 262);
  ctx.fillStyle = "#12303f"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.font = font(900, 29); ctx.fillText("SPECIES CHART", 1096, 146);
  ctx.textAlign = "left"; ctx.fillStyle = "#e63946"; ctx.font = font(900, 56);
  ctx.fillText(state.stats.chart + "%", 962, 196);
  ctx.fillStyle = "#12303f"; ctx.font = font(900, 44);
  ctx.fillText(state.caughtIds.size + " / 72", 1096, 196);
  ctx.fillStyle = "rgba(18,48,63,0.16)"; roundRect(ctx, 962, 228, 268, 18, 9); ctx.fill();
  ctx.fillStyle = "#0a7d8c"; roundRect(ctx, 962, 228, 268 * state.caughtIds.size / 72, 18, 9); ctx.fill();
  drawSpeciesDotChart(ctx, 976, 264, state.caughtIds);
  const today = dailyGoalsEvolutionMutants(state.day).map(q => ({
    label: q.label, done: questProgressCheck(q, state.stats),
  }));
  drawTodayChecklist(ctx, 940, 392, 312, today);
  // name plate + gene identity
  drawDarkPanel(ctx, 86, 486, 716, 84);
  ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const title = state.currentFish.species.name.toUpperCase() + "  " + state.currentFish.kg.toFixed(1) + "kg";
  ctx.font = font(900, fitTextSize(ctx, title, 680, 42, 900));
  ctx.fillText(title, 444, 514);
  ctx.fillStyle = "#ffd60a";
  const geneLine = "MUTANT · GIANT GENE · PRISM GENE · FIERCE GENE · RARE BLOODLINE";
  ctx.font = font(900, fitTextSize(ctx, geneLine, 684, 21, 900));
  ctx.fillText(geneLine, 444, 550);
  drawTensionStaminaBars(ctx, 86, 580, 716, state.fight.tension, state.fight.stamina,
    state.fight.style + " · " + weakPointDirectionForTick(state.fight.tick), currentRod());
  drawFooterCountsDeemphasised(ctx, W, H);
  premiumColorGradeVignette(ctx, W, H);
}
function renderAtlasBloodlines() {
  drawReefBackdropGodRays(ctx, W, H, "dawn");
  drawReefFloor(ctx, W, H, 46);
  drawHeadlineBand(ctx, W, "REEF ATLAS — YOUR BLOODLINES");
  ctx.fillStyle = "#ffffff"; ctx.font = font(900, 34); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("72 SPECIES · 8 REEFS · 24 QUESTS · 6 GUARDIANS", W / 2, 92);
  REEF_SPOTS.forEach((spot, i) => {
    const reef = state.reefs[i];
    const x = 28 + (i % 4) * 314, y = 122 + Math.floor(i / 4) * 178;
    drawCreamPanel(ctx, x, y, 296, 162);
    ctx.fillStyle = "#12303f"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.font = font(900, fitTextSize(ctx, spot.name.toUpperCase(), 262, 27, 900));
    ctx.fillText(spot.name.toUpperCase(), x + 16, y + 28);
    const mini = { species: ALL_SPECIES[i * 6], rarity: RARITY_TIERS[2],
      genome: { size: 1.3, prism: 0.7, fight: 1.3, blood: reef.blood } };
    drawHeroFishIllustrated(ctx, mini, x + 80, y + 84, 100, { tilt: 0 });
    ctx.fillStyle = "#e63946"; ctx.font = font(900, 27);
    ctx.fillText("Gen " + reef.gen + " · Lv" + reef.level, x + 132, y + 82);
    const chances = rarityChancesForReef(reef, spot);
    ctx.fillStyle = "#0a7d8c";
    ctx.font = font(900, fitTextSize(ctx, spot.headline, 262, 18, 900));
    ctx.fillText(spot.headline, x + 16, y + 124);
    ctx.fillStyle = "#12303f";
    const statLine = "size x" + reef.avgSize.toFixed(2) + " · blood " + Math.round(reef.blood * 100) + "% · EPIC " + chances.epic + "%";
    ctx.font = font(700, fitTextSize(ctx, statLine, 262, 19, 700));
    ctx.fillText(statLine, x + 16, y + 146);
  });
  drawCreamPanel(ctx, 28, 488, 760, 182);
  ctx.fillStyle = "#12303f"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
  ctx.font = font(900, 29); ctx.fillText("YOUR BLOODLINES — INFLUENCE LOG", 48, 518);
  state.log.slice(-4).forEach((entry, i) => {
    ctx.font = font(700, fitTextSize(ctx, bloodlineCauseEffectLine(entry), 716, 22, 700));
    ctx.fillText(bloodlineCauseEffectLine(entry), 48, 554 + i * 29);
  });
  drawMasteryPanel(ctx, state, 812, 488, 440);
  drawFooterCountsDeemphasised(ctx, W, H);
  premiumColorGradeVignette(ctx, W, H);
}
function renderKeepRelease() {
  const fish = state.currentFish, spot = currentSpot(), reef = currentReef();
  drawReefBackdropGodRays(ctx, W, H, "dawn");
  drawReefFloor(ctx, W, H, coralBloomCountForLevel(reef.level, reef.gen));
  drawHeroFishIllustrated(ctx, fish, 640, 292, 660, { tilt: -0.03 });
  drawSplashBurst(ctx, 930, 392, 1.1);
  drawHeadlineBand(ctx, W, "KEEP OR RELEASE?");
  drawDarkPanel(ctx, 240, 448, 800, 104);
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  const title = fish.species.name.toUpperCase() + "  " + fish.kg.toFixed(1) + "kg";
  ctx.font = font(900, fitTextSize(ctx, title, 760, 40, 900));
  ctx.fillText(title, 640, 478);
  ctx.fillStyle = "#ffd60a";
  const impact = predictedReleaseImpact(fish, spot);
  ctx.font = font(800, fitTextSize(ctx, impact, 760, 22, 800));
  ctx.fillText(impact, 640, 512);
  drawGeneBarsClean(ctx, fish.genome, 272, 538, 736);
  const keepValue = fishRewardBreakdown(fish, state.perfectHook).total;
  const pts = releaseReefPoints(fish), consolation = coinConsolationForRelease(fish);
  const reaction = state.lastReaction || reefReactsBeforeAfter(
    { level: reef.level, gen: reef.gen, blood: reef.blood },
    { level: reefLevelFromPoints(reef.points + pts), gen: reef.gen + 1, blood: Math.min(0.97, reef.blood + 0.02) });
  drawCreamPanel(ctx, 86, 568, 520, 102);
  ctx.fillStyle = "#0a7d62"; ctx.font = font(900, 38);
  ctx.fillText("KEEP  +" + keepValue + " COINS", 346, 602);
  ctx.fillStyle = "#12303f"; ctx.font = font(700, 23);
  ctx.fillText("sell now · genes leave the reef", 346, 640);
  drawDarkPanel(ctx, 640, 568, 554, 102);
  ctx.fillStyle = "#ffd60a"; ctx.font = font(900, 36);
  ctx.fillText("RELEASE  +" + pts + " REEF · +" + consolation + "c", 917, 600);
  ctx.fillStyle = "#ffffff"; ctx.font = font(900, 25);
  ctx.fillText("REEF REACTS  coral " + reaction.coralBefore + " → " + reaction.coralAfter +
    "   Lv" + reaction.levelBefore + " → Lv" + reaction.levelAfter, 917, 638);
  drawFooterCountsDeemphasised(ctx, W, H);
  premiumColorGradeVignette(ctx, W, H);
}
function renderEvolvedGuardian() {
  const guardian = GUARDIANS[0];
  const variant = state.fight.guardian || evolvedGuardianVariant(guardian, currentReef());
  drawReefBackdropGodRays(ctx, W, H, "abyss");
  drawReefFloor(ctx, W, H, 60);
  drawFishingLine(ctx, 190, 106, 690, 320);
  const gFish = state.screen === "boss" && state.fight.guardian ? state.currentFish : {
    species: { name: variant.name, family: "Guardian", hue: guardian.hue, zone: 1, fight: guardian.style,
      bait: "Guardian Chum", baseKg: 30, silhouette: "legendary-crest", id: 71 },
    rarity: RARITY_TIERS[4], kg: 34.5,
    genome: { size: 1.55, prism: 0.8, fight: 1.5, blood: 0.9, rareGene: "AURORA PRISM" },
  };
  drawHeroFishIllustrated(ctx, gFish, 450, 362, 580, { tilt: -0.04, aura: true });
  drawSplashBurst(ctx, 720, 450, 1.2);
  drawHeadlineBand(ctx, W, "EVOLVED GUARDIAN FIGHT");
  drawOneFocalBanner(ctx, 86, 82, 716, variant.name,
    guardian.pattern + " · PHASE II · " + variant.prestige);
  drawRecordsPanel(ctx, state, 830, 118, 420);
  drawMasteryPanel(ctx, state, 830, 282, 420);
  drawDarkPanel(ctx, 86, 492, 716, 48);
  ctx.fillStyle = "#ffd60a"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const rewardLine = guardianReefTiedReward(guardian, currentSpot()) + " · " + variant.coins + " coins";
  ctx.font = font(900, fitTextSize(ctx, rewardLine, 684, 27, 900));
  ctx.fillText(rewardLine, 444, 517);
  drawTensionStaminaBars(ctx, 86, 552, 716, Math.max(state.fight.tension, 0.66),
    Math.max(state.fight.stamina, 0.4), "PHASE II · " + guardian.style, currentRod());
  drawFooterCountsDeemphasised(ctx, W, H);
  premiumColorGradeVignette(ctx, W, H);
}
function renderJournal() {
  drawReefBackdropGodRays(ctx, W, H, "dawn");
  drawHeadlineBand(ctx, W, "FISH JOURNAL — HABITATS & BEST BAITS");
  drawCreamPanel(ctx, 90, 100, 1100, 540);
  ctx.fillStyle = "#12303f"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
  for (let i = 0; i < 12; i++) {
    const sp = ALL_SPECIES[i * 6];
    const entry = speciesJournalEntry(sp, state.caughtIds.has(sp.id));
    ctx.font = font(800, 25);
    ctx.fillText((entry.caught ? "✓ " : "○ ") + entry.name + " — " + entry.habitat +
      " · best bait " + entry.bestBait + " · " + entry.familyTree, 130, 145 + i * 42);
  }
  drawFooterCountsDeemphasised(ctx, W, H);
}
function render() {
  if (!ctx) return;
  ctx.save();
  if (state.trauma > 0) {
    const mag = state.trauma * state.trauma * 10;
    ctx.translate(Math.sin(state.tick * 2.7) * mag, Math.cos(state.tick * 3.1) * mag);
  }
  if (state.screen === "atlas") renderAtlasBloodlines();
  else if (state.screen === "consequence") renderKeepRelease();
  else if (state.screen === "boss") renderEvolvedGuardian();
  else if (state.screen === "journal") renderJournal();
  else renderCoverHeroMoment();
  ctx.restore();
}
function renderGameToText() {
  return JSON.stringify({
    screen: state.screen, mode: state.mode, day: state.day, coins: state.coins,
    reef: currentSpot().name, gen: currentReef().gen, level: currentReef().level,
    zone: DEPTH_ZONES[state.zone].name, caught: state.caughtCount,
    released: state.releasedCount, mutantsBred: state.mutantsBred,
    speciesChart: state.caughtIds.size + "/72", mastery: masteryPercent(state),
    fish: state.currentFish.species.name, rarity: state.currentFish.rarity.name,
    tension: Math.round(state.fight.tension * 100) / 100,
    stamina: Math.round(state.fight.stamina * 100) / 100,
    banner: state.banner, feedback: state.feedback,
    gens: state.reefs.map(r => r.gen), saveCode: exportSaveCode(state),
  });
}
function advanceTimeDeterministic(ms) {
  let remaining = ms;
  while (remaining > 0) { const step = Math.min(16, remaining); updateGame(step); remaining -= step; }
  render();
  return renderGameToText();
}
function applyPresetFromHash() {
  const hash = (typeof location !== "undefined" ? location.hash : "").replace("#", "");
  if (hash === "atlas") state.screen = "atlas";
  else if (hash === "consequence") { state.screen = "consequence"; state.mode = "choice"; }
  else if (hash === "boss") { guardianBossFightStart(); state.fight.tension = 0.66; state.fight.stamina = 0.42; }
  else state.screen = "cover";
}
function initGame() {
  canvas = document.getElementById("game");
  ctx = canvas.getContext("2d");
  state = newGameStatePreset();
  state.holding = false;
  applyPresetFromHash();
  document.addEventListener("keydown", e => {
    if (e.key === " ") { state.holding = true; e.preventDefault(); }
    handleKey(e.key);
  });
  document.addEventListener("keyup", e => { if (e.key === " ") state.holding = false; });
  canvas.addEventListener("pointerdown", () => { state.holding = true; handleKey(" "); });
  canvas.addEventListener("pointerup", () => { state.holding = false; });
  window.render_game_to_text = renderGameToText;
  window.advanceTime = advanceTimeDeterministic;
  window.__reefkeeper = { state: () => state, handleKey, castIntoDepthZone, hookPerfectWindow,
    releaseFishGrowReef, keepFishForCoins, nextDayAllReefsEvolve, guardianBossFightStart };
  render();
  let last = 0;
  function frame(ts) {
    if (last) updateGame(Math.min(50, ts - last));
    last = ts; render();
    requestAnimationFrame(frame);
  }
  if (!location.hash) requestAnimationFrame(frame);
}
if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initGame);
  else initGame();
}
