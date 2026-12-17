import { CUSTOM_FONT_STYLES, MERCH_COLORS, TEXT_INK_COLORS } from '../../../data/merchData';

function wrapLines(ctx, text, maxWidth) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (let i = 0; i < words.length; i += 1) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = words[i];
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : ['DESTINY'];
}

export function drawDecalCanvas(canvas, config) {
  const {
    text = 'GRACE & PURPOSE',
    fontStyleId = 'space',
    colorId = 'espresso',
    textColorId = 'auto',
    placement = 'Front Chest',
    offsetX = 0,
    offsetY = 0,
    textScale = 1,
    rotationDeg = 0,
    guideBox = true,
  } = config;

  const size = 512;
  if (canvas.width !== size || canvas.height !== size) {
    canvas.width = size;
    canvas.height = size;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, size, size);

  const baseColor = MERCH_COLORS.find((c) => c.id === colorId) || MERCH_COLORS[0];
  const inkOption = TEXT_INK_COLORS.find((t) => t.id === textColorId);
  const fillHex = inkOption && inkOption.hex ? inkOption.hex : baseColor.ink;
  const fontObj = CUSTOM_FONT_STYLES.find((f) => f.id === fontStyleId) || CUSTOM_FONT_STYLES[0];

  // Determine anchor position inside 512x512 decal area based on placement
  let anchorX = size * 0.5;
  let anchorY = size * 0.42;
  let maxTextWidth = size * 0.62;
  let baseFontSize = 44;

  const p = placement.toLowerCase();
  if (p.includes('left bottom')) {
    anchorX = size * 0.28;
    anchorY = size * 0.78;
    maxTextWidth = size * 0.34;
    baseFontSize = 30;
  } else if (p.includes('right bottom')) {
    anchorX = size * 0.72;
    anchorY = size * 0.78;
    maxTextWidth = size * 0.34;
    baseFontSize = 30;
  } else if (p.includes('pocket')) {
    anchorX = size * 0.64;
    anchorY = size * 0.36;
    maxTextWidth = size * 0.24;
    baseFontSize = 24;
  } else if (p.includes('right arm') || p.includes('corner')) {
    anchorX = size * 0.5;
    anchorY = size * 0.5;
    maxTextWidth = size * 0.66;
    baseFontSize = 38;
  } else if (p.includes('full back') || p.includes('back')) {
    anchorX = size * 0.5;
    anchorY = size * 0.45;
    maxTextWidth = size * 0.72;
    baseFontSize = 52;
  } else if (p.includes('upper barrel') || p.includes('lower barrel') || p.includes('clip')) {
    anchorX = p.includes('upper') ? size * 0.36 : p.includes('lower') ? size * 0.66 : size * 0.5;
    anchorY = size * 0.5;
    maxTextWidth = size * 0.62;
    baseFontSize = 32;
  }

  // Apply Canva-style user adjustments
  const finalX = anchorX + offsetX * 1.4;
  const finalY = anchorY + offsetY * 1.4;
  const fontSize = Math.max(16, Math.min(86, Math.round(baseFontSize * textScale)));

  ctx.save();
  ctx.translate(finalX, finalY);
  ctx.rotate((rotationDeg * Math.PI) / 180);

  ctx.font = `${fontObj.weight} ${fontSize}px ${fontObj.fontFamily}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const cleanText = (text || '').trim() || 'DESTINY';
  const lines = wrapLines(ctx, cleanText, maxTextWidth);
  const lineHeight = fontSize * 1.18;
  const totalHeight = lines.length * lineHeight;

  // Subtle Canva-style dashed selection guide box around active placement
  if (guideBox) {
    const boxW = Math.min(maxTextWidth + 28, size * 0.86);
    const boxH = Math.max(54, totalHeight + 24);
    ctx.strokeStyle = 'rgba(224, 90, 51, 0.55)';
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 5]);
    ctx.strokeRect(-boxW / 2, -boxH / 2, boxW, boxH);
    ctx.setLineDash([]);
  }

  ctx.fillStyle = fillHex;
  ctx.shadowColor = fillHex === '#1C1512' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.22)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 2;

  lines.forEach((line, idx) => {
    const y = -totalHeight / 2 + lineHeight * (idx + 0.5);
    ctx.fillText(line, 0, y);
  });

  ctx.restore();
}
