// REEFKEEPER spots.js — 8 reefs, 4 depth zones, tide and time-of-day big-fish shifts
// reefAtlasEight, depthZoneChoiceMatters, tideShiftsBigFishZone, timeOfDayLighting,
// rarityChancesForReef, reefEvolvingHeadline, guardianReefUnlockCheck
"use strict";
const DEPTH_ZONES = [
  { name: "Sunlit Shallows", fight: "DARTING", light: "#7fe3d0" },
  { name: "Coral Gardens", fight: "PHASE-DART", light: "#ffb703" },
  { name: "Kelp Cliffs", fight: "MIRROR-CIRCLE", light: "#8ce99a" },
  { name: "Moonlit Trench", fight: "VOID-DIVE", light: "#9db4ff" },
];
const REEF_SPOTS = [
  { name: "Coral Gardens", zone: 1, hue: 330, headline: "LARGER EPICS EVOLVING", trait: "prism" },
  { name: "Prism Shallows", zone: 0, hue: 160, headline: "PRISM GENES BLOOMING", trait: "prism" },
  { name: "Kelp Cliffs", zone: 2, hue: 96, headline: "FIERCE FIGHTERS RISING", trait: "fight" },
  { name: "Moonlit Trench", zone: 3, hue: 222, headline: "RARE BLOOD DEEPENING", trait: "blood" },
  { name: "Ember Vents", zone: 3, hue: 16, headline: "GIANT GENES WARMING", trait: "size" },
  { name: "Glass Lagoon", zone: 0, hue: 186, headline: "CLEAR-WATER PRISM SURGE", trait: "prism" },
  { name: "Thorn Reef", zone: 2, hue: 348, headline: "THORNTAIL BLOODLINE STRONG", trait: "blood" },
  { name: "Guardian Abyss", zone: 3, hue: 268, headline: "EVOLVED GUARDIANS WAKING", trait: "fight" },
];
const TIDES = ["LOW TIDE", "RISING TIDE", "HIGH TIDE", "FALLING TIDE"];
const DAY_PHASES = ["DAWN GOLD", "PRISM NOON", "AURORA DUSK", "MOONLIT"];
function reefAtlasEight() { return REEF_SPOTS; }
function depthZoneChoiceMatters(zone) {
  return DEPTH_ZONES[zone].name + " fish fight " + DEPTH_ZONES[zone].fight;
}
function tideShiftsBigFishZone(day) { return (day * 7) % 4; }
function timeOfDayLighting(day) { return DAY_PHASES[day % DAY_PHASES.length]; }
function tideForDay(day) { return TIDES[day % TIDES.length]; }
function rarityChancesForReef(reefState, spot) {
  const epic = Math.round(9 + reefState.level * 2 + reefState.blood * 13);
  const legend = Math.round(3 + reefState.level + reefState.blood * 6);
  const mutant = Math.max(1, Math.round(reefState.blood * 7 + (reefState.gen > 6 ? 2 : 0)));
  return { epic, legend, mutant, spot: spot.name };
}
function reefEvolvingHeadline(spot, reefState) {
  return spot.headline + " · Gen " + reefState.gen;
}
function guardianReefUnlockCheck(reefState) {
  return reefState.level >= 3 || reefState.gen >= 7;
}
function bigFishZoneToday(day) {
  return DEPTH_ZONES[tideShiftsBigFishZone(day)].name;
}
