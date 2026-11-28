'use strict';
// Generador paramétrico de apoyos visuales (canvasSpec) para reactivos del temario EXCOBA:
// Matemáticas (geometría, planos, cónicas, estadística, funciones), Física (cinemática, fuerzas,
// circuitos, fluidos), Geografía (coordenadas, escalas, pirámides) e Historia (líneas del tiempo y regiones).
// Regla pedagógica estricta: el gráfico contextualiza y aporta datos sin revelar nunca la respuesta.

function parsePair(str) {
  const m = String(str || '').match(/\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)/);
  return m ? [Number(m[1]), Number(m[2])] : null;
}

function buildMathVisual(item) {
  const q = String(item.question || '');
  const ref = String(item.topicRef || '');

  // 1) Pitágoras / triángulo rectángulo
  if (/hipotenusa|cateto|pit[aá]goras|tri[aá]ngulo rect[aá]ngulo/i.test(q)) {
    const hypM = q.match(/hipotenusa\s*(\d+(?:\.\d+)?)/i);
    const catM = [...q.matchAll(/catetos?\s*(\d+(?:\.\d+)?)(?:\s*(?:y|cm y)\s*(\d+(?:\.\d+)?))?/gi)];
    if (hypM && catM.length) {
      return { kind: 'geometry-2d', shape: 'right-triangle', title: 'Triángulo rectángulo', dims: { a: `a = ${catM[0][1]}`, b: 'b = ?', c: `c = ${hypM[1]}` } };
    }
    if (catM.length && catM[0][2]) {
      return { kind: 'geometry-2d', shape: 'right-triangle', title: 'Triángulo rectángulo', dims: { a: `a = ${catM[0][1]}`, b: `b = ${catM[0][2]}`, c: 'c = ?' } };
    }
    return { kind: 'geometry-2d', shape: 'right-triangle', title: 'Relación en triángulo rectángulo', dims: { a: 'cateto a', b: 'cateto b', c: 'hipotenusa c' } };
  }

  // 2) Trapecio
  if (/trapecio/i.test(q)) {
    const m = q.match(/bases?\s*(?:de)?\s*(\d+(?:\.\d+)?)\s*(?:m|cm)?\s*y\s*(\d+(?:\.\d+)?).*?altura\s*(?:de)?\s*(\d+(?:\.\d+)?)/i);
    if (m) {
      return { kind: 'geometry-2d', shape: 'trapezoid', title: 'Trapecio — cálculo de área', dims: { B: `B = ${m[1]}`, b: `b = ${m[2]}`, h: `h = ${m[3]}` } };
    }
  }

  // 3) Triángulo (área o leyes de senos/cosenos)
  if (/tri[aá]ngul/i.test(q)) {
    const bh = q.match(/base\s*(?:de)?\s*(\d+(?:\.\d+)?)\s*(cm|m)?.*?altura\s*(?:de)?\s*(\d+(?:\.\d+)?)/i);
    if (bh) {
      const u = bh[2] ? ' ' + bh[2] : '';
      return { kind: 'geometry-2d', shape: 'triangle', title: 'Triángulo — dimensiones dadas', dims: { b: `b = ${bh[1]}${u}`, h: `h = ${bh[3]}${u}` } };
    }
    const cosLaw = q.match(/a\s*=\s*(\d+).*?b\s*=\s*(\d+).*?(\d+)\^\\circ/);
    if (cosLaw) {
      return { kind: 'geometry-2d', shape: 'triangle', title: 'Triángulo — Ley de cosenos', dims: { a: `a = ${cosLaw[1]}`, b: `b = ${cosLaw[2]}`, c: 'c = ?', angle: `${cosLaw[3]}°` } };
    }
    const sinLaw = q.match(/30\^\\circ.*?(\d+)\s*cm.*?45\^\\circ/);
    if (sinLaw) {
      return { kind: 'geometry-2d', shape: 'triangle', title: 'Triángulo — Ley de senos', dims: { a: `${sinLaw[1]} cm`, c: 'b = ?', angle: '45°', angle2: '30°' } };
    }
  }

  // 4) Rectángulo / huerto rectangular
  if (/rect[aá]ngul/i.test(q) && !/prisma|tri[aá]ngulo/i.test(q)) {
    const m = q.match(/(\d+(?:\.\d+)?)\s*(m|cm)\s*de\s*largo\s*por\s*(\d+(?:\.\d+)?)\s*(m|cm)/i);
    if (m) {
      return { kind: 'geometry-2d', shape: 'rectangle', title: 'Figura rectangular', dims: { l: `${m[1]} ${m[2]}`, w: `${m[3]} ${m[4]}` } };
    }
  }

  // 5) Prisma rectangular / cubo / cilindro (geometría 3D)
  if (/prisma rectangular/i.test(q)) {
    const m = q.match(/(\d+(?:\.\d+)?)\s*(dm|cm|m)\s*de\s*largo,\s*(\d+(?:\.\d+)?)\s*(?:dm|cm|m)\s*de\s*ancho\s*y\s*(\d+(?:\.\d+)?)\s*(?:dm|cm|m)/i);
    if (m) return { kind: 'geometry-3d', shape: 'prism', title: 'Prisma rectangular', dims: { l: `${m[1]} ${m[2]}`, w: `${m[3]} ${m[2]}`, h: `${m[4]} ${m[2]}` } };
  }
  if (/c[uú]bic|cubo/i.test(q)) {
    const m = q.match(/arista\s*(?:mide|de)?\s*(\d+(?:\.\d+)?)\s*(cm|m|dm)?/i);
    if (m) {
      const lbl = `${m[1]}${m[2] ? ' ' + m[2] : ''}`;
      return { kind: 'geometry-3d', shape: 'cube', title: 'Cubo — arista dada', dims: { l: lbl, w: lbl, h: lbl } };
    }
  }
  if (/cilindr/i.test(q)) {
    const rm = q.match(/radio\s*(?:de)?\s*(\d+(?:\.\d+)?)/i), hm = q.match(/altura\s*(?:de)?\s*(\d+(?:\.\d+)?)/i);
    if (rm && hm) return { kind: 'geometry-3d', shape: 'cylinder', title: 'Cilindro circular recto', dims: { r: `r = ${rm[1]}`, h: `h = ${hm[1]}` } };
  }

  // 6) Rectas paralelas y ángulos
  if (/paralelas|secante|transversal|suplementario|complementario/i.test(q) && ref.startsWith('2.2.10')) {
    const deg = q.match(/(\d+)\s*(?:°|\^\\circ)/);
    return { kind: 'parallel-angles', title: 'Rectas paralelas cortadas por secante', given: deg ? `${deg[1]}°` : 'α', ask: 'x = ?' };
  }

  // 7) Polígonos regulares
  if (/pent[aá]gono|hex[aá]gono|hept[aá]gono|oct[aá]gono/i.test(q)) {
    const sides = /pent/i.test(q) ? 5 : /hex/i.test(q) ? 6 : /hept/i.test(q) ? 7 : 8;
    return { kind: 'geometry-2d', shape: 'polygon', title: 'Polígono convexo regular', dims: { sides, label: `Polígono de ${sides} lados` } };
  }

  // 8) Circunferencia / círculo
  if (/circunferencia|c[ií]rculo/i.test(q)) {
    if (/x\^2\s*\+\s*y\^2|\(x\s*[-+]/i.test(q)) {
      return { kind: 'circle-conic', conic: 'circle', title: 'Circunferencia en el plano cartesiano', centerLabel: 'C(h, k)', rLabel: 'r = ?' };
    }
    const rm = q.match(/radio\s*(?:de|=)?\s*(\d+(?:\.\d+)?)\s*(cm|m|u)?/i);
    if (rm) return { kind: 'geometry-2d', shape: 'circle', title: 'Círculo — radio dado', dims: { r: `r = ${rm[1]}${rm[2] ? ' ' + rm[2] : ''}` } };
  }

  // 9) Elipse analítica
  if (/elipse/i.test(q)) {
    const em = q.match(/\\frac\{x\^2\}\{(\d+)\}\s*\+\s*\\frac\{y\^2\}\{(\d+)\}/);
    if (em) {
      const a = Math.round(Math.sqrt(Number(em[1]))), b = Math.round(Math.sqrt(Number(em[2])));
      return { kind: 'circle-conic', conic: 'ellipse', title: 'Elipse centrada en el origen', aLabel: `a = ${a}`, bLabel: `b = ${b}` };
    }
  }

  // 10) Dos puntos en el plano cartesiano (pendiente, distancia, punto medio)
  const pts = [...q.matchAll(/\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)/g)].map(m => [Number(m[1]), Number(m[2])]);
  if (pts.length >= 2 && /pendiente|distancia|punto medio|recta/i.test(q)) {
    const [p1, p2] = pts;
    const xMin = Math.min(0, p1[0], p2[0]) - 1, xMax = Math.max(5, p1[0], p2[0]) + 1;
    const yMin = Math.min(0, p1[1], p2[1]) - 1, yMax = Math.max(5, p1[1], p2[1]) + 1;
    return {
      kind: 'coord-plane', title: 'Puntos en el plano cartesiano',
      xLabel: 'x', yLabel: 'y', xRange: [xMin, xMax], yRange: [yMin, yMax],
      points: [p1, p2], highlight: [[p1[0], p1[1], `A(${p1[0]}, ${p1[1]})`], [p2[0], p2[1], `B(${p2[0]}, ${p2[1]})`]],
    };
  }

  // 11) Función periódica seno / coseno
  const trigM = q.match(/(\d+)\s*\\(sin|cos)\((\d+)x\)(?:\s*\+\s*(\d+))?/);
  if (trigM) {
    return {
      kind: 'sine-wave', title: 'Gráfica de función periódica',
      amp: Number(trigM[1]), fn: trigM[2], shift: Number(trigM[4] || 0),
      eq: `f(x) = ${trigM[1]} ${trigM[2]}(${trigM[3]}x)${trigM[4] ? ' + ' + trigM[4] : ''}`,
    };
  }

  // 12) Gráficas estadísticas (barras / circular)
  if (/encuesta sobre transporte registr[oó]/i.test(q)) {
    const nums = q.match(/(\d+)\s*bicicletas,\s*(\d+)\s*autos,\s*(\d+)\s*autobuses\s*y\s*(\d+)\s*peatones/i);
    if (nums) {
      return {
        kind: 'bar-chart', title: 'Encuesta de movilidad urbana',
        bars: [
          { label: 'Bici', value: Number(nums[1]) },
          { label: 'Auto', value: Number(nums[2]) },
          { label: 'Bus', value: Number(nums[3]) },
          { label: 'Peatón', value: Number(nums[4]) },
        ],
      };
    }
  }
  if (/gr[aá]fica circular/i.test(q)) {
    const nums = q.match(/(\d+),\s*(\d+)\s*y\s*(\d+)\s*votos/i);
    if (nums) {
      return {
        kind: 'pie-chart', title: 'Distribución de votos por propuesta',
        slices: [{ label: 'Propuesta 1', value: Number(nums[1]) }, { label: 'Propuesta 2', value: Number(nums[2]) }, { label: 'Propuesta 3', value: Number(nums[3]) }],
      };
    }
    const pct2 = q.match(/A=(\d+)\s*%,\s*B=(\d+)\s*%/i);
    if (pct2) {
      const a = Number(pct2[1]), b = Number(pct2[2]), rest = Math.max(0, 100 - a - b);
      return {
        kind: 'pie-chart', title: 'Distribución porcentual en gráfica circular',
        slices: [{ label: 'Categoría A', value: a }, { label: 'Categoría B', value: b }, { label: 'Demás', value: rest }],
      };
    }
    const pct1 = q.match(/(\d+)\s*%\s*del\s*total/i);
    if (pct1) {
      const p = Number(pct1[1]);
      return {
        kind: 'pie-chart', title: 'Sector porcentual en gráfica circular',
        slices: [{ label: `Sector (${p}%)`, value: p }, { label: 'Resto', value: Math.max(0, 100 - p) }],
      };
    }
  }
  if (/tabla cuadr[aá]tica/i.test(q)) {
    const xm = q.match(/x=(-?\d+),(-?\d+),(-?\d+)/), ym = q.match(/y=(-?\d+),(-?\d+),(-?\d+)/);
    if (xm && ym) {
      const pts = [[Number(xm[1]), Number(ym[1])], [Number(xm[2]), Number(ym[2])], [Number(xm[3]), Number(ym[3])]];
      return {
        kind: 'coord-plane', title: 'Puntos de función cuadrática',
        xLabel: 'x', yLabel: 'y',
        xRange: [Math.min(-3, pts[0][0] - 1), Math.max(4, pts[2][0] + 2)],
        yRange: [Math.min(-3, ...pts.map(p => p[1])) - 1, Math.max(5, ...pts.map(p => p[1])) + 2],
        points: pts, highlight: pts.map(([x, y]) => [x, y, `(${x},${y})`]),
      };
    }
  }
  if (/puntuaciones en cuatro rondas/i.test(q)) {
    const nums = q.match(/(\d+),\s*(\d+),\s*(\d+)\s*y\s*(\d+)/);
    if (nums) {
      return {
        kind: 'bar-chart', title: 'Puntuaciones obtenidas por ronda',
        bars: [1, 2, 3, 4].map(i => ({ label: `Ronda ${i}`, value: Number(nums[i]) })),
      };
    }
  }
  if (/temperaturas m[aá]ximas registradas/i.test(q)) {
    const nums = q.match(/(\d+),\s*(\d+),\s*(\d+),\s*(\d+)\s*y\s*(\d+)/);
    if (nums) {
      return {
        kind: 'bar-chart', title: 'Temperaturas máximas (°C)',
        bars: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'].map((d, i) => ({ label: d, value: Number(nums[i + 1]) })),
      };
    }
  }
  return null;
}

