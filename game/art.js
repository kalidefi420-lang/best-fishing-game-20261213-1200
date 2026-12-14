// REEFKEEPER art.js — illustrated hero fish, god rays, branching coral, premium reef grade
// drawReefBackdropGodRays, drawBranchingCoral, drawKelpAndAnemones, drawHeroFishIllustrated,
// drawMutantAuraClean, drawRimLightVolume, drawSplashBurst, drawFishSchoolSilhouettes,
// drawBubblesPlankton, premiumColorGradeVignette, drawSpeciesDotChart
"use strict";
function hsl(h, s, l, a) { return "hsla(" + h + "," + s + "%," + l + "%," + (a === undefined ? 1 : a) + ")"; }
function drawReefBackdropGodRays(ctx, W, H, mood) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  if (mood === "abyss") { g.addColorStop(0, "#0a2e4a"); g.addColorStop(0.55, "#0d4a63"); g.addColorStop(1, "#06283d"); }
  else if (mood === "dawn") { g.addColorStop(0, "#1b7f8e"); g.addColorStop(0.5, "#159a8c"); g.addColorStop(1, "#0b5e63"); }
  else { g.addColorStop(0, "#12809a"); g.addColorStop(0.5, "#0f8f83"); g.addColorStop(1, "#0a5c60"); }
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // god rays
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 7; i++) {
    const x = 90 + i * 175;
    const grad = ctx.createLinearGradient(x, 0, x + 130, H);
    grad.addColorStop(0, "rgba(255,244,190,0.20)"); grad.addColorStop(1, "rgba(255,244,190,0)");
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 62, 0); ctx.lineTo(x + 210, H); ctx.lineTo(x + 40, H); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  drawFishSchoolSilhouettes(ctx, W, H);
  drawBubblesPlankton(ctx, W, H);
}
function drawFishSchoolSilhouettes(ctx, W, H) {
  ctx.save(); ctx.fillStyle = "rgba(4,48,58,0.35)";
  const spots = [[70, 210], [150, 250], [1120, 200], [1040, 300], [90, 430], [1180, 450], [240, 150], [980, 140]];
  for (const s of spots) {
    ctx.beginPath();
    ctx.ellipse(s[0], s[1], 26, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(s[0] - 24, s[1]); ctx.lineTo(s[0] - 40, s[1] - 11); ctx.lineTo(s[0] - 40, s[1] + 11); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
function drawBubblesPlankton(ctx, W, H) {
  ctx.save();
  for (let i = 0; i < 46; i++) {
    const x = (i * 173) % W, y = (i * 97) % H, r = 1.5 + (i % 4);
    ctx.strokeStyle = "rgba(220,250,255,0.4)"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = "rgba(255,240,180,0.75)";
  for (let i = 0; i < 26; i++) {
    const x = (i * 211 + 40) % W, y = (i * 131 + 30) % H;
    ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function drawBranchingCoral(ctx, x, y, scale, hue, seed) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.lineCap = "round";
  function branch(bx, by, angle, len, width, depth) {
    if (depth === 0 || len < 4) {
      ctx.fillStyle = hsl(hue, 95, 74);
      ctx.beginPath(); ctx.arc(bx, by, width * 0.9, 0, Math.PI * 2); ctx.fill();
      return;
    }
    const ex = bx + Math.cos(angle) * len, ey = by + Math.sin(angle) * len;
    ctx.strokeStyle = hsl(hue, 88, 58 - depth * 3); ctx.lineWidth = width;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
    const wob = Math.sin(seed * 13 + depth * 7 + bx) * 0.16;
    branch(ex, ey, angle - 0.42 + wob, len * 0.74, width * 0.72, depth - 1);
    branch(ex, ey, angle + 0.38 - wob, len * 0.7, width * 0.7, depth - 1);
    if (depth > 2) branch(ex, ey, angle + wob, len * 0.62, width * 0.62, depth - 1);
  }
  branch(0, 0, -Math.PI / 2, 34, 9, 4);
  ctx.restore();
}
function drawKelpAndAnemones(ctx, W, H) {
  ctx.save();
  for (let i = 0; i < 9; i++) {
    const x = 36 + i * 152, sway = Math.sin(i * 2.1) * 16;
    ctx.strokeStyle = "rgba(24,160,90,0.85)"; ctx.lineWidth = 7; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x, H);
    ctx.quadraticCurveTo(x + sway, H - 130, x - sway, H - 235 - (i % 3) * 34); ctx.stroke();
    ctx.fillStyle = "rgba(64,205,120,0.9)";
    for (let j = 0; j < 4; j++) {
      ctx.beginPath(); ctx.ellipse(x + sway * (j / 4) + (j % 2 ? 13 : -13), H - 60 - j * 48, 15, 7, j % 2 ? 0.6 : -0.6, 0, Math.PI * 2); ctx.fill();
    }
  }
  const anemones = [[90, 330], [330, 18], [620, 300], [880, 40], [1130, 320], [480, 120]];
  for (const a of anemones) {
    ctx.save(); ctx.translate(a[0], H - 6);
    for (let t = 0; t < 11; t++) {
      const ang = -Math.PI / 2 + (t - 5) * 0.24;
      ctx.strokeStyle = hsl(a[1] + 300, 92, 66); ctx.lineWidth = 5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(Math.cos(ang) * 20, Math.sin(ang) * 26, Math.cos(ang) * 34, Math.sin(ang) * 44); ctx.stroke();
      ctx.fillStyle = hsl(a[1] + 300, 96, 80);
      ctx.beginPath(); ctx.arc(Math.cos(ang) * 34, Math.sin(ang) * 44, 4.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  // starfish + shells on the sand line
  ctx.fillStyle = "#ffb703";
  for (const sx of [210, 760, 1050]) {
    ctx.save(); ctx.translate(sx, H - 18); ctx.rotate(sx);
    ctx.beginPath();
    for (let p = 0; p < 10; p++) {
      const r = p % 2 ? 7 : 17, ang = p * Math.PI / 5;
      ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
    }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
function drawReefFloor(ctx, W, H, coralCount) {
  drawKelpAndAnemones(ctx, W, H);
  const hues = [330, 18, 280, 160, 45, 200, 350, 120];
  const n = Math.min(10, 4 + Math.floor(coralCount / 9));
  for (let i = 0; i < n; i++) {
    drawBranchingCoral(ctx, 70 + i * (W - 140) / Math.max(1, n - 1), H - 4, 0.85 + (i % 3) * 0.22, hues[i % hues.length], i + 3);
  }
}
function drawMutantAuraClean(ctx, x, y, rx, ry, hue) {
  ctx.save();
  const glow = ctx.createRadialGradient(x, y, 10, x, y, rx * 1.25);
  glow.addColorStop(0, hsl(hue, 100, 72, 0.34)); glow.addColorStop(1, hsl(hue, 100, 72, 0));
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.ellipse(x, y, rx * 1.25, ry * 1.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(255,205,60,0.9)"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(x, y, rx * 1.04, ry * 1.22, -0.06, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "rgba(255,240,180,0.55)"; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(x, y, rx * 1.13, ry * 1.34, -0.06, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#ffe66d";
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4 + 0.4;
    const sx = x + Math.cos(ang) * rx * 1.1, sy = y + Math.sin(ang) * ry * 1.3;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(ang);
    ctx.beginPath();
    for (let p = 0; p < 8; p++) { const r = p % 2 ? 3 : 9, a = p * Math.PI / 4; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
function drawHeroFishIllustrated(ctx, fish, x, y, len, opts) {
  opts = opts || {};
  const hue = fish.species.hue, hgt = len * 0.46;
  ctx.save(); ctx.translate(x, y); ctx.rotate(opts.tilt || -0.05);
  if (fish.rarity.name === "Mutant" || opts.aura) drawMutantAuraClean(ctx, 0, 0, len * 0.52, hgt * 0.62, hue);
  // tail fin, layered
  for (let layer = 0; layer < 2; layer++) {
    const tg = ctx.createLinearGradient(-len * 0.42, 0, -len * 0.78, 0);
    tg.addColorStop(0, hsl((hue + 40) % 360, 92, 58 - layer * 9));
    tg.addColorStop(1, hsl((hue + 75) % 360, 95, 46 - layer * 7));
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.moveTo(-len * 0.4, 0);
    ctx.quadraticCurveTo(-len * 0.66, -hgt * (0.72 - layer * 0.13), -len * (0.8 - layer * 0.05), -hgt * (0.98 - layer * 0.16));
    ctx.quadraticCurveTo(-len * 0.62, 0, -len * (0.8 - layer * 0.05), hgt * (0.98 - layer * 0.16));
    ctx.quadraticCurveTo(-len * 0.66, hgt * (0.72 - layer * 0.13), -len * 0.4, 0);
    ctx.fill();
  }
  // dorsal fin
  ctx.fillStyle = hsl((hue + 55) % 360, 90, 52);
  ctx.beginPath();
  ctx.moveTo(-len * 0.2, -hgt * 0.42);
  ctx.quadraticCurveTo(len * 0.02, -hgt * 0.98, len * 0.24, -hgt * 0.4);
  ctx.quadraticCurveTo(0, -hgt * 0.3, -len * 0.2, -hgt * 0.42);
  ctx.fill();
  if (fish.species.silhouette === "legendary-crest") {
    ctx.fillStyle = "#ffd60a";
    for (let i = 0; i < 5; i++) {
      const cx = -len * 0.08 + i * len * 0.075;
      ctx.beginPath(); ctx.moveTo(cx, -hgt * 0.52); ctx.lineTo(cx + 9, -hgt * 0.86); ctx.lineTo(cx + 20, -hgt * 0.5); ctx.closePath(); ctx.fill();
    }
  }
  // body: tapered bezier, brightest element
  const body = new Path2D();
  body.moveTo(-len * 0.46, 0);
  body.bezierCurveTo(-len * 0.3, -hgt * 0.62, len * 0.14, -hgt * 0.66, len * 0.4, -hgt * 0.3);
  body.bezierCurveTo(len * 0.52, -hgt * 0.1, len * 0.52, hgt * 0.12, len * 0.4, hgt * 0.32);
  body.bezierCurveTo(len * 0.12, hgt * 0.64, -len * 0.3, hgt * 0.6, -len * 0.46, 0);
  const bg = ctx.createLinearGradient(0, -hgt * 0.65, 0, hgt * 0.65);
  bg.addColorStop(0, hsl(hue, 98, 76));
  bg.addColorStop(0.38, hsl(hue, 96, 62));
  bg.addColorStop(0.78, hsl((hue + 28) % 360, 92, 50));
  bg.addColorStop(1, hsl((hue + 45) % 360, 88, 40));
  ctx.fillStyle = bg; ctx.fill(body);
  ctx.save(); ctx.clip(body);
  // prism stripes
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = "hsla(" + ((hue + 60 + i * 38) % 360) + ",100%,82%,0.4)";
    ctx.save(); ctx.translate(-len * 0.18 + i * len * 0.16, 0); ctx.rotate(0.16);
    ctx.fillRect(-len * 0.028, -hgt * 0.7, len * 0.056, hgt * 1.4); ctx.restore();
  }
  // scale arcs
  ctx.strokeStyle = "rgba(255,255,255,0.42)"; ctx.lineWidth = Math.max(2, len * 0.006);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 7; col++) {
      const sx = -len * 0.34 + col * len * 0.105 + (row % 2) * len * 0.05;
      const sy = -hgt * 0.36 + row * hgt * 0.24;
      ctx.beginPath(); ctx.arc(sx, sy, len * 0.052, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    }
  }
  // belly shade for volume
  const shade = ctx.createLinearGradient(0, hgt * 0.05, 0, hgt * 0.66);
  shade.addColorStop(0, "rgba(0,30,60,0)"); shade.addColorStop(1, "rgba(0,30,60,0.34)");
  ctx.fillStyle = shade; ctx.fillRect(-len * 0.5, 0, len, hgt * 0.7);
  // sparkle flecks
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  for (let i = 0; i < 16; i++) {
    ctx.beginPath(); ctx.arc(-len * 0.3 + (i * 53) % (len * 0.62), -hgt * 0.3 + (i * 37) % (hgt * 0.62), 2.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  // pectoral fin
  ctx.fillStyle = hsl((hue + 65) % 360, 92, 56, 0.92);
  ctx.beginPath();
  ctx.moveTo(len * 0.08, hgt * 0.16);
  ctx.quadraticCurveTo(-len * 0.1, hgt * 0.62, len * 0.2, hgt * 0.52);
  ctx.quadraticCurveTo(len * 0.22, hgt * 0.3, len * 0.08, hgt * 0.16);
  ctx.fill();
  // gill curve
  ctx.strokeStyle = hsl((hue + 300) % 360, 85, 38, 0.75); ctx.lineWidth = Math.max(3, len * 0.01); ctx.lineCap = "round";
  ctx.beginPath(); ctx.arc(len * 0.3, 0, hgt * 0.4, -1.15, 1.15); ctx.stroke();
  // rim light along the back
  ctx.strokeStyle = "rgba(255,252,220,0.95)"; ctx.lineWidth = Math.max(3.5, len * 0.011);
  ctx.beginPath();
  ctx.moveTo(-len * 0.42, -hgt * 0.14);
  ctx.bezierCurveTo(-len * 0.26, -hgt * 0.6, len * 0.14, -hgt * 0.65, len * 0.4, -hgt * 0.3);
  ctx.stroke();
  // eye: sharp, highlighted
  const ex = len * 0.33, ey = -hgt * 0.14, er = hgt * 0.17;
  ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#0b2233"; ctx.beginPath(); ctx.arc(ex + er * 0.22, ey, er * 0.58, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(ex + er * 0.42, ey - er * 0.34, er * 0.2, 0, Math.PI * 2); ctx.fill();
  // mouth
  ctx.strokeStyle = "rgba(60,10,50,0.8)"; ctx.lineWidth = Math.max(3, len * 0.009);
  ctx.beginPath(); ctx.arc(len * 0.46, hgt * 0.1, hgt * 0.13, 0.4, 2.2); ctx.stroke();
  ctx.restore();
}
function drawSplashBurst(ctx, x, y, scale) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.strokeStyle = "rgba(230,252,255,0.9)"; ctx.lineWidth = 4; ctx.lineCap = "round";
  for (let i = 0; i < 12; i++) {
    const ang = -Math.PI / 2 + (i - 5.5) * 0.24, len = 34 + (i % 4) * 14;
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(Math.cos(ang) * len * 0.6, Math.sin(ang) * len * 0.8, Math.cos(ang) * len, Math.sin(ang) * len + 16);
    ctx.stroke();
    ctx.fillStyle = "rgba(230,252,255,0.95)";
    ctx.beginPath(); ctx.arc(Math.cos(ang) * len, Math.sin(ang) * len + 16, 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function drawSpeciesDotChart(ctx, x, y, caughtIds) {
  const cols = 12, r = 8, gap = 21;
  for (let i = 0; i < 72; i++) {
    const cx = x + (i % cols) * gap, cy = y + Math.floor(i / cols) * gap;
    ctx.fillStyle = caughtIds.has(i) ? hsl(ALL_SPECIES[i].hue, 90, 58) : "rgba(160,180,190,0.45)";
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  }
}
function premiumColorGradeVignette(ctx, W, H) {
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, W * 0.72);
  v.addColorStop(0, "rgba(0,20,40,0)"); v.addColorStop(1, "rgba(0,20,40,0.3)");
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}
function drawFishingLine(ctx, x1, y1, x2, y2) {
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.92)"; ctx.lineWidth = 3;
  ctx.setLineDash([10, 5]);
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2 + 30, (y1 + y2) / 2, x2, y2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#ffd60a"; ctx.beginPath(); ctx.arc(x2, y2, 7, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
