/**
 * SALON 21 — procedural artwork.
 *
 * Every texture in the room is painted at runtime on a 2D canvas: the 52 card
 * faces, the foxed-emerald card backs, lacquered chips, the baize, the Montréal
 * night skyline and the neon marquee. That keeps the whole game self-contained
 * with zero image downloads.
 */

import * as THREE from 'three';

export const FONT_DISPLAY = "'Instrument Serif', 'Times New Roman', Georgia, serif";
export const FONT_SANS = "'DM Sans', 'Segoe UI', Arial, sans-serif";
export const FONT_MONO = "'IBM Plex Mono', Consolas, monospace";

const TAU = Math.PI * 2;
const RED = '#a72838';
const INK = '#161a20';
const GOLD = '#b38a48';
const GOLD_LIGHT = '#d7b678';
const GOLD_MUTED = '#8d7347';
const PAPER = '#f4eee1';

export const CHIP_STYLES = {
  5: { base: '#8d2636', dark: '#5d1622', accent: '#efe0c6', ink: '#fff3df', rim: '#b75f65' },
  25: { base: '#0e5a44', dark: '#073a2c', accent: '#efe0c6', ink: '#fff3df', rim: '#3c9478' },
  100: { base: '#161a1e', dark: '#080b0e', accent: '#d2ad68', ink: '#f0d69c', rim: '#766a53' },
  500: { base: '#48295e', dark: '#2b173b', accent: '#e8d5b8', ink: '#f7ead8', rim: '#80629a' },
  1000: { base: '#ad8445', dark: '#7c5a2d', accent: '#17140f', ink: '#1a140b', rim: '#e1c177' },
};

export async function ensureFontsLoaded() {
  if (!document.fonts) return;
  const requests = [
    "400 96px 'Instrument Serif'",
    "italic 400 96px 'Instrument Serif'",
    "400 24px 'DM Sans'",
    "500 24px 'DM Sans'",
    "600 24px 'DM Sans'",
    "400 20px 'IBM Plex Mono'",
    "500 20px 'IBM Plex Mono'",
  ];
  await Promise.allSettled(requests.map((font) => document.fonts.load(font, 'SALON 21 Montréal Aa♠♥♦♣0123456789$')));
  try {
    await document.fonts.ready;
  } catch {
    /* Fallback fonts remain perfectly readable. */
  }
}