function buildPhysicsVisual(item) {
  const q = String(item.question || '');
  // 1) Fuerzas perpendiculares / suma de vectores
  const perp = q.match(/perpendiculares\s*de\s*\$?(\d+(?:\.\d+)?)\s*(?:\\text\{\s*N\}|N)\$?\s*y\s*\$?(\d+(?:\.\d+)?)\s*(?:\\text\{\s*N\}|N)\$?/i);
  if (perp) {
    return { kind: 'force-diagram', mode: 'vectors', title: 'Suma de fuerzas perpendiculares', fx: `F₁ = ${perp[1]} N`, fy: `F₂ = ${perp[2]} N`, fr: 'R = ?' };
  }
  const vec = parsePair(q);
  if (vec && /vector|m[oó]dulo|rapidez/i.test(q)) {
    const unit = /m\/s/i.test(q) ? 'm/s' : 'N';
    return { kind: 'force-diagram', mode: 'vectors', title: 'Componentes rectangulares del vector', fx: `vₓ = ${vec[0]} ${unit}`, fy: `vᵧ = ${vec[1]} ${unit}`, fr: '|R| = ?' };
  }
  // 2) Fuerzas opuestas sobre bloque
  const opp = q.match(/bloque de (\d+)\s*kg.*?(\d+)\s*N.*?derecha.*?(\d+)\s*N.*?izquierda/i);
  if (opp) {
    return { kind: 'force-diagram', mode: 'opposing', title: 'Diagrama de cuerpo libre (sin fricción)', mass: `${opp[1]} kg`, fRight: `${opp[2]} N`, fLeft: `${opp[3]} N` };
  }
  // 3) Prensa hidráulica (Pascal)
  const hyd = q.match(/A_1\s*=\s*(\d+).*?A_2\s*=\s*(\d+).*?(\d+)\s*\\text\{\s*N\}/i);
  if (hyd) {
    return { kind: 'force-diagram', mode: 'hydraulic', title: 'Prensa hidráulica — Principio de Pascal', a1: `A₁ = ${hyd[1]} cm²`, a2: `A₂ = ${hyd[2]} cm²`, f1: `F₁ = ${hyd[3]} N`, f2: 'F₂ = ?' };
  }
  // 4) Circuitos eléctricos (serie / paralelo)
  if (/en paralelo/i.test(q) && /resistencias|Ω|\\Omega/i.test(q)) {
    const rm = q.match(/(\d+)\s*\\?,?\\Omega/i), vm = q.match(/(\d+)\s*\\text\{\s*V\}/i);
    return { kind: 'circuit-diagram', topology: 'parallel', title: 'Circuito resistivo en paralelo', v: vm ? `${vm[1]} V` : 'V', r1: rm ? `${rm[1]} Ω` : 'R₁', r2: rm ? `${rm[1]} Ω` : 'R₂' };
  }
  if (/en serie/i.test(q) && /resistencias|Ω|\\Omega/i.test(q)) {
    const rs = [...q.matchAll(/(\d+)\s*(?:Ω|\\Omega)/gi)].map(m => m[1]);
    return { kind: 'circuit-diagram', topology: 'series', title: 'Circuito resistivo en serie', v: 'V', r1: rs[0] ? `${rs[0]} Ω` : 'R₁', r2: rs[1] ? `${rs[1]} Ω` : 'R₂' };
  }
  // 5) Cinemática MRUA (tren parte del reposo)
  const mrua = q.match(/acelera uniformemente a \$?(\d+(?:\.\d+)?).*?durante \$?(\d+)/i);
  if (mrua) {
    const a = Number(mrua[1]), t = Number(mrua[2]);
    return {
      kind: 'line-graph', title: 'Gráfica de velocidad v(t) en MRUA',
      xLabel: 'Tiempo t (s)', yLabel: 'Velocidad v (m/s)',
      xRange: [0, t], yRange: [0, Math.ceil(a * t * 1.2)],
      points: [[0, 0], [t / 2, (a * t) / 2], [t, a * t]],
      highlight: [[0, 0, 'v₀ = 0']],
    };
  }
  return null;
}

