// Small canvas helpers shared by the room, locks, keypad, dial and inventory.
export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function fillRound(ctx, x, y, w, h, r, color) {
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function strokeRound(ctx, x, y, w, h, r, color, width = 2) {
  roundRect(ctx, x, y, w, h, r);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function text(ctx, str, x, y, size, color, align = 'left', weight = '600', font = 'Georgia, serif') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

export function plaque(ctx, cx, y, label, open = false) {
  ctx.font = '700 13px system-ui, sans-serif';
  const w = ctx.measureText(label).width + 22;
  fillRound(ctx, cx - w / 2, y, w, 24, 12, open ? 'rgba(46,125,79,0.92)' : 'rgba(12,20,24,0.82)');
  strokeRound(ctx, cx - w / 2, y, w, 24, 12, open ? '#8fe3ae' : '#d9b36c', 1.5);
  text(ctx, label, cx, y + 13, 13, open ? '#eafff0' : '#f3d9a0', 'center', '700', 'system-ui, sans-serif');
}

export function drawPadlockIcon(ctx, cx, cy, scale, open, body = '#d9b36c') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#e8e2d4';
  ctx.lineWidth = 5;
  ctx.beginPath();
  if (open) ctx.arc(6, -8, 11, Math.PI * 0.95, Math.PI * 2.05);
  else ctx.arc(0, -8, 11, Math.PI, Math.PI * 2);
  ctx.stroke();
  fillRound(ctx, -16, -8, 32, 28, 5, body);
  ctx.fillStyle = '#26313a';
  ctx.beginPath(); ctx.arc(0, 4, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(-2, 4, 4, 9);
  ctx.restore();
}

export function drawBrassKeyIcon(ctx, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.5);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#f0c75e';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(-14, 0, 10, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(26, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(18, 10); ctx.moveTo(26, 0); ctx.lineTo(26, 13); ctx.stroke();
  ctx.restore();
}

export function drawCrankIcon(ctx, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#cfd8dc';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-20, 12); ctx.lineTo(2, 12); ctx.lineTo(2, -12); ctx.lineTo(20, -12); ctx.stroke();
  ctx.fillStyle = '#8d6e63';
  roundRect(ctx, 12, -19, 18, 14, 6); ctx.fill();
  ctx.restore();
}

export function drawNoteIcon(ctx, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.08);
  ctx.scale(scale, scale);
  fillRound(ctx, -16, -20, 32, 40, 3, '#f3e5c3');
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-10, -10 + i * 8); ctx.lineTo(10 - (i % 2) * 5, -10 + i * 8); ctx.stroke();
  }
  ctx.restore();
}

export function drawGearIcon(ctx, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#c9a227';
  for (let i = 0; i < 8; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 4);
    ctx.fillRect(-4, -22, 8, 10);
    ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#26313a';
  ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function wrapText(ctx, str, x, y, maxWidth, lineHeight, size, color, align = 'left') {
  ctx.font = `600 ${size}px Georgia, serif`;
  const words = str.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      text(ctx, line, x, yy, size, color, align);
      line = word;
      yy += lineHeight;
    } else line = test;
  }
  if (line) text(ctx, line, x, yy, size, color, align);
  return yy;
}
