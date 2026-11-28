/* Renderizadores Canvas 2D modulares para diagramas EXCOBA (Matemáticas, Física, Geografía e Historia). */
(function (root) {
  'use strict';

  function arrow(ctx, x1, y1, x2, y2, color = '#ffc12b', lw = 2.5) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const head = 9;
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.45), y2 - head * Math.sin(ang - 0.45));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.45), y2 - head * Math.sin(ang + 0.45));
    ctx.closePath(); ctx.fill();
  }

  function lbl(ctx, text, x, y, color = '#fff', size = 12, align = 'center', bold = false) {
    ctx.fillStyle = color;
    ctx.font = `${bold ? 'bold ' : ''}${size}px Arial`;
    ctx.textAlign = align;
    ctx.fillText(String(text || ''), x, y);
  }

  function drawGeometry2d(ctx, W, H, spec) {
    const shape = spec.shape || 'triangle';
    const d = spec.dims || {};
    ctx.strokeStyle = '#2bc1ff'; ctx.fillStyle = 'rgba(43,193,255,0.13)'; ctx.lineWidth = 2.5;

    if (shape === 'right-triangle') {
      ctx.beginPath(); ctx.moveTo(110, 200); ctx.lineTo(350, 200); ctx.lineTo(110, 62); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ffc12b'; ctx.lineWidth = 1.8;
      ctx.strokeRect(110, 184, 16, 16);
      lbl(ctx, d.a || 'a', 76, 134, '#fff', 13, 'center', true);
      lbl(ctx, d.b || 'b', 230, 222, '#fff', 13, 'center', true);
      lbl(ctx, d.c || 'c = ?', 252, 118, '#ffc12b', 14, 'left', true);
      if (d.angle) lbl(ctx, d.angle, 304, 192, '#00d8b3', 12, 'center', true);
    } else if (shape === 'triangle') {
      ctx.beginPath(); ctx.moveTo(100, 198); ctx.lineTo(380, 198); ctx.lineTo(220, 60); ctx.closePath();
      ctx.fill(); ctx.stroke();
      if (d.h) {
        ctx.strokeStyle = '#ffc12b'; ctx.setLineDash([5, 4]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(220, 60); ctx.lineTo(220, 198); ctx.stroke(); ctx.setLineDash([]);
        lbl(ctx, d.h, 250, 134, '#ffc12b', 13, 'left', true);
      }
      if (d.a) lbl(ctx, d.a, 144, 122, '#e2e8f0', 13, 'right', true);
      if (d.b) lbl(ctx, d.b, 240, 220, '#fff', 13, 'center', true);
      if (d.c) lbl(ctx, d.c, 316, 122, '#ffc12b', 13, 'left', true);
      if (d.angle) lbl(ctx, d.angle, 148, 190, '#00d8b3', 12, 'center', true);
      if (d.angle2) lbl(ctx, d.angle2, 326, 190, '#00d8b3', 12, 'center', true);
    } else if (shape === 'trapezoid') {
      ctx.beginPath(); ctx.moveTo(150, 68); ctx.lineTo(330, 68); ctx.lineTo(390, 192); ctx.lineTo(90, 192); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ffc12b'; ctx.setLineDash([5, 4]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(150, 68); ctx.lineTo(150, 192); ctx.stroke(); ctx.setLineDash([]);
      lbl(ctx, d.b || 'b', 240, 56, '#fff', 13, 'center', true);
      lbl(ctx, d.B || 'B', 240, 214, '#fff', 13, 'center', true);
      lbl(ctx, d.h || 'h', 178, 134, '#ffc12b', 13, 'left', true);
    } else if (shape === 'rectangle') {
      ctx.fillRect(110, 68, 260, 125); ctx.strokeRect(110, 68, 260, 125);
      lbl(ctx, d.l || 'base', 240, 215, '#fff', 13, 'center', true);
      lbl(ctx, d.w || 'altura', 392, 134, '#ffc12b', 13, 'left', true);
    } else if (shape === 'circle') {
      ctx.strokeStyle = '#00d8b3'; ctx.fillStyle = 'rgba(0,216,179,0.12)';
      ctx.beginPath(); ctx.arc(240, 134, 76, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ffc12b'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(240, 134); ctx.lineTo(316, 134); ctx.stroke();
      ctx.fillStyle = '#ffc12b'; ctx.beginPath(); ctx.arc(240, 134, 4, 0, Math.PI * 2); ctx.fill();
      lbl(ctx, d.r || 'r', 278, 124, '#ffc12b', 13, 'center', true);
      if (d.note) lbl(ctx, d.note, 240, 232, '#9ca3af', 11, 'center');
    } else if (shape === 'polygon') {
      const n = Math.max(5, Math.min(8, Number(d.sides) || 5));
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        const x = 240 + 72 * Math.cos(a), y = 136 + 72 * Math.sin(a);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      lbl(ctx, d.label || `${n} lados`, 240, 230, '#ffc12b', 12, 'center', true);
    }
  }

  function drawGeometry3d(ctx, W, H, spec) {
    const shape = spec.shape || 'prism';
    const d = spec.dims || {};
    ctx.strokeStyle = '#2bc1ff'; ctx.lineWidth = 2.2;
    if (shape === 'prism' || shape === 'cube') {
      const w = shape === 'cube' ? 110 : 170, h = shape === 'cube' ? 110 : 95, dx = 48, dy = -34;
      const x0 = 130, y0 = shape === 'cube' ? 102 : 112;
      ctx.fillStyle = 'rgba(43,193,255,0.14)'; ctx.fillRect(x0, y0, w, h); ctx.strokeRect(x0, y0, w, h);
      ctx.beginPath();
      ctx.moveTo(x0, y0); ctx.lineTo(x0 + dx, y0 + dy); ctx.lineTo(x0 + w + dx, y0 + dy); ctx.lineTo(x0 + w, y0);
      ctx.moveTo(x0 + w + dx, y0 + dy); ctx.lineTo(x0 + w + dx, y0 + h + dy); ctx.lineTo(x0 + w, y0 + h);
      ctx.stroke();
      ctx.strokeStyle = '#475569'; ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(x0 + dx, y0 + dy); ctx.lineTo(x0 + dx, y0 + h + dy);
      ctx.lineTo(x0, y0 + h); ctx.moveTo(x0 + dx, y0 + h + dy); ctx.lineTo(x0 + w + dx, y0 + h + dy);
      ctx.stroke(); ctx.setLineDash([]);
      lbl(ctx, d.l || 'l', x0 + w / 2, y0 + h + 20, '#fff', 13, 'center', true);
      lbl(ctx, d.w || 'a', x0 + w + dx / 2 + 24, y0 + h + dy / 2 + 8, '#00d8b3', 13, 'left', true);
      lbl(ctx, d.h || 'h', x0 - 24, y0 + h / 2 + 4, '#ffc12b', 13, 'right', true);
    } else if (shape === 'cylinder') {
      ctx.fillStyle = 'rgba(0,216,179,0.12)'; ctx.strokeStyle = '#00d8b3';
      ctx.beginPath(); ctx.ellipse(240, 72, 68, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(172, 72); ctx.lineTo(172, 185); ctx.moveTo(308, 72); ctx.lineTo(308, 185); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(240, 185, 68, 20, 0, 0, Math.PI); ctx.stroke();
      ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.ellipse(240, 185, 68, 20, 0, Math.PI, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = '#ffc12b'; ctx.beginPath(); ctx.moveTo(240, 72); ctx.lineTo(308, 72); ctx.stroke();
      lbl(ctx, d.r || 'r', 274, 64, '#ffc12b', 12, 'center', true);
      lbl(ctx, d.h || 'h', 330, 134, '#fff', 13, 'left', true);
    }
  }

  function drawParallelAngles(ctx, W, H, spec) {
    ctx.strokeStyle = '#2bc1ff'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(55, 92); ctx.lineTo(425, 92); ctx.moveTo(55, 178); ctx.lineTo(425, 178); ctx.stroke();
    ctx.strokeStyle = '#ffc12b'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(165, 34); ctx.lineTo(315, 228); ctx.stroke();
    lbl(ctx, 'L₁ ∥ L₂', 428, 86, '#9ca3af', 11, 'right');
    lbl(ctx, spec.given || 'α', 238, 82, '#00d8b3', 14, 'left', true);
    lbl(ctx, spec.ask || 'x = ?', 292, 168, '#ffc12b', 14, 'left', true);
  }

  function drawCircleConic(ctx, W, H, spec) {
    const cx = 240, cy = 135;
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1;
    for (let x = 70; x <= 410; x += 34) { ctx.beginPath(); ctx.moveTo(x, 38); ctx.lineTo(x, 226); ctx.stroke(); }
    for (let y = 45; y <= 225; y += 30) { ctx.beginPath(); ctx.moveTo(65, y); ctx.lineTo(415, y); ctx.stroke(); }
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(65, cy); ctx.lineTo(415, cy); ctx.moveTo(cx, 38); ctx.lineTo(cx, 226); ctx.stroke();
    const rx = spec.conic === 'ellipse' ? 115 : 74;
    const ry = spec.conic === 'ellipse' ? 66 : 74;
    ctx.strokeStyle = '#2bc1ff'; ctx.fillStyle = 'rgba(43,193,255,0.11)'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffc12b'; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
    if (spec.conic === 'ellipse') {
      const f = Math.round(Math.sqrt(Math.max(100, rx * rx - ry * ry)));
      ctx.fillStyle = '#00d8b3';
      ctx.beginPath(); ctx.arc(cx - f, cy, 4.5, 0, Math.PI * 2); ctx.arc(cx + f, cy, 4.5, 0, Math.PI * 2); ctx.fill();
      lbl(ctx, spec.aLabel || 'a', cx + rx / 2, cy - 8, '#ffc12b', 12, 'center', true);
      lbl(ctx, spec.bLabel || 'b', cx + 16, cy - ry / 2, '#00d8b3', 12, 'left', true);
      lbl(ctx, 'F₁', cx - f, cy + 16, '#00d8b3', 11, 'center', true);
      lbl(ctx, 'F₂', cx + f, cy + 16, '#00d8b3', 11, 'center', true);
    } else {
      ctx.strokeStyle = '#ffc12b'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + rx, cy); ctx.stroke();
      lbl(ctx, spec.centerLabel || 'C(h, k)', cx - 10, cy + 18, '#e2e8f0', 11, 'right');
      lbl(ctx, spec.rLabel || 'r = ?', cx + rx / 2, cy - 10, '#ffc12b', 13, 'center', true);
    }
  }

  function drawSineWave(ctx, W, H, spec) {
    const padL = 52, padR = 24, top = 42, bot = 212, midY = (top + bot) / 2;
    const amp = Number(spec.amp) || 1, shift = Number(spec.shift) || 0, fn = spec.fn || 'sin';
    const maxY = Math.max(Math.abs(amp) + Math.abs(shift), 1) * 1.2;
    const sy = v => midY - (v / maxY) * ((bot - top) / 2);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(W - padR, midY); ctx.moveTo(padL, top); ctx.lineTo(padL, bot); ctx.stroke();
    ctx.strokeStyle = '#2bc1ff'; ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * Math.PI * 2;
      const x = padL + (i / 120) * (W - padL - padR);
      const yVal = amp * (fn === 'cos' ? Math.cos(t) : Math.sin(t)) + shift;
      const y = sy(yVal);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    lbl(ctx, spec.eq || 'f(x)', W - 30, top + 10, '#ffc12b', 12, 'right', true);
    lbl(ctx, '0', padL - 10, midY + 4, '#9ca3af', 11, 'right');
    lbl(ctx, '2π', W - padR, midY + 15, '#9ca3af', 11, 'right');
  }

  function drawPieChart(ctx, W, H, spec) {
    const slices = spec.slices || [];
    const total = slices.reduce((s, x) => s + Number(x.value || 0), 0) || 1;
    const colors = ['#2bc1ff', '#00d8b3', '#ffc12b', '#a78bfa', '#f472b6'];
    let ang = -Math.PI / 2;
    const cx = 165, cy = 136, r = 74;
    slices.forEach((sl, i) => {
      const span = (Number(sl.value) / total) * Math.PI * 2;
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, ang, ang + span); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#0a0e14'; ctx.lineWidth = 2; ctx.stroke();
      ang += span;
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillRect(272, 72 + i * 28, 12, 12);
      lbl(ctx, `${sl.label}: ${sl.value}`, 292, 82 + i * 28, '#e5e7eb', 12, 'left');
    });
  }

  function drawForceDiagram(ctx, W, H, spec) {
    const mode = spec.mode || 'vectors';
    if (mode === 'opposing') {
      ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
      ctx.fillRect(195, 102, 90, 56); ctx.strokeRect(195, 102, 90, 56);
      lbl(ctx, spec.mass || 'm', 240, 135, '#fff', 14, 'center', true);
      arrow(ctx, 285, 130, 395, 130, '#00d8b3', 3);
      lbl(ctx, spec.fRight || 'F₁', 345, 118, '#00d8b3', 13, 'center', true);
      arrow(ctx, 195, 130, 105, 130, '#ffc12b', 3);
      lbl(ctx, spec.fLeft || 'F₂', 145, 118, '#ffc12b', 13, 'center', true);
      ctx.strokeStyle = '#475569'; ctx.beginPath(); ctx.moveTo(75, 160); ctx.lineTo(405, 160); ctx.stroke();
    } else if (mode === 'hydraulic') {
      ctx.strokeStyle = '#2bc1ff'; ctx.fillStyle = 'rgba(43,193,255,0.16)'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(100, 95); ctx.lineTo(100, 195); ctx.lineTo(380, 195); ctx.lineTo(380, 95);
      ctx.lineTo(275, 95); ctx.lineTo(275, 155); ctx.lineTo(155, 155); ctx.lineTo(155, 95); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffc12b'; ctx.fillRect(102, 86, 51, 12); ctx.fillRect(277, 86, 101, 12);
      arrow(ctx, 127, 46, 127, 82, '#ffc12b', 2.8);
      arrow(ctx, 327, 82, 327, 46, '#00d8b3', 2.8);
      lbl(ctx, spec.f1 || 'F₁', 127, 40, '#ffc12b', 12, 'center', true);
      lbl(ctx, spec.a1 || 'A₁', 127, 118, '#fff', 11, 'center', true);
      lbl(ctx, spec.f2 || 'F₂ = ?', 327, 40, '#00d8b3', 12, 'center', true);
      lbl(ctx, spec.a2 || 'A₂', 327, 118, '#fff', 11, 'center', true);
    } else {
      const ox = 150, oy = 186;
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(ox, 45); ctx.lineTo(ox, oy + 20); ctx.moveTo(ox - 20, oy); ctx.lineTo(380, oy); ctx.stroke();
      arrow(ctx, ox, oy, ox + 150, oy, '#2bc1ff', 3);
      arrow(ctx, ox, oy, ox, oy - 110, '#00d8b3', 3);
      ctx.setLineDash([5, 4]); ctx.strokeStyle = '#64748b';
      ctx.beginPath(); ctx.moveTo(ox + 150, oy); ctx.lineTo(ox + 150, oy - 110); ctx.lineTo(ox, oy - 110); ctx.stroke();
      ctx.setLineDash([]);
      arrow(ctx, ox, oy, ox + 150, oy - 110, '#ffc12b', 2.6);
      lbl(ctx, spec.fx || 'Fₓ', ox + 80, oy + 18, '#2bc1ff', 13, 'center', true);
      lbl(ctx, spec.fy || 'Fᵧ', ox - 28, oy - 55, '#00d8b3', 13, 'right', true);
      lbl(ctx, spec.fr || 'R = ?', ox + 92, oy - 68, '#ffc12b', 13, 'left', true);
    }
  }

  function drawCircuitDiagram(ctx, W, H, spec) {
    ctx.strokeStyle = '#2bc1ff'; ctx.lineWidth = 2.4;
    if (spec.topology === 'parallel') {
      ctx.strokeRect(90, 58, 300, 140);
      ctx.beginPath(); ctx.moveTo(255, 58); ctx.lineTo(255, 198); ctx.stroke();
      ctx.fillStyle = '#141e2e'; ctx.strokeStyle = '#ffc12b';
      ctx.beginPath(); ctx.arc(90, 128, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      lbl(ctx, spec.v || 'V', 90, 133, '#fff', 12, 'center', true);
      ctx.fillStyle = '#141e2e'; ctx.strokeStyle = '#00d8b3';
      ctx.fillRect(223, 108, 64, 34); ctx.strokeRect(223, 108, 64, 34);
      ctx.fillRect(358, 108, 64, 34); ctx.strokeRect(358, 108, 64, 34);
      lbl(ctx, spec.r1 || 'R₁', 255, 130, '#00d8b3', 12, 'center', true);
      lbl(ctx, spec.r2 || 'R₂', 390, 130, '#00d8b3', 12, 'center', true);
      lbl(ctx, 'Circuito en paralelo', 240, 226, '#9ca3af', 11, 'center');
    } else {
      ctx.strokeRect(95, 62, 290, 130);
      ctx.fillStyle = '#141e2e'; ctx.strokeStyle = '#ffc12b';
      ctx.beginPath(); ctx.arc(95, 127, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      lbl(ctx, spec.v || 'V', 95, 132, '#fff', 12, 'center', true);
      ctx.fillStyle = '#141e2e'; ctx.strokeStyle = '#00d8b3';
      ctx.fillRect(150, 48, 72, 28); ctx.strokeRect(150, 48, 72, 28);
      ctx.fillRect(265, 48, 72, 28); ctx.strokeRect(265, 48, 72, 28);
      lbl(ctx, spec.r1 || 'R₁', 186, 67, '#00d8b3', 12, 'center', true);
      lbl(ctx, spec.r2 || 'R₂', 301, 67, '#00d8b3', 12, 'center', true);
      lbl(ctx, 'Circuito en serie', 240, 224, '#9ca3af', 11, 'center');
    }
  }

  function drawGeoGrid(ctx, W, H, spec) {
    const padL = 56, padR = 30, top = 40, bot = 204;
    const gw = W - padL - padR, gh = bot - top;
    ctx.fillStyle = '#0f172a'; ctx.fillRect(padL, top, gw, gh);
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1;
    for (let lon = -180; lon <= 180; lon += 45) {
      const x = padL + ((lon + 180) / 360) * gw;
      ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bot); ctx.stroke();
      lbl(ctx, `${Math.abs(lon)}°${lon < 0 ? 'O' : lon > 0 ? 'E' : ''}`, x, bot + 16, '#9ca3af', 10);
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      const y = top + ((90 - lat) / 180) * gh;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + gw, y); ctx.stroke();
      lbl(ctx, `${Math.abs(lat)}°${lat > 0 ? 'N' : lat < 0 ? 'S' : ''}`, padL - 8, y + 4, '#9ca3af', 10, 'right');
    }
    const eqY = top + gh / 2, gmX = padL + gw / 2;
    ctx.strokeStyle = '#00d8b3'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(padL, eqY); ctx.lineTo(padL + gw, eqY); ctx.stroke();
    ctx.strokeStyle = '#ffc12b'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(gmX, top); ctx.lineTo(gmX, bot); ctx.stroke();
    lbl(ctx, 'Ecuador (0°)', padL + gw - 4, eqY - 5, '#00d8b3', 10, 'right');
    lbl(ctx, 'Greenwich (0°)', gmX + 5, top + 12, '#ffc12b', 10, 'left');
    if (Number.isFinite(spec.lat) && Number.isFinite(spec.lon)) {
      const px = padL + ((spec.lon + 180) / 360) * gw;
      const py = top + ((90 - spec.lat) / 180) * gh;
      ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
      lbl(ctx, spec.pointLabel || 'Punto A', px + 8, py - 6, '#fff', 11, 'left', true);
    }
  }

  function drawMapScale(ctx, W, H, spec) {
    ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6;
    ctx.fillRect(46, 44, 388, 152); ctx.strokeRect(46, 44, 388, 152);
    // Puntos A y B unidos por distancia medida en el mapa
    ctx.strokeStyle = '#ffc12b'; ctx.setLineDash([6, 4]); ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(118, 134); ctx.lineTo(352, 96); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#00d8b3';
    ctx.beginPath(); ctx.arc(118, 134, 6, 0, Math.PI * 2); ctx.arc(352, 96, 6, 0, Math.PI * 2); ctx.fill();
    lbl(ctx, 'Poblado A', 118, 156, '#e2e8f0', 11, 'center', true);
    lbl(ctx, 'Poblado B', 352, 82, '#e2e8f0', 11, 'center', true);
    lbl(ctx, spec.mapDist || 'd mapa', 235, 102, '#ffc12b', 13, 'center', true);
    // Rosa de los vientos simple
    arrow(ctx, 405, 95, 405, 58, '#2bc1ff', 2); lbl(ctx, 'N', 405, 54, '#2bc1ff', 11, 'center', true);
    // Barra de escala
    ctx.fillStyle = '#2bc1ff'; ctx.fillRect(68, 212, 120, 8);
    ctx.fillStyle = '#fff'; ctx.fillRect(128, 212, 60, 8);
    lbl(ctx, spec.scaleLabel || 'Escala numérica', 202, 220, '#cbd5e1', 12, 'left', true);
  }

  function drawPopPyramid(ctx, W, H, spec) {
    const cx = 240, baseY = 205;
    const widths = spec.shape === 'regressive'
      ? [44, 58, 76, 94, 104, 88, 62]
      : [110, 96, 82, 68, 52, 34, 20];
    const bands = ['0-14', '15-24', '25-34', '35-44', '45-59', '60-74', '75+'];
    widths.forEach((w, i) => {
      const y = baseY - (i + 1) * 21;
      ctx.fillStyle = '#2bc1ff'; ctx.fillRect(cx - w - 20, y, w, 16);
      ctx.fillStyle = '#00d8b3'; ctx.fillRect(cx + 20, y, w * 0.96, 16);
      lbl(ctx, bands[i], cx, y + 12, '#cbd5e1', 10);
    });
    lbl(ctx, 'Hombres', cx - 80, 226, '#2bc1ff', 11, 'center', true);
    lbl(ctx, 'Mujeres', cx + 80, 226, '#00d8b3', 11, 'center', true);
  }

  function drawTimeline(ctx, W, H, spec) {
    const nodes = spec.nodes || [];
    const y = 132, x0 = 56, x1 = W - 56;
    arrow(ctx, x0 - 16, y, x1 + 22, y, '#2bc1ff', 3);
    const step = nodes.length > 1 ? (x1 - x0) / (nodes.length - 1) : 0;
    nodes.forEach((nd, i) => {
      const x = x0 + i * step;
      const above = i % 2 === 0;
      ctx.fillStyle = nd.highlight ? '#ffc12b' : '#00d8b3';
      ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(x, y + (above ? -7 : 7)); ctx.lineTo(x, y + (above ? -34 : 34)); ctx.stroke();
      lbl(ctx, nd.era || '', x, y + (above ? -52 : 52), nd.highlight ? '#ffc12b' : '#7dd3fc', 12, 'center', true);
      lbl(ctx, nd.label || '', x, y + (above ? -38 : 66), '#e5e7eb', 10.5, 'center');
    });
  }

  function drawRegionsMap(ctx, W, H, spec) {
    const zones = spec.zones || [];
    const cols = ['#ffc12b', '#2bc1ff', '#00d8b3'];
    const gap = 14, totalW = W - 56, boxW = (totalW - gap * (zones.length - 1)) / Math.max(1, zones.length);
    zones.forEach((z, i) => {
      const x = 28 + i * (boxW + gap);
      ctx.fillStyle = 'rgba(30,41,59,0.75)'; ctx.strokeStyle = cols[i % cols.length]; ctx.lineWidth = 2.2;
      ctx.fillRect(x, 54, boxW, 145); ctx.strokeRect(x, 54, boxW, 145);
      lbl(ctx, z.title, x + boxW / 2, 114, cols[i % cols.length], 13, 'center', true);
      lbl(ctx, z.sub || '', x + boxW / 2, 138, '#cbd5e1', 11, 'center');
    });
    if (spec.footer) lbl(ctx, spec.footer, W / 2, 224, '#9ca3af', 11, 'center');
  }

  const DRAWERS = {
    'geometry-2d': drawGeometry2d,
    'geometry-3d': drawGeometry3d,
    'parallel-angles': drawParallelAngles,
    'circle-conic': drawCircleConic,
    'sine-wave': drawSineWave,
    'pie-chart': drawPieChart,
    'force-diagram': drawForceDiagram,
    'circuit-diagram': drawCircuitDiagram,
    'geo-grid': drawGeoGrid,
    'map-scale': drawMapScale,
    'pop-pyramid': drawPopPyramid,
    'timeline': drawTimeline,
    'regions-map': drawRegionsMap,
  };

  root.DEMO_CANVAS_DRAWERS = DRAWERS;
  if (typeof module !== 'undefined' && module.exports) module.exports = DRAWERS;
})(typeof window !== 'undefined' ? window : globalThis);