function buildGeoHistoryVisual(item) {
  const q = String(item.question || '');
  const ref = String(item.topicRef || '');

  // === GEOGRAFÍA (2.4.1.x) ===
  if (ref.startsWith('2.4.1')) {
    const coord = q.match(/(\d+)\s*°\s*([NS]),\s*(\d+)\s*°\s*([OE])/i);
    if (coord) {
      const lat = Number(coord[1]) * (coord[2].toUpperCase() === 'S' ? -1 : 1);
      const lon = Number(coord[3]) * (coord[4].toUpperCase() === 'O' ? -1 : 1);
      return { kind: 'geo-grid', title: 'Red geográfica de paralelos y meridianos', lat, lon, pointLabel: `(${coord[1]}°${coord[2]}, ${coord[3]}°${coord[4]})` };
    }
    const tz = q.match(/huso horario de \$?(\d+)\^\\circ\\text\{\s*([OE])\}/i);
    if (tz) {
      const lon = Number(tz[1]) * (tz[2].toUpperCase() === 'O' ? -1 : 1);
      return { kind: 'geo-grid', title: 'Husos horarios y meridiano de Greenwich', lat: 20, lon, pointLabel: `${tz[1]}° ${tz[2]} (¿hora?)` };
    }
    const sc = q.match(/escala\s*\$?1:([\d\\,]+)\$?.*?(\d+(?:\.\d+)?)\s*(?:\\text\{\s*cm\}|cm)/i);
    if (sc) {
      const denom = sc[1].replace(/\\,/g, ' ');
      return { kind: 'map-scale', title: 'Lectura de escala cartográfica', mapDist: `${sc[2]} cm en mapa`, scaleLabel: `Escala 1:${denom}` };
    }
    if (/pir[aá]mide de poblaci[oó]n/i.test(q)) {
      return { kind: 'pop-pyramid', shape: /estrecha/i.test(q) ? 'regressive' : 'expansive', title: 'Pirámide demográfica por grupos de edad' };
    }
  }

  // === HISTORIA (2.4.2.x) ===
  if (ref === '2.4.2.1' || (/siglo XVI|rutas oce[aá]nicas|Constantinopla|Reforma protestante/i.test(q) && ref.startsWith('2.4.2'))) {
    return {
      kind: 'timeline', title: 'Panorama cronológico: siglos XV al XVIII',
      nodes: [
        { era: 'S. XV', label: 'Expansión marítima' },
        { era: 'S. XVI', label: 'Circuitos atlánticos', highlight: true },
        { era: 'S. XVII', label: 'Absolutismo' },
        { era: 'S. XVIII', label: 'Ilustración' },
      ],
    };
  }
  if (ref === '2.4.2.2' && /Ilustraci[oó]n|Revoluci[oó]n Industrial|Antiguo R[eé]gimen/i.test(q)) {
    return {
      kind: 'timeline', title: 'Transición a la Edad Contemporánea (siglos XVIII–XIX)',
      nodes: [
        { era: '1750s', label: 'Enciclopedia' },
        { era: '1776', label: 'Indep. EE. UU.' },
        { era: '1789', label: 'Rev. Francesa', highlight: true },
        { era: '1810s', label: 'Indep. América' },
      ],
    };
  }
  if ((ref === '2.4.2.4' || ref === '2.4.2.5') && /Guerra|Muro de Berl[ií]n|1914|1947|bipolar/i.test(q)) {
    return {
      kind: 'timeline', title: 'Eje temporal del siglo XX',
      nodes: [
        { era: '1914–18', label: '1.ª G. Mundial' },
        { era: '1929', label: 'Gran Depresión' },
        { era: '1939–45', label: '2.ª G. Mundial' },
        { era: '1947–91', label: 'Mundo bipolar', highlight: true },
      ],
    };
  }
  if (ref === '2.4.2.6' && /Mesoam[eé]rica|Aridoam[eé]rica|[aá]rea cultural|horizontes/i.test(q)) {
    return {
      kind: 'regions-map', title: 'Superáreas culturales del México antiguo',
      zones: [
        { title: 'Norte árido', sub: 'Caza y recolección' },
        { title: 'Noroeste', sub: 'Riego en oasis' },
        { title: 'Centro-Sur', sub: 'Maíz y urbes' },
      ],
      footer: 'Distribución geográfica general (referencia visual)',
    };
  }
  if ((ref === '2.4.2.7' || ref === '2.4.2.8') && /Reformas Borb[oó]nicas|Morelos|Revoluci[oó]n|Constituci[oó]n|Reforma|Ayala/i.test(q) && !/indica el a[nñ]o/i.test(q)) {
    return {
      kind: 'timeline', title: 'Etapas clave de la historia de México',
      nodes: [
        { era: 'S. XVIII', label: 'Reformas Borbónicas' },
        { era: 'Inicios S. XIX', label: 'Independencia' },
        { era: 'Mediados S. XIX', label: 'Reforma liberal' },
        { era: 'Inicios S. XX', label: 'México revolucionario', highlight: true },
      ],
    };
  }
  return null;
}

function attachTemarioVisual(item) {
  if (!item || item.isOriginal || item.canvasSpec || item.figureSvg) return item;
  const ref = String(item.topicRef || '');
  let spec = null;
  if (ref.startsWith('1.2') || ref.startsWith('2.2') || ref.startsWith('3.2')) {
    spec = buildMathVisual(item);
  } else if (ref.startsWith('3.3') || ref.startsWith('2.3.2')) {
    spec = buildPhysicsVisual(item);
  } else if (ref.startsWith('2.4.1') || ref.startsWith('2.4.2')) {
    spec = buildGeoHistoryVisual(item);
  }
  // Guardia antiespoiler: si el visual es timeline y contiene algún año de la respuesta u opciones, no adjuntarlo
  if (spec && spec.kind === 'timeline') {
    const ansBlob = JSON.stringify([item.correctAnswer || '', item.options || []]);
    const yrs = ansBlob.match(/\b(1[0-9]{3}|20[0-2][0-9])\b/g) || [];
    const specTxt = JSON.stringify(spec);
    if (yrs.some(yr => specTxt.includes(yr))) spec = null;
  }
  return spec ? { ...item, canvasSpec: spec } : item;
}

module.exports = { attachTemarioVisual };