function hashString(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeSurface(width, height, scale = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  return { canvas, ctx };
}

function canvasTexture(canvas, { anisotropy = 8, srgb = true, wrapS = THREE.ClampToEdgeWrapping } = {}) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.anisotropy = anisotropy;
  texture.wrapS = wrapS;
  texture.needsUpdate = true;
  return texture;
}

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function superellipsePath(ctx, cx, cy, a, b, exponent = 2.8, steps = 140) {
  ctx.beginPath();
  for (let i = 0; i <= steps; i += 1) {
    const t = (i / steps) * TAU;
    const co = Math.cos(t);
    const si = Math.sin(t);
    const x = cx + a * Math.sign(co) * Math.pow(Math.abs(co), 2 / exponent);
    const y = cy + b * Math.sign(si) * Math.pow(Math.abs(si), 2 / exponent);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawSpacedText(ctx, text, cx, y, font, color, spacing = 2) {
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const chars = [...text];
  const widths = chars.map((char) => ctx.measureText(char).width);
  const total = widths.reduce((sum, width) => sum + width, 0) + spacing * (chars.length - 1);
  let x = cx - total / 2;
  for (let i = 0; i < chars.length; i += 1) {
    ctx.fillText(chars[i], x, y);
    x += widths[i] + spacing;
  }
  ctx.restore();
}

function drawArcText(ctx, text, cx, cy, radius, centerAngle, font, color, tracking = 2) {
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const chars = [...text];
  const widths = chars.map((char) => ctx.measureText(char).width + tracking);
  const total = widths.reduce((sum, width) => sum + width, 0);
  let angle = centerAngle + total / (2 * radius);
  for (let i = 0; i < chars.length; i += 1) {
    const advance = widths[i] / radius;
    angle -= advance / 2;
    ctx.save();
    ctx.translate(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
    ctx.rotate(angle - Math.PI / 2);
    ctx.fillText(chars[i], 0, 0);
    ctx.restore();
    angle -= advance / 2;
  }
  ctx.restore();
}

/* ------------------------------------------------------------------------- */
/* Suits and playing cards                                                    */
/* ------------------------------------------------------------------------- */

/** Draw a crisp vector suit pip centred at (cx, cy). `r` is roughly half-height. */
export function drawSuit(ctx, suit, cx, cy, r, color, rotation = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.scale(r, r);
  ctx.fillStyle = color;

  if (suit === 'hearts') {
    ctx.beginPath();
    ctx.moveTo(0, 0.94);
    ctx.bezierCurveTo(-0.2, 0.62, -1.01, 0.24, -1.01, -0.33);
    ctx.bezierCurveTo(-1.01, -0.9, -0.33, -1.12, 0, -0.56);
    ctx.bezierCurveTo(0.33, -1.12, 1.01, -0.9, 1.01, -0.33);
    ctx.bezierCurveTo(1.01, 0.24, 0.2, 0.62, 0, 0.94);
    ctx.closePath();
    ctx.fill();
  } else if (suit === 'diamonds') {
    ctx.beginPath();
    ctx.moveTo(0, -1.06);
    ctx.quadraticCurveTo(0.18, -0.44, 0.76, 0);
    ctx.quadraticCurveTo(0.18, 0.44, 0, 1.06);
    ctx.quadraticCurveTo(-0.18, 0.44, -0.76, 0);
    ctx.quadraticCurveTo(-0.18, -0.44, 0, -1.06);
    ctx.closePath();
    ctx.fill();
  } else if (suit === 'spades') {
    ctx.beginPath();
    ctx.moveTo(0, -0.94);
    ctx.bezierCurveTo(0.22, -0.55, 0.94, -0.37, 0.94, 0.14);
    ctx.bezierCurveTo(0.94, 0.54, 0.59, 0.72, 0.25, 0.55);
    ctx.bezierCurveTo(0.23, 0.74, 0.32, 0.89, 0.46, 0.98);
    ctx.lineTo(-0.46, 0.98);
    ctx.bezierCurveTo(-0.32, 0.89, -0.23, 0.74, -0.25, 0.55);
    ctx.bezierCurveTo(-0.59, 0.72, -0.94, 0.54, -0.94, 0.14);
    ctx.bezierCurveTo(-0.94, -0.37, -0.22, -0.55, 0, -0.94);
    ctx.closePath();
    ctx.fill();
  } else {
    // clubs — three lobes and an elegant flared stem
    for (const [x, y, rad] of [[0, -0.42, 0.43], [-0.48, 0.08, 0.43], [0.48, 0.08, 0.43]]) {
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, TAU);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(-0.11, 0.12);
    ctx.quadraticCurveTo(-0.13, 0.57, -0.44, 0.97);
    ctx.lineTo(0.44, 0.97);
    ctx.quadraticCurveTo(0.13, 0.57, 0.11, 0.12);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function paintCardPaper(ctx, rng) {
  const W = 384;
  const H = 538;
  const paper = ctx.createLinearGradient(0, 0, W, H);
  paper.addColorStop(0, '#fbf7ee');
  paper.addColorStop(0.45, '#f4eee2');
  paper.addColorStop(1, '#e9e0cd');
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, W, H);

  // Discrete paper fibres.
  for (let i = 0; i < 420; i += 1) {
    const x = rng() * W;
    const y = rng() * H;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(85,65,35,0.035)' : 'rgba(255,255,255,0.09)';
    ctx.fillRect(x, y, 0.5 + rng() * 1.4, 0.5 + rng() * 3);
  }

  const shade = ctx.createLinearGradient(0, 0, 0, H);
  shade.addColorStop(0, 'rgba(255,255,255,0.14)');
  shade.addColorStop(0.5, 'rgba(255,255,255,0)');
  shade.addColorStop(1, 'rgba(73,52,22,0.11)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, W, H);
}

function drawCombinedSuit(ctx, suit, cx, cy, r, color, rotation = 0) {
  drawSuit(ctx, suit, cx, cy, r * 0.55, color, rotation);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.2, r * 0.075);
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * TAU;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.26, Math.sin(a) * r * 0.26);
    ctx.lineTo(Math.cos(a) * r * 0.36, Math.sin(a) * r * 0.36);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCrest(ctx, rank, cx, cy, suitColor, rng) {
  ctx.save();
  ctx.translate(cx, cy);
  if (rank === 'J') {
    // The valet's feather plume.
    ctx.fillStyle = GOLD;
    ctx.strokeStyle = suitColor;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, -23);
    ctx.lineTo(43, 2);
    ctx.lineTo(0, 22);
    ctx.lineTo(-43, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    for (let i = -1; i <= 1; i += 1) {
      ctx.strokeStyle = suitColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(i * 7, 12);
      ctx.quadraticCurveTo(i * 18, -4, i * 24, -14);
      ctx.stroke();
    }
    ctx.fillStyle = GOLD_LIGHT;
    ctx.beginPath();
    ctx.arc(0, 15, 4, 0, TAU);
    ctx.fill();
  } else {
    const w = rank === 'K' ? 67 : 57;
    ctx.fillStyle = GOLD;
    ctx.strokeStyle = '#7f5e2e';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-w * 0.54, 15);
    ctx.lineTo(-w * 0.46, -13);
    ctx.lineTo(-w * 0.2, 1);
    ctx.lineTo(0, -23);
    ctx.lineTo(w * 0.2, 1);
    ctx.lineTo(w * 0.46, -13);
    ctx.lineTo(w * 0.54, 15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = GOLD_LIGHT;
    ctx.fillRect(-w * 0.48, 16, w * 0.96, 7);
    for (const x of [-w * 0.46, 0, w * 0.46]) {
      ctx.beginPath();
      ctx.arc(x, -16, 4.1, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = suitColor;
    for (const x of [-w * 0.3, w * 0.3]) {
      ctx.beginPath();
      ctx.arc(x, 8, 2.4, 0, TAU);
      ctx.fill();
    }
    if (rank === 'Q') {
      // A pearl-drop earring on each side of the crest.
      ctx.strokeStyle = GOLD_MUTED;
      ctx.lineWidth = 1.4;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(side * (w * 0.58), 6, 9, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
        ctx.fillStyle = GOLD_LIGHT;
        ctx.beginPath();
        ctx.arc(side * (w * 0.58), 19, 3.6, 0, TAU);
        ctx.fill();
      }
    }
  }
  // A little sparkle dust to break up the flat gold.
  for (let i = 0; i < 5; i += 1) {
    ctx.fillStyle = 'rgba(255,244,213,0.35)';
    ctx.fillRect((rng() - 0.5) * 54, (rng() - 0.5) * 38, 1.2, 1.2);
  }
  ctx.restore();
}

function drawFaceCardArt(ctx, card, color, rng) {
  const { rank, suit } = card;
  const x = 62;
  const y = 92;
  const w = 260;
  const h = 362;
  const cx = 192;
  const cy = 258;

  ctx.save();
  roundRect(ctx, x, y, w, h, 11);
  const field = ctx.createLinearGradient(x, y, x + w, y + h);
  field.addColorStop(0, '#faf5ea');
  field.addColorStop(0.55, '#f0e8d7');
  field.addColorStop(1, '#e7dcc7');
  ctx.fillStyle = field;
  ctx.fill();
  ctx.clip();

  // Art-deco sunburst behind the monogram.
  for (let i = 0; i < 40; i += 1) {
    const angle = (i / 40) * TAU;
    const inner = 62 + (i % 2) * 8;
    ctx.strokeStyle = i % 2 ? 'rgba(179,138,72,0.15)' : 'rgba(179,138,72,0.27)';
    ctx.lineWidth = i % 2 ? 0.8 : 1.1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
    ctx.lineTo(cx + Math.cos(angle) * 188, cy + Math.sin(angle) * 188);
    ctx.stroke();
  }
  for (const radius of [74, 118, 164]) {
    ctx.strokeStyle = 'rgba(179,138,72,0.24)';
    ctx.lineWidth = radius === 118 ? 1.6 : 0.8;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, TAU);
    ctx.stroke();
  }

  // A fan rising from the lower edge.
  for (let k = 0; k < 7; k += 1) {
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.085 + k * 0.012;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, 485, 110 + k * 24, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Faint oversized watermark suit on the field.
  drawSuit(ctx, suit, cx, cy, 148, color, 0);
  ctx.fillStyle = 'rgba(244,238,225,0.93)';
  ctx.beginPath();
  ctx.arc(cx, cy, 111, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(179,138,72,0.5)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx, cy, 111, 0, TAU);
  ctx.stroke();
  ctx.restore();

  // Framed field and its hairline rules.
  ctx.save();
  roundRect(ctx, x, y, w, h, 11);
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.stroke();
  roundRect(ctx, x + 6, y + 6, w - 12, h - 12, 7);
  ctx.strokeStyle = 'rgba(179,138,72,0.45)';
  ctx.lineWidth = 0.8;
  ctx.stroke();
  ctx.restore();

  // Monogram, crest and suit marks.
  drawSpacedText(ctx, 'SALON 21', cx, 114, `500 9px ${FONT_MONO}`, 'rgba(115,86,44,0.82)', 3.4);
  drawCrest(ctx, rank, cx, 151, color, rng);

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `400 198px ${FONT_DISPLAY}`;
  ctx.fillStyle = color;
  ctx.shadowColor = 'rgba(45,26,8,0.22)';
  ctx.shadowBlur = 9;
  ctx.shadowOffsetY = 4;
  ctx.fillText(rank, cx, 270);
  ctx.restore();

  drawCombinedSuit(ctx, suit, cx, 398, 18, color, 0);
  drawSpacedText(
    ctx,
    rank === 'K' ? 'LE ROI · KING' : rank === 'Q' ? 'LA REINE · QUEEN' : 'LE VALET · JACK',
    cx,
    432,
    `500 9px ${FONT_MONO}`,
    'rgba(93,69,37,0.86)',
    2.2,
  );
}

function drawPips(ctx, card, color) {
  const { rank, suit } = card;
  const cols = [131, 253];
  const rows4 = [124, 219, 315, 410];
  const pipFor = (x, y, size, rotation = 0) => drawSuit(ctx, suit, x, y, size, color, rotation);

  if (rank === 'A') {
    // Ace: a gilded medallion.
    const cx = 192;
    const cy = 272;
    ctx.save();
    ctx.strokeStyle = 'rgba(179,138,72,0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 98, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(179,138,72,0.35)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(cx, cy, 89, 0, TAU);
    ctx.stroke();
    for (let i = 0; i < 24; i += 1) {
      const a = (i / 24) * TAU;
      ctx.strokeStyle = 'rgba(179,138,72,0.25)';
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 100, cy + Math.sin(a) * 100);
      ctx.lineTo(cx + Math.cos(a) * (i % 2 ? 107 : 116), cy + Math.sin(a) * (i % 2 ? 107 : 116));
      ctx.stroke();
    }
    ctx.restore();
    drawSuit(ctx, suit, cx, cy, 73, color, 0);
    drawSpacedText(ctx, 'SALON 21', cx, 136, `500 9px ${FONT_MONO}`, 'rgba(115,86,44,0.78)', 3.5);
    drawSpacedText(ctx, 'MONTRÉAL', cx, 425, `500 9px ${FONT_MONO}`, 'rgba(115,86,44,0.66)', 3.5);
    return;
  }

  const numeric = Number(rank);
  if (rank === '10') {
    for (const y of rows4) {
      pipFor(cols[0], y, 22, y > 269 ? Math.PI : 0);
      pipFor(cols[1], y, 22, y > 269 ? Math.PI : 0);
    }
    pipFor(192, 172, 22);
    pipFor(192, 371, 22, Math.PI);
  } else if (rank === '9') {
    for (const y of rows4) {
      pipFor(cols[0], y, 22, y > 269 ? Math.PI : 0);
      pipFor(cols[1], y, 22, y > 269 ? Math.PI : 0);
    }
    pipFor(192, 271, 23);
  } else if (rank === '8') {
    for (const y of [124, 271, 411]) {
      pipFor(cols[0], y, 24, y > 269 ? Math.PI : 0);
      pipFor(cols[1], y, 24, y > 269 ? Math.PI : 0);
    }
    pipFor(192, 186, 23);
    pipFor(192, 356, 23, Math.PI);
  } else if (rank === '7') {
    for (const y of [124, 271, 411]) {
      pipFor(cols[0], y, 25, y > 269 ? Math.PI : 0);
      pipFor(cols[1], y, 25, y > 269 ? Math.PI : 0);
    }
    pipFor(192, 194, 24);
  } else if (rank === '6') {
    for (const y of [124, 271, 411]) {
      pipFor(cols[0], y, 25, y > 269 ? Math.PI : 0);
      pipFor(cols[1], y, 25, y > 269 ? Math.PI : 0);
    }
  } else if (rank === '5') {
    pipFor(cols[0], 130, 26);
    pipFor(cols[1], 130, 26);
    pipFor(cols[0], 409, 26, Math.PI);
    pipFor(cols[1], 409, 26, Math.PI);
    pipFor(192, 271, 28);
  } else if (rank === '4') {
    pipFor(cols[0], 130, 26);
    pipFor(cols[1], 130, 26);
    pipFor(cols[0], 409, 26, Math.PI);
    pipFor(cols[1], 409, 26, Math.PI);
  } else if (numeric === 3) {
    pipFor(192, 128, 27);
    pipFor(192, 271, 28);
    pipFor(192, 410, 27, Math.PI);
  } else if (numeric === 2) {
    pipFor(192, 128, 28);
    pipFor(192, 410, 28, Math.PI);
  }
}

const cardFaceCache = new Map();

export function createCardFaceTexture(card, anisotropy = 8) {
  const key = `${card.rank}-${card.suit}`;
  if (cardFaceCache.has(key)) return cardFaceCache.get(key);

  const scale = 512 / 384;
  const { canvas, ctx } = makeSurface(384, 538, scale);
  const rng = mulberry32(hashString(key));
  const color = card.suit === 'hearts' || card.suit === 'diamonds' ? RED : INK;
  paintCardPaper(ctx, rng);

  // Fine double rule around the edge of the card.
  ctx.strokeStyle = 'rgba(173,137,78,0.6)';
  ctx.lineWidth = 1.2;
  roundRect(ctx, 9, 9, 366, 520, 13);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(173,137,78,0.28)';
  ctx.lineWidth = 0.6;
  roundRect(ctx, 14, 14, 356, 510, 9);
  ctx.stroke();

  // Corner index, top-left.
  const isTen = card.rank === '10';
  const indexText = card.rank === 'A' ? 'A' : card.rank;
  ctx.save();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${isTen ? 34 : 42}px ${FONT_SANS}`;
  ctx.fillText(indexText, 37, 42);
  drawSuit(ctx, card.suit, 37, 73, 11, color, 0);
  ctx.restore();

  // Corner index, bottom-right (rotated).
  ctx.save();
  ctx.translate(347, 496);
  ctx.rotate(Math.PI);
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${isTen ? 34 : 42}px ${FONT_SANS}`;
  ctx.fillText(indexText, 0, 0);
  drawSuit(ctx, card.suit, 0, 31, 11, color, 0);
  ctx.restore();

  const faceRank = card.rank === 'J' || card.rank === 'Q' || card.rank === 'K';
  if (faceRank) drawFaceCardArt(ctx, card, color, rng);
  else drawPips(ctx, card, color);

  const texture = canvasTexture(canvas, { anisotropy });
  cardFaceCache.set(key, texture);
  return texture;
}

let cardBackTexture = null;

export function createCardBackTexture(anisotropy = 8) {
  if (cardBackTexture) return cardBackTexture;
  const { canvas, ctx } = makeSurface(384, 538, 512 / 384);
  const W = 384;
  const H = 538;
  const rng = mulberry32(20260721);

  const ground = ctx.createLinearGradient(0, 0, W, H);
  ground.addColorStop(0, '#0b2a21');
  ground.addColorStop(0.5, '#061812');
  ground.addColorStop(1, '#03100d');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 0, W, H);

  // Subtle crosshatched guilloche across the whole back.
  ctx.save();
  ctx.globalAlpha = 0.14;
  ctx.strokeStyle = GOLD_LIGHT;
  ctx.lineWidth = 0.7;
  for (let i = -H; i < W + H; i += 15) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + H, H);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i - H, H);
    ctx.stroke();
  }
  ctx.restore();

  // Border suite.
  for (const [inset, width, alpha] of [[10, 2.4, 0.95], [18, 0.8, 0.55], [24, 1.2, 0.7], [30, 0.5, 0.4]]) {
    ctx.strokeStyle = GOLD_LIGHT;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    roundRect(ctx, inset, inset, W - inset * 2, H - inset * 2, inset === 10 ? 16 : 11);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Quarter fans in each corner.
  for (const [ox, oy, sx, sy] of [[32, 32, 1, 1], [W - 32, 32, -1, 1], [32, H - 32, 1, -1], [W - 32, H - 32, -1, -1]]) {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(sx, sy);
    for (let r = 30; r <= 86; r += 14) {
      ctx.strokeStyle = 'rgba(215,182,120,0.34)';
      ctx.lineWidth = r === 72 ? 1.5 : 0.7;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0.05, Math.PI / 2 - 0.05);
      ctx.stroke();
    }
    for (let i = 0; i < 5; i += 1) {
      const a = 0.15 + (i / 4) * (Math.PI / 2 - 0.3);
      ctx.strokeStyle = 'rgba(215,182,120,0.35)';
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 30, Math.sin(a) * 30);
      ctx.lineTo(Math.cos(a) * 86, Math.sin(a) * 86);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Central art-deco cartouche.
  const cx = 192;
  const cy = 270;
  ctx.save();
  ctx.strokeStyle = 'rgba(215,182,120,0.7)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 135, 0, TAU);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(215,182,120,0.3)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.arc(cx, cy, 126, 0, TAU);
  ctx.stroke();
  for (let i = 0; i < 48; i += 1) {
    const a = (i / 48) * TAU;
    ctx.strokeStyle = i % 2 ? 'rgba(215,182,120,0.36)' : 'rgba(215,182,120,0.16)';
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 137, cy + Math.sin(a) * 137);
    ctx.lineTo(cx + Math.cos(a) * (i % 2 ? 156 : 164), cy + Math.sin(a) * (i % 2 ? 156 : 164));
    ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  ctx.moveTo(0, -112);
  ctx.lineTo(95, 0);
  ctx.lineTo(0, 112);
  ctx.lineTo(-95, 0);
  ctx.closePath();
  const diamondFill = ctx.createLinearGradient(-95, -112, 95, 112);
  diamondFill.addColorStop(0, '#11382c');
  diamondFill.addColorStop(1, '#061913');
  ctx.fillStyle = diamondFill;
  ctx.fill();
  ctx.strokeStyle = GOLD_LIGHT;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -97);
  ctx.lineTo(82, 0);
  ctx.lineTo(0, 97);
  ctx.lineTo(-82, 0);
  ctx.closePath();
  ctx.strokeStyle = 'rgba(215,182,120,0.42)';
  ctx.lineWidth = 0.8;
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = GOLD_LIGHT;
  ctx.font = `400 96px ${FONT_DISPLAY}`;
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  ctx.fillText('21', cx, cy + 5);
  ctx.restore();

  drawSpacedText(ctx, 'SALON', cx, cy - 63, `500 11px ${FONT_MONO}`, GOLD_LIGHT, 5.5);
  drawSpacedText(ctx, 'MONTRÉAL', cx, cy + 65, `500 9px ${FONT_MONO}`, GOLD_LIGHT, 3.8);

  // Crown and bottom flourish.
  ctx.strokeStyle = GOLD_LIGHT;
  ctx.fillStyle = GOLD_LIGHT;
  ctx.lineWidth = 1.4;
  for (const ySign of [-1, 1]) {
    const yy = cy + ySign * 148;
    ctx.beginPath();
    ctx.moveTo(cx - 62, yy);
    ctx.lineTo(cx - 18, yy);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 18, yy);
    ctx.lineTo(cx + 62, yy);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, yy - 6);
    ctx.lineTo(cx + 7, yy);
    ctx.lineTo(cx, yy + 6);
    ctx.lineTo(cx - 7, yy);
    ctx.closePath();
    ctx.fill();
  }
  drawSpacedText(ctx, 'MTLSPLAT', cx, H - 61, `500 9px ${FONT_MONO}`, 'rgba(215,182,120,0.72)', 4);

  // Gentle edge vignette.
  const vignette = ctx.createRadialGradient(cx, cy, 140, cx, cy, 340);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  cardBackTexture = canvasTexture(canvas, { anisotropy });
  return cardBackTexture;
}

