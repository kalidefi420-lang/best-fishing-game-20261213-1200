// REEFKEEPER ui.js — one focal banner, clean gene bars, tension stamina apparatus, checklist
// drawHeadlineBand, drawOneFocalBanner, drawCreamPanel, drawGeneBarsClean,
// drawTensionStaminaBars, drawTodayChecklist, drawFooterCountsDeemphasised,
// drawMasteryPanel, drawRecordsPanel, fitTextSize
"use strict";
function font(weight, size) { return weight + " " + size + "px 'Trebuchet MS', Verdana, sans-serif"; }
function fitTextSize(ctx, text, maxWidth, startSize, weight) {
  let size = startSize;
  ctx.font = font(weight || 900, size);
  while (ctx.measureText(text).width > maxWidth && size > 12) {
    size -= 2; ctx.font = font(weight || 900, size);
  }
  return size;
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function drawHeadlineBand(ctx, W, text) {
  ctx.fillStyle = "rgba(4,38,52,0.94)"; ctx.fillRect(0, 0, W, 64);
  ctx.fillStyle = "#ffd60a"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const size = fitTextSize(ctx, text, W - 60, 46, 900);
  ctx.font = font(900, size);
  ctx.fillText(text, W / 2, 34);
}
function drawOneFocalBanner(ctx, x, y, w, title, sub) {
  ctx.save();
  ctx.shadowColor = "rgba(0,20,30,0.45)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
  const g = ctx.createLinearGradient(0, y, 0, y + 84);
  g.addColorStop(0, "#ffb703"); g.addColorStop(1, "#fb8500");
  ctx.fillStyle = g; roundRect(ctx, x, y, w, 84, 24); ctx.fill();
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.strokeStyle = "#7a3b00"; ctx.lineWidth = 3; roundRect(ctx, x, y, w, 84, 24); ctx.stroke();
  ctx.fillStyle = "#12303f"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  let size = fitTextSize(ctx, title, w - 36, 40, 900); ctx.font = font(900, size);
  ctx.fillText(title, x + w / 2, y + 30);
  ctx.fillStyle = "#5a2c00";
  size = fitTextSize(ctx, sub, w - 36, 23, 800); ctx.font = font(800, size);
  ctx.fillText(sub, x + w / 2, y + 63);
  ctx.restore();
}
function drawCreamPanel(ctx, x, y, w, h) {
  ctx.save();
  ctx.shadowColor = "rgba(0,20,30,0.4)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4;
  ctx.fillStyle = "#fdf6e3"; roundRect(ctx, x, y, w, h, 20); ctx.fill();
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.strokeStyle = "#12303f"; ctx.lineWidth = 3.5; roundRect(ctx, x, y, w, h, 20); ctx.stroke();
  ctx.restore();
}
function drawDarkPanel(ctx, x, y, w, h) {
  ctx.save();
  ctx.shadowColor = "rgba(0,20,30,0.45)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4;
  ctx.fillStyle = "rgba(6,42,56,0.94)"; roundRect(ctx, x, y, w, h, 20); ctx.fill();
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.strokeStyle = "#ffd60a"; ctx.lineWidth = 3; roundRect(ctx, x, y, w, h, 20); ctx.stroke();
  ctx.restore();
}
function drawGeneBarsClean(ctx, genome, x, y, w) {
  const genes = [["size", Math.min(1, genome.size / 1.7)], ["prism", Math.min(1, genome.prism / 1.1)],
    ["fight", Math.min(1, genome.fight / 1.7)], ["blood", Math.min(1, genome.blood)]];
  const colW = w / 4;
  ctx.save(); ctx.textBaseline = "middle";
  genes.forEach((entry, i) => {
    const gx = x + i * colW;
    ctx.fillStyle = "#ffffff"; ctx.font = font(900, 19); ctx.textAlign = "left";
    ctx.fillText(GENE_LABELS[entry[0]], gx, y);
    ctx.fillStyle = "rgba(255,255,255,0.25)";
    roundRect(ctx, gx + 64, y - 8, colW - 76, 16, 8); ctx.fill();
    ctx.fillStyle = GENE_COLORS[entry[0]];
    roundRect(ctx, gx + 64, y - 8, Math.max(12, (colW - 76) * entry[1]), 16, 8); ctx.fill();
  });
  ctx.restore();
}
function drawTensionStaminaBars(ctx, x, y, w, tension, stamina, styleLabel, rod) {
  ctx.save();
  drawCreamPanel(ctx, x, y, w, 92);
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#12303f"; ctx.font = font(900, 22); ctx.textAlign = "left";
  ctx.fillText("TENSION", x + 18, y + 22);
  ctx.fillStyle = "#d90429"; ctx.textAlign = "right";
  const s = fitTextSize(ctx, styleLabel, w * 0.45, 22, 900); ctx.font = font(900, s);
  ctx.fillText(styleLabel, x + w - 18, y + 22);
  // tension track with safe zone
  const tx = x + 18, tw = w - 36, ty = y + 38;
  const zone = tensionZoneForRod(rod);
  ctx.fillStyle = "#ffd60a"; roundRect(ctx, tx, ty, tw, 20, 10); ctx.fill();
  ctx.fillStyle = "#2ec4b6"; ctx.fillRect(tx + tw * zone.low, ty, tw * (zone.high - zone.low), 20);
  ctx.fillStyle = "#ef476f"; roundRect(ctx, tx + tw * 0.86, ty, tw * 0.14, 20, 10); ctx.fill();
  const mx = tx + tw * Math.max(0, Math.min(1, tension));
  ctx.fillStyle = "#12303f";
  ctx.beginPath(); ctx.moveTo(mx - 11, ty - 4); ctx.lineTo(mx + 11, ty - 4); ctx.lineTo(mx, ty + 12); ctx.closePath(); ctx.fill();
  // stamina
  ctx.fillStyle = "#12303f"; ctx.font = font(900, 17); ctx.textAlign = "left";
  ctx.fillText("STAMINA", x + 18, y + 74);
  ctx.fillStyle = "rgba(18,48,63,0.18)"; roundRect(ctx, x + 118, y + 65, w - 136, 16, 8); ctx.fill();
  ctx.fillStyle = stamina > 0.35 ? "#06d6a0" : "#ef476f";
  roundRect(ctx, x + 118, y + 65, Math.max(10, (w - 136) * Math.max(0, stamina)), 16, 8); ctx.fill();
  ctx.restore();
}
function drawTodayChecklist(ctx, x, y, w, items) {
  const h = 52 + items.length * 40;
  drawCreamPanel(ctx, x, y, w, h);
  ctx.save(); ctx.textBaseline = "middle";
  ctx.fillStyle = "#12303f"; ctx.font = font(900, 28); ctx.textAlign = "left";
  ctx.fillText("TODAY", x + 20, y + 28);
  items.forEach((item, i) => {
    const iy = y + 66 + i * 40;
    ctx.strokeStyle = "#0a7d62"; ctx.lineWidth = 3.5;
    roundRect(ctx, x + 20, iy - 14, 28, 28, 7); ctx.stroke();
    if (item.done) {
      ctx.strokeStyle = "#0a7d62"; ctx.lineWidth = 5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x + 26, iy); ctx.lineTo(x + 33, iy + 8); ctx.lineTo(x + 44, iy - 9); ctx.stroke();
    }
    ctx.fillStyle = "#12303f";
    const size = fitTextSize(ctx, item.label, w - 74, 24, 700); ctx.font = font(700, size);
    ctx.fillText(item.label, x + 60, iy);
  });
  ctx.restore();
  return h;
}
function drawFooterCountsDeemphasised(ctx, W, H) {
  ctx.fillStyle = "rgba(4,38,52,0.88)"; ctx.fillRect(0, H - 36, W, 36);
  ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.font = font(900, 24);
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("72 SPECIES · 8 REEFS · 24 QUESTS · 6 GUARDIANS", W / 2, H - 17);
}
function drawMasteryPanel(ctx, state, x, y, w) {
  const goals = masteryPanelGoals(state);
  const h = 52 + goals.length * 27;
  drawCreamPanel(ctx, x, y, w, h);
  ctx.save(); ctx.textBaseline = "middle";
  ctx.fillStyle = "#12303f"; ctx.font = font(900, 30); ctx.textAlign = "left";
  ctx.fillText("MASTERY " + masteryPercent(state) + "%", x + 20, y + 30);
  goals.forEach((g, i) => {
    const gy = y + 62 + i * 27;
    ctx.fillStyle = "#12303f";
    const size = fitTextSize(ctx, "○ " + g.label + "  " + g.value, w - 40, 21, 700);
    ctx.font = font(700, size);
    ctx.fillText("○ " + g.label + "  " + g.value, x + 20, gy);
  });
  ctx.restore();
  return h;
}
function drawRecordsPanel(ctx, state, x, y, w) {
  const r = recordsBestOfDay(state);
  drawCreamPanel(ctx, x, y, w, 150);
  ctx.save(); ctx.textBaseline = "middle"; ctx.fillStyle = "#12303f"; ctx.textAlign = "left";
  ctx.font = font(900, 30); ctx.fillText("RECORDS", x + 20, y + 30);
  ctx.font = font(700, 23);
  let line = "Best: " + r.bestFish + " " + r.bestKg.toFixed(1) + "kg";
  ctx.font = font(700, fitTextSize(ctx, line, w - 40, 23, 700)); ctx.fillText(line, x + 20, y + 68);
  ctx.font = font(700, 23); ctx.fillText("Best day: " + r.bestDayCoins + " coins", x + 20, y + 102);
  line = "Mutants bred: " + r.mutantsBred + " · Perfect hooks: " + r.perfectHooks;
  ctx.font = font(700, fitTextSize(ctx, line, w - 40, 23, 700)); ctx.fillText(line, x + 20, y + 134);
  ctx.restore();
}
function drawTopStrip(ctx, W, state) {
  ctx.fillStyle = "rgba(6,80,92,0.92)"; ctx.fillRect(0, 64, W, 42);
  ctx.fillStyle = "#ffffff"; ctx.font = font(900, 25); ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText("DAY " + state.day + " · " + timeOfDayLighting(state.day) + " · " + tideForDay(state.day), 26, 86);
  ctx.textAlign = "center"; ctx.fillText("COINS " + state.coins, W / 2 + 90, 86);
  ctx.textAlign = "right";
  ctx.fillText("REEF Lv" + state.reefs[state.reefIndex].level + " · " + REEF_SPOTS[state.reefIndex].name.toUpperCase(), W - 26, 86);
}