/* ------------------------------------------------------------------------- */
/* Casino chips                                                               */
/* ------------------------------------------------------------------------- */

const chipTextureCache = new Map();

export function createChipTextures(denomination, anisotropy = 8) {
  if (chipTextureCache.has(denomination)) return chipTextureCache.get(denomination);
  const style = CHIP_STYLES[denomination] || CHIP_STYLES[25];

  // Top face.
  const top = makeSurface(256, 256, 2);
  {
    const { ctx } = top;
    const c = 128;
    const bg = ctx.createRadialGradient(c - 28, c - 34, 14, c, c, 128);
    bg.addColorStop(0, style.rim);
    bg.addColorStop(0.34, style.base);
    bg.addColorStop(1, style.dark);
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(c, c, 127, 0, TAU);
    ctx.fill();

    // Classic edge spots.
    for (let i = 0; i < 12; i += 1) {
      const a0 = (i / 12) * TAU + 0.025;
      const a1 = ((i + 0.58) / 12) * TAU - 0.025;
      ctx.beginPath();
      ctx.arc(c, c, 126, a0, a1);
      ctx.arc(c, c, 96, a1, a0, true);
      ctx.closePath();
      ctx.fillStyle = style.accent;
      ctx.globalAlpha = 0.93;
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.strokeStyle = style.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(c, c, 92, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(c, c, 84, 0, TAU);
    ctx.stroke();

    const inner = ctx.createRadialGradient(c - 22, c - 24, 4, c, c, 82);
    inner.addColorStop(0, style.base);
    inner.addColorStop(1, style.dark);
    ctx.fillStyle = inner;
    ctx.beginPath();
    ctx.arc(c, c, 80, 0, TAU);
    ctx.fill();

    ctx.strokeStyle = style.accent;
    ctx.globalAlpha = 0.32;
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 24; i += 1) {
      const a = (i / 24) * TAU;
      ctx.beginPath();
      ctx.moveTo(c + Math.cos(a) * 73, c + Math.sin(a) * 73);
      ctx.lineTo(c + Math.cos(a) * 79, c + Math.sin(a) * 79);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = style.accent;
    ctx.font = `500 10px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SALON 21', c, c - 50);
    ctx.beginPath();
    ctx.moveTo(c - 42, c - 50);
    ctx.lineTo(c - 66, c - 50);
    ctx.moveTo(c + 42, c - 50);
    ctx.lineTo(c + 66, c - 50);
    ctx.strokeStyle = style.accent;
    ctx.lineWidth = 1;
    ctx.stroke();

    let label = denomination >= 1000 ? '1K' : String(denomination);
    let size = label.length >= 3 ? 64 : 88;
    if (denomination === 5) label = '5';
    ctx.fillStyle = style.ink;
    ctx.font = `${size}px ${FONT_DISPLAY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.fillText(label, c, c + 5);
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    ctx.fillStyle = style.ink;
    ctx.globalAlpha = 0.82;
    ctx.font = `500 9px ${FONT_MONO}`;
    ctx.fillText('MONTREAL', c, c + 55);
    ctx.globalAlpha = 1;

    ctx.fillStyle = style.accent;
    for (const dx of [-34, 34]) {
      ctx.beginPath();
      ctx.arc(c + dx, c + 50, 2.2, 0, TAU);
      ctx.fill();
    }

    // Rim bevel highlight.
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(c, c, 122, Math.PI * 1.06, Math.PI * 1.62);
    ctx.stroke();
  }

  // Side wall: repeating edge stripes.
  const side = makeSurface(1024, 64, 1);
  {
    const { ctx } = side;
    ctx.fillStyle = style.base;
    ctx.fillRect(0, 0, 1024, 64);
    const xgrad = ctx.createLinearGradient(0, 0, 0, 64);
    xgrad.addColorStop(0, 'rgba(0,0,0,0.35)');
    xgrad.addColorStop(0.22, 'rgba(255,255,255,0.13)');
    xgrad.addColorStop(0.5, 'rgba(255,255,255,0.02)');
    xgrad.addColorStop(0.82, 'rgba(0,0,0,0.18)');
    xgrad.addColorStop(1, 'rgba(0,0,0,0.48)');
    ctx.fillStyle = xgrad;
    ctx.fillRect(0, 0, 1024, 64);
    for (let i = 0; i < 24; i += 1) {
      const x = (i / 24) * 1024;
      ctx.fillStyle = style.accent;
      ctx.globalAlpha = 0.94;
      ctx.fillRect(x, 0, 22, 64);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(0, 8, 1024, 3);
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.fillRect(0, 30, 1024, 4);
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.fillRect(0, 56, 1024, 8);
  }

  const result = {
    top: canvasTexture(top.canvas, { anisotropy }),
    side: canvasTexture(side.canvas, { anisotropy, wrapS: THREE.RepeatWrapping }),
  };
  chipTextureCache.set(denomination, result);
  return result;
}

/* ------------------------------------------------------------------------- */
/* Baize, marquee, skyline, rug                                               */
/* ------------------------------------------------------------------------- */

export function createFeltTexture(anisotropy = 8) {
  const W = 2048;
  const H = 1328;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const field = ctx.createLinearGradient(0, 0, 0, H);
  field.addColorStop(0, '#0a2b22');
  field.addColorStop(0.38, '#0d392c');
  field.addColorStop(0.72, '#0a3327');
  field.addColorStop(1, '#06241c');
  ctx.fillStyle = field;
  ctx.fillRect(0, 0, W, H);

  const lightPool = ctx.createRadialGradient(W * 0.5, H * 0.42, 80, W * 0.5, H * 0.46, W * 0.62);
  lightPool.addColorStop(0, 'rgba(38,112,86,0.34)');
  lightPool.addColorStop(0.5, 'rgba(22,77,58,0.12)');
  lightPool.addColorStop(1, 'rgba(0,0,0,0.2)');
  ctx.fillStyle = lightPool;
  ctx.fillRect(0, 0, W, H);

  // Baize grain — an alpha noise tile.
  const noise = document.createElement('canvas');
  noise.width = 180;
  noise.height = 180;
  const nctx = noise.getContext('2d');
  const nimg = nctx.createImageData(180, 180);
  const nrng = mulberry32(2181);
  for (let i = 0; i < nimg.data.length; i += 4) {
    const value = 120 + Math.floor(nrng() * 120);
    nimg.data[i] = value;
    nimg.data[i + 1] = value;
    nimg.data[i + 2] = value;
    nimg.data[i + 3] = 30 + Math.floor(nrng() * 28);
  }
  nctx.putImageData(nimg, 0, 0);
  const pattern = ctx.createPattern(noise, 'repeat');
  ctx.save();
  ctx.globalAlpha = 0.33;
  ctx.fillStyle = pattern;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // Sparse soft fibres.
  const frng = mulberry32(1984);
  for (let i = 0; i < 520; i += 1) {
    const x = frng() * W;
    const y = frng() * H;
    const len = 8 + frng() * 40;
    const ang = frng() * TAU;
    ctx.strokeStyle = frng() > 0.5 ? 'rgba(185,221,192,0.036)' : 'rgba(0,0,0,0.06)';
    ctx.lineWidth = 1 + frng() * 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(ang) * len * 0.5 + 3, y + Math.sin(ang) * len * 0.5, x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }

  // Gold perimeter rules that echo the padded rail.
  for (const [inset, width, alpha] of [[54, 3, 0.55], [68, 1, 0.26], [82, 1.2, 0.18]]) {
    ctx.save();
    superellipsePath(ctx, W / 2, H / 2, W / 2 - inset, H / 2 - inset, 2.8);
    ctx.strokeStyle = `rgba(212,184,125,${alpha})`;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
  }

  // Very faint geometric lozenges around the field.
  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.strokeStyle = '#d6bd85';
  ctx.lineWidth = 1.2;
  for (const side of [-1, 1]) {
    for (let k = 0; k < 4; k += 1) {
      const x = W / 2 + side * (W * 0.315 + k * 22);
      const y = H * 0.41 + (k % 2) * 20;
      ctx.beginPath();
      ctx.moveTo(x, y - 22);
      ctx.lineTo(x + 11, y);
      ctx.lineTo(x, y + 22);
      ctx.lineTo(x - 11, y);
      ctx.closePath();
      ctx.stroke();
    }
  }
  ctx.restore();

  // House wordmark, velvet-subtle at the dealer's end of the table.
  const cx = W / 2;
  drawSpacedText(ctx, 'SALON 21', cx, H * 0.125, `400 86px ${FONT_DISPLAY}`, 'rgba(225,198,142,0.38)', 12);
  ctx.strokeStyle = 'rgba(225,198,142,0.26)';
  ctx.lineWidth = 1.6;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx + side * 230, H * 0.126);
    ctx.lineTo(cx + side * 430, H * 0.126);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + side * 448, H * 0.126 - 7);
    ctx.lineTo(cx + side * 455, H * 0.126);
    ctx.lineTo(cx + side * 448, H * 0.126 + 7);
    ctx.lineTo(cx + side * 441, H * 0.126);
    ctx.closePath();
    ctx.fillStyle = 'rgba(225,198,142,0.34)';
    ctx.fill();
  }
  drawSpacedText(ctx, 'MONTRÉAL  ·  BLACKJACK AFTER DARK', cx, H * 0.125 + 58, `500 16px ${FONT_MONO}`, 'rgba(225,198,142,0.29)', 4.2);

  // Classic curved house notices, readable from the player's seat.
  drawArcText(
    ctx,
    'BLACKJACK PAYS 3 TO 2',
    cx,
    H * 0.22,
    H * 0.696,
    Math.PI / 2,
    `600 43px ${FONT_SANS}`,
    'rgba(233,213,170,0.76)',
    6.4,
  );
  drawArcText(
    ctx,
    'DEALER MUST DRAW TO 16  ·  STAND ON ALL 17s',
    cx,
    H * 0.22,
    H * 0.646,
    Math.PI / 2,
    `500 20px ${FONT_MONO}`,
    'rgba(233,213,170,0.48)',
    3.6,
  );

  // Brushed edge shadow.
  ctx.save();
  superellipsePath(ctx, cx, H / 2, W / 2 - 10, H / 2 - 10, 2.8);
  ctx.strokeStyle = 'rgba(0,0,0,0.55)';
  ctx.lineWidth = 26;
  ctx.stroke();
  ctx.restore();

  return canvasTexture(canvas, { anisotropy, srgb: true });
}

export function createSignTexture(anisotropy = 8) {
  const W = 1024;
  const H = 512;
  const { canvas, ctx } = makeSurface(W, H, 1.5);

  // Art-deco rays rising behind the marquee.
  ctx.save();
  const fanX = W / 2;
  const fanY = H + 16;
  for (let i = 0; i < 25; i += 1) {
    const a = Math.PI + (i / 24) * Math.PI;
    const r0 = 268 + (i % 3) * 8;
    const r1 = 500;
    ctx.strokeStyle = 'rgba(214,180,111,0.8)';
    ctx.globalAlpha = i % 2 ? 0.12 : 0.2;
    ctx.lineWidth = i % 2 ? 1.2 : 2;
    ctx.beginPath();
    ctx.moveTo(fanX + Math.cos(a) * r0, fanY + Math.sin(a) * r0);
    ctx.lineTo(fanX + Math.cos(a) * r1, fanY + Math.sin(a) * r1);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  for (const radius of [296, 340, 386]) {
    ctx.strokeStyle = 'rgba(222,190,122,0.28)';
    ctx.lineWidth = radius === 340 ? 2 : 1;
    ctx.beginPath();
    ctx.arc(fanX, fanY, radius, Math.PI * 1.06, Math.PI * 1.94);
    ctx.stroke();
  }
  ctx.restore();

  // Side pinstripes and corner lozenges.
  ctx.save();
  ctx.strokeStyle = 'rgba(222,190,122,0.42)';
  ctx.lineWidth = 1.4;
  for (const x of [58, 70, 954, 966]) {
    ctx.beginPath();
    ctx.moveTo(x, 138);
    ctx.lineTo(x, 414);
    ctx.stroke();
  }
  for (const [x, y] of [[64, 112], [960, 112], [64, 436], [960, 436]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-8, -8, 16, 16);
    ctx.restore();
  }
  ctx.restore();

  // Glowing lettering.
  const glow = (blur, color) => {
    ctx.shadowBlur = blur;
    ctx.shadowColor = color;
  };
  drawSpacedText(ctx, 'SALON', W / 2, 103, `600 50px ${FONT_SANS}`, '#f4dfb2', 26);
  glow(34, '#f6bd68');
  drawSpacedText(ctx, 'SALON', W / 2, 103, `600 50px ${FONT_SANS}`, '#f7e5c0', 26);

  glow(46, '#ffb35b');
  ctx.fillStyle = '#ffdf9e';
  ctx.font = `400 244px ${FONT_DISPLAY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('21', W / 2, 288);
  glow(14, '#ffe7ae');
  ctx.fillStyle = '#fff0cc';
  ctx.fillText('21', W / 2, 288);
  ctx.shadowBlur = 0;

  // Little flanking ornaments.
  ctx.strokeStyle = 'rgba(242,211,150,0.86)';
  ctx.fillStyle = 'rgba(242,211,150,0.9)';
  ctx.lineWidth = 1.5;
  for (const side of [-1, 1]) {
    const x0 = W / 2 + side * 160;
    const x1 = W / 2 + side * 308;
    ctx.beginPath();
    ctx.moveTo(x0, 292);
    ctx.lineTo(x1, 292);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x1 + side * 10, 285);
    ctx.lineTo(x1 + side * 18, 292);
    ctx.lineTo(x1 + side * 10, 299);
    ctx.lineTo(x1 + side * 2, 292);
    ctx.closePath();
    ctx.fill();
  }

  glow(14, '#f5ae54');
  drawSpacedText(ctx, 'MONTRÉAL  ·  BLACKJACK AFTER DARK', W / 2, 451, `500 17px ${FONT_MONO}`, 'rgba(243,218,170,0.88)', 4.6);
  ctx.shadowBlur = 0;

  // Dark edge fade so the panel dissolves into the wall.
  const fade = ctx.createLinearGradient(0, 0, W, 0);
  fade.addColorStop(0, 'rgba(0,0,0,0)');
  fade.addColorStop(0.06, 'rgba(0,0,0,1)');
  fade.addColorStop(0.94, 'rgba(0,0,0,1)');
  fade.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalCompositeOperation = 'destination-in';
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, W, H);
  const fadeV = ctx.createLinearGradient(0, 0, 0, H);
  fadeV.addColorStop(0, 'rgba(0,0,0,0)');
  fadeV.addColorStop(0.13, 'rgba(0,0,0,1)');
  fadeV.addColorStop(0.86, 'rgba(0,0,0,1)');
  fadeV.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = fadeV;
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';

  return canvasTexture(canvas, { anisotropy });
}

function paintWindows(ctx, rng, bx, bw, top, bottom, warmth = 1) {
  const cellW = 9;
  const cellH = 13;
  const cols = Math.max(1, Math.floor((bw - 14) / cellW));
  const rows = Math.max(1, Math.floor((bottom - top - 16) / cellH));
  const offset = (bw - cols * cellW) / 2;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if (rng() < 0.43) continue;
      const lit = rng();
      ctx.globalAlpha = 0.28 + rng() * 0.6;
      ctx.fillStyle = lit < 0.68 ? `rgb(255,${188 + Math.floor(rng() * 35)},${112 + Math.floor(rng() * 35)})` : 'rgb(150,205,205)';
      ctx.fillRect(bx + offset + c * cellW + 2, top + 12 + r * cellH, 3.6, 5.2);
    }
  }
  ctx.globalAlpha = 1;
  if (warmth > 0) {
    const glow = ctx.createLinearGradient(0, top, 0, bottom);
    glow.addColorStop(0, 'rgba(255,163,84,0)');
    glow.addColorStop(1, 'rgba(255,150,72,0.11)');
    ctx.fillStyle = glow;
    ctx.fillRect(bx + 3, top, bw - 6, bottom - top);
  }
}

export function createSkylineTexture(variant = 0, anisotropy = 8) {
  const W = 768;
  const H = 1280;
  const { canvas, ctx } = makeSurface(W, H, 1.5);
  const rng = mulberry32(882 + variant * 171);

  // Night sky: deep ink at the zenith, a smoky violet-blue band near the city.
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#061019');
  sky.addColorStop(0.33, '#0c1c29');
  sky.addColorStop(0.55, '#182b3b');
  sky.addColorStop(0.7, '#3e3e45');
  sky.addColorStop(0.83, '#603f35');
  sky.addColorStop(1, '#120f12');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Stars.
  for (let i = 0; i < 140; i += 1) {
    const y = rng() * H * 0.5;
    ctx.fillStyle = `rgba(220,235,244,${0.12 + rng() * 0.42})`;
    ctx.fillRect(rng() * W, y, rng() > 0.85 ? 2 : 1, rng() > 0.88 ? 2 : 1);
  }

  // Moon and a halo of thin cloud.
  const mx = variant === 0 ? 540 : 222;
  const my = variant === 0 ? 160 : 138;
  const halo = ctx.createRadialGradient(mx, my, 8, mx, my, 150);
  halo.addColorStop(0, 'rgba(225,226,208,0.28)');
  halo.addColorStop(0.25, 'rgba(168,195,201,0.13)');
  halo.addColorStop(1, 'rgba(80,120,140,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(mx - 160, my - 160, 320, 320);
  ctx.fillStyle = '#d7d8c6';
  ctx.beginPath();
  ctx.arc(mx, my, 35, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(100,130,147,0.2)';
  for (const [dx, dy, rr] of [[-9, -6, 7], [11, 9, 5], [-15, 12, 4], [14, -10, 4]]) {
    ctx.beginPath();
    ctx.arc(mx + dx, my + dy, rr, 0, TAU);
    ctx.fill();
  }
  // Long bruised clouds.
  ctx.save();
  ctx.filter = 'blur(14px)';
  for (let i = 0; i < 8; i += 1) {
    ctx.fillStyle = i % 2 ? 'rgba(54,80,101,0.22)' : 'rgba(15,28,42,0.48)';
    ctx.beginPath();
    ctx.ellipse(rng() * W, 240 + rng() * 380, 120 + rng() * 140, 22 + rng() * 22, -0.12, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // Distant ridge and soft far buildings.
  ctx.fillStyle = '#0c1c26';
  ctx.beginPath();
  ctx.moveTo(0, 880);
  ctx.bezierCurveTo(140, 795, 250, 850, 390, 806);
  ctx.bezierCurveTo(540, 790, 640, 835, 768, 790);
  ctx.lineTo(768, 1280);
  ctx.lineTo(0, 1280);
  ctx.closePath();
  ctx.fill();
  let x = -12;
  while (x < W) {
    const w = 34 + rng() * 46;
    const h = 110 + rng() * 190;
    const top = 985 - h;
    ctx.fillStyle = rng() > 0.5 ? '#0b1923' : '#0a1620';
    ctx.fillRect(x, top, w, H - top);
    paintWindows(ctx, rng, x, w, top, H, 0.5);
    x += w + rng() * 12;
  }

  // Mid-ground landmarks. Each window is a slightly different crop of the city.
  ctx.save();
  if (variant === 0) {
    // Marriott Château Champlain's repeating arches.
    const bx = 34;
    const by = 574;
    const bw = 106;
    ctx.fillStyle = '#0b1d26';
    ctx.fillRect(bx, by, bw, 520);
    for (let row = 0; row < 15; row += 1) {
      for (let col = 0; col < 6; col += 1) {
        const ax = bx + 9 + col * 15;
        const ay = by + 16 + row * 29;
        ctx.strokeStyle = `rgba(128,174,172,${0.22 + (row % 3) * 0.06})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(ax + 4, ay + 8, 4.4, Math.PI, 0);
        ctx.lineTo(ax + 8.4, ay + 12);
        ctx.moveTo(ax, ay + 8);
        ctx.lineTo(ax, ay + 12);
        ctx.stroke();
      }
    }
    ctx.fillStyle = 'rgba(255,211,150,0.34)';
    ctx.fillRect(bx + 12, by + 498, 82, 5);
  } else {
    // Place Ville-Marie, a quiet lit cross.
    const bx = 108;
    const by = 448;
    const bw = 98;
    ctx.fillStyle = '#08161f';
    ctx.fillRect(bx, by, bw, 620);
    for (let c = 0; c < 7; c += 1) {
      ctx.fillStyle = c % 2 ? 'rgba(214,171,108,0.27)' : 'rgba(107,151,164,0.18)';
      for (let r = 0; r < 28; r += 1) {
        if (rng() < 0.2) continue;
        ctx.fillRect(bx + 8 + c * 12, by + 14 + r * 21, 5, 11);
      }
    }
    ctx.shadowColor = '#fff4d3';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#f8f1dc';
    ctx.fillRect(bx + bw / 2 - 2.5, by - 48, 5, 62);
    ctx.fillRect(bx + bw / 2 - 20, by - 28, 40, 5);
  }

  if (variant === 0) {
    // Farine Five Roses sign on a steel roof.
    const sx = 170;
    const sy = 486;
    ctx.strokeStyle = '#0a1318';
    ctx.lineWidth = 8;
    for (const px of [sx + 20, sx + 150, sx + 284]) {
      ctx.beginPath();
      ctx.moveTo(px, sy + 42);
      ctx.lineTo(px, 690);
      ctx.stroke();
    }
    ctx.fillStyle = '#0a1116';
    ctx.fillRect(sx - 16, 688, 360, 520);
    ctx.fillStyle = 'rgba(221,173,108,0.2)';
    for (let c = 0; c < 20; c += 1) {
      for (let r = 0; r < 23; r += 1) {
        if (rng() < 0.55) continue;
        ctx.fillRect(sx - 4 + c * 16, 708 + r * 20, 5, 7);
      }
    }
    ctx.shadowColor = '#ff4e3a';
    ctx.shadowBlur = 22;
    ctx.fillStyle = '#ff7b5e';
    ctx.font = `600 45px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FARINE', sx + 162, sy + 12);
    ctx.shadowBlur = 10;
    ctx.font = `500 14px ${FONT_MONO}`;
    ctx.fillStyle = '#ff9b76';
    ctx.fillText('F I V E   R O S E S', sx + 162, sy + 45);
    ctx.shadowBlur = 0;
  } else {
    // The leaning tower and doughnut roof of the Olympic Stadium.
    ctx.save();
    ctx.translate(610, 970);
    ctx.rotate(-0.23);
    ctx.fillStyle = '#0c1e28';
    ctx.strokeStyle = 'rgba(130,158,160,0.22)';
    ctx.lineWidth = 2;
    roundRect(ctx, -18, -490, 36, 590, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(203,170,112,0.23)';
    for (let r = 0; r < 22; r += 1) ctx.fillRect(-14, -470 + r * 24, 28, 8);
    ctx.restore();
    ctx.fillStyle = '#091820';
    ctx.beginPath();
    ctx.ellipse(638, 980, 152, 74, -0.08, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(182,155,108,0.25)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(638, 980, 152, 74, -0.08, Math.PI, TAU);
    ctx.stroke();
    ctx.fillStyle = 'rgba(18,20,24,0.7)';
    ctx.beginPath();
    ctx.ellipse(638, 992, 102, 46, -0.08, 0, TAU);
    ctx.fill();
    // A little Biosphere lattice on the left.
    ctx.strokeStyle = 'rgba(220,157,102,0.4)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath();
      ctx.arc(196, 738, 34 + i * 15, Math.PI, TAU);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(130, 738);
    ctx.lineTo(262, 738);
    ctx.stroke();
  }
  ctx.restore();

  // Foreground silhouettes and a warm, alive street glow.
  const xEnd = variant === 0 ? 712 : 470;
  const towerW = 58;
  ctx.fillStyle = '#061219';
  ctx.fillRect(xEnd, 438, towerW, 640);
  ctx.fillStyle = 'rgba(237,189,120,0.26)';
  for (let r = 0; r < 26; r += 1) ctx.fillRect(xEnd + 10, 454 + r * 20, towerW - 20, 7);
  ctx.fillStyle = '#081319';
  ctx.fillRect(xEnd + 15, 406, 28, 32);
  ctx.fillStyle = 'rgba(255,214,151,0.7)';
  ctx.fillRect(xEnd + 25, 385, 3, 56);

  const street = ctx.createLinearGradient(0, 900, 0, 1280);
  street.addColorStop(0, 'rgba(8,17,24,0)');
  street.addColorStop(0.35, 'rgba(8,16,21,0.35)');
  street.addColorStop(1, 'rgba(3,9,12,0.94)');
  ctx.fillStyle = street;
  ctx.fillRect(0, 900, W, 380);

  // Bokeh lights and a thread of light along rue Notre-Dame.
  const lights = ['#ffc06e', '#ff9362', '#f5d8a4', '#83c5c2', '#ee6e66'];
  for (let i = 0; i < 46; i += 1) {
    const lx = rng() * W;
    const ly = 1000 + rng() * 210;
    const rad = 2 + rng() * 6;
    const col = lights[Math.floor(rng() * lights.length)];
    ctx.save();
    ctx.globalAlpha = 0.25 + rng() * 0.5;
    ctx.shadowColor = col;
    ctx.shadowBlur = 16;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(lx, ly, rad, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  ctx.strokeStyle = 'rgba(255,194,112,0.68)';
  ctx.shadowColor = '#ffb866';
  ctx.shadowBlur = 14;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, 1080);
  ctx.bezierCurveTo(170, 1045, 320, 1100, 480, 1074);
  ctx.bezierCurveTo(590, 1054, 680, 1076, 768, 1060);
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Rain on the glass — a handful of long diagonal streaks in the texture.
  for (let i = 0; i < 75; i += 1) {
    const rx = rng() * W;
    const ry = rng() * H * 0.82;
    const len = 22 + rng() * 60;
    ctx.strokeStyle = `rgba(198,224,228,${0.035 + rng() * 0.08})`;
    ctx.lineWidth = 1 + rng() * 1.2;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - len * 0.22, ry + len);
    ctx.stroke();
  }

  // Window-edge darkness.
  const edge = ctx.createLinearGradient(0, 0, W, 0);
  edge.addColorStop(0, 'rgba(2,7,10,0.64)');
  edge.addColorStop(0.12, 'rgba(2,7,10,0)');
  edge.addColorStop(0.88, 'rgba(2,7,10,0)');
  edge.addColorStop(1, 'rgba(2,7,10,0.64)');
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, W, H);
  const topShade = ctx.createLinearGradient(0, 0, 0, H);
  topShade.addColorStop(0, 'rgba(2,7,10,0.35)');
  topShade.addColorStop(0.3, 'rgba(2,7,10,0)');
  topShade.addColorStop(1, 'rgba(2,7,10,0.25)');
  ctx.fillStyle = topShade;
  ctx.fillRect(0, 0, W, H);

  return canvasTexture(canvas, { anisotropy });
}

export function createRugTexture(anisotropy = 8) {
  const W = 1024;
  const H = 720;
  const { canvas, ctx } = makeSurface(W, H, 1);
  const bg = ctx.createRadialGradient(W / 2, H / 2, 80, W / 2, H / 2, W * 0.65);
  bg.addColorStop(0, '#11221b');
  bg.addColorStop(0.55, '#0a1512');
  bg.addColorStop(1, '#030706');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.strokeStyle = 'rgba(195,160,100,0.36)';
  ctx.lineWidth = 3;
  ctx.strokeRect(-W / 2 + 32, -H / 2 + 32, W - 64, H - 64);
  ctx.strokeStyle = 'rgba(195,160,100,0.16)';
  ctx.lineWidth = 1;
  ctx.strokeRect(-W / 2 + 48, -H / 2 + 48, W - 96, H - 96);
  ctx.strokeRect(-W / 2 + 66, -H / 2 + 66, W - 132, H - 132);

  // A giant sunburst medallion hidden mostly beneath the table.
  for (let i = 0; i < 58; i += 1) {
    const a = (i / 58) * TAU;
    ctx.strokeStyle = i % 2 ? 'rgba(198,162,101,0.10)' : 'rgba(198,162,101,0.19)';
    ctx.lineWidth = i % 2 ? 1 : 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 185, Math.sin(a) * 120);
    ctx.lineTo(Math.cos(a) * 520, Math.sin(a) * 365);
    ctx.stroke();
  }
  for (const r of [220, 290, 370]) {
    ctx.strokeStyle = 'rgba(198,162,101,0.16)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, r, r * 0.66, 0, 0, TAU);
    ctx.stroke();
  }

  // Repeating deco triangles around the rim.
  ctx.strokeStyle = 'rgba(198,162,101,0.22)';
  ctx.lineWidth = 1.4;
  for (let i = -12; i <= 12; i += 1) {
    const x = i * 38;
    for (const side of [-1, 1]) {
      const y = side * (H / 2 - 79);
      ctx.beginPath();
      ctx.moveTo(x - 14, y);
      ctx.lineTo(x, y + side * 18);
      ctx.lineTo(x + 14, y);
      ctx.stroke();
    }
  }
  ctx.restore();
  return canvasTexture(canvas, { anisotropy });
}

export function createDotTexture() {
  const { canvas, ctx } = makeSurface(64, 64, 1);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,244,220,1)');
  g.addColorStop(0.22, 'rgba(255,228,182,0.82)');
  g.addColorStop(0.6, 'rgba(255,206,140,0.18)');
  g.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return canvasTexture(canvas, { anisotropy: 1 });
}
