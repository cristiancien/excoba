'use strict';
// Motor de filtrado objetivo, huellas de plantilla, distractores plausibles y constructores de reactivos EXCOBA.
// Garantiza: 0 "Respuesta modelo", 0 preguntas "Sí;/No;" abiertas, 0 distractores absurdos/heterogéneos.

const FORBIDDEN_RE = /respuesta\s*modelo|modelo\s*de\s*respuesta|respuesta\s*sugerencia|respuesta\s*conclusi[oó]n|conclusi[oó]n\s+incompatible|dato\s+incongruente|no\s+corresponde\s+al\s+reactivo|representa\s+la\s+respuesta/i;
const SUBJECTIVE_PROMPT_RE = /(?:prop[oó]n\s+una|redacta\s+una|dibuja\s+|traza\s+|dise[nñ]a\s+un|escribe\s+un\s+(?:p[aá]rrafo|texto|breve)|a[nñ]ade\s+una\s+oraci[oó]n|elabora\s+un\s+esquema|bosqueja\s+|justifica\.?$|¿basta\b|¿qu[eé]\s+cambiar[ií]as|sustituye\s+su\s+uso|revela\s+por\s+s[ií]\s+solo|¿puede\s+volver|¿por\s+qu[eé]\s+no\s+deben|¿qu[eé]\s+dato\s+a[nñ]adir[ií]as|compara\s+dos\s+|escribe\s+una\s+oraci[oó]n|formula\s+una)/i;
const YESNO_START_RE = /^(?:s[ií]|no|verdadero|falso|correcto|incorrecto)(?:\s|$|[.,;:!?])/i;
const SENTENCE_REWRITE_PROMPT_RE = /^(?:punt[uú]a|acent[uú]a|corrige|une\s+con|reescribe|transforma\s+a\s+estilo)/i;

function cleanText(s) {
  return String(s ?? '')
    .replace(/\r?\n/g, ' ').replace(/\u00a0/g, ' ').replace(/\uFB01/g, 'fi').replace(/\uFB02/g, 'fl')
    .replace(/\s+/g, ' ').trim();
}

function stripLatex(value) {
  return cleanText(value)
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
    .replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)')
    .replace(/\\times|\\cdot/g, '*').replace(/\\div/g, '/').replace(/\\pi/g, 'pi')
    .replace(/\\le/g, '<=').replace(/\\ge/g, '>=').replace(/\\neq/g, '!=')
    .replace(/\\approx/g, '~').replace(/\\circ/g, '°').replace(/\\infty/g, 'infinito')
    .replace(/\\text\{([^{}]*)\}/g, '$1').replace(/\\rightarrow/g, '->')
    .replace(/\\quad/g, ' ').replace(/\$/g, '').trim();
}

function deterministicHash(str) {
  let h = 2166136261;
  const s = String(str);
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function deterministicShuffle(list, seed) {
  const copy = [...list];
  let s = (seed >>> 0) || 1;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function templateFingerprint(q) {
  const s = cleanText(q).toLowerCase()
    .replace(/«[^»]+»/g, '«X»').replace(/"[^"]+"/g, '"X"').replace(/\$[^$]+\$/g, '$E$')
    .replace(/\b\d+(?:[.,]\d+)?\b/g, '#').replace(/\s+/g, ' ');
  // Agrupar moldes repetitivos de banco fuente para evitar copias con cambio de sustantivo/ciudad
  if (/^en [^,]+, (?:el|la) \w+ abri[oó] en #; a[nñ]adi[oó]/.test(s)) {
    const tail = s.match(/¿[^?]+\?$/)?.[0] || s.slice(-28);
    return `molde_edificio_abrio:${tail}`;
  }
  if (/^explica una consecuencia o prop[oó]sito de /.test(s)) return 'molde_hist_consecuencia';
  if (/^relaciona .+ con sus actores/.test(s)) return 'molde_hist_actores';
  if (/^indica el a[nñ]o de /.test(s)) return 'molde_hist_anio';
  if (/^ordena cronol[oó]gicamente/.test(s)) return 'molde_hist_orden';
  if (/^noticia sobre \w+:/.test(s)) return 'molde_noticia_fuente';
  if (/^convierte #/.test(s)) return 'molde_convierte_unidad';
  return s.slice(0, 72);
}

function isObjectiveCandidate(raw, isMath = false) {
  const q = cleanText(raw.q);
  const a = cleanText(raw.a);
  if (!q || !a) return false;
  if (FORBIDDEN_RE.test(q) || FORBIDDEN_RE.test(a) || FORBIDDEN_RE.test(raw.work || '')) return false;
  if (SUBJECTIVE_PROMPT_RE.test(q)) return false;
  if (!isMath && SENTENCE_REWRITE_PROMPT_RE.test(q)) return false;
  if (!isMath && (a.length > 95 || YESNO_START_RE.test(a))) return false;
  if (!isMath && /;/.test(a) && a.split(';').length >= 3) return false;
  if (q.length < 10) return false;
  return true;
}

// Familias semánticas académicas cerradas para distractores homogéneos y retadores (sin sinónimos duplicados)
const SEMANTIC_FAMILIES = [
  // Español / Lectura / Redacción / Lenguaje
  ['prelectura', 'lectura', 'poslectura', 'planeación de la escritura', 'redacción', 'revisión', 'reescritura'],
  ['referencial', 'emotiva', 'apelativa', 'fática', 'metalingüística', 'poética'],
  ['conativa o apelativa', 'referencial o informativa', 'emotiva o expresiva', 'fática o de contacto', 'metalingüística o explicativa', 'poética o estética'],
  ['Emisor', 'Receptor', 'Mensaje', 'Código', 'Canal o contacto', 'Contexto o referente'],
  ['Apertura → ampliación → cierre', 'Planteamiento → nudo → desenlace', 'Introducción → desarrollo → conclusión', 'Ampliación → cierre → apertura'],
  ['metáfora', 'símil', 'hipérbole', 'personificación', 'hipérbaton', 'anáfora', 'oxímoron', 'antítesis', 'metonimia', 'ironía', 'aliteración'],
  ['tragedia', 'comedia', 'drama', 'entremés', 'farsa', 'monólogo', 'diálogo dramático', 'acotación'],
  ['epopeya', 'fábula', 'leyenda', 'mito', 'novela', 'cuento', 'crónica', 'ensayo'],
  ['científico', 'saber popular', 'expositivo', 'persuasivo', 'instructivo', 'descriptivo', 'narrativo', 'argumentativo', 'periodístico', 'literario'],
  ['currículum', 'instructivo', 'carta de reclamación', 'reglamento', 'memorando', 'oficio', 'convocatoria', 'acta', 'carta poder', 'contrato', 'pagaré', 'recibo'],
  ['inventario', 'cartelera', 'acta de entrega', 'registro de préstamo', 'lista de asistencia', 'informe de instalación', 'censo local', 'bitácora de obra'],
  ['aguda', 'grave', 'esdrújula', 'sobresdrújula'],
  ['sujeto', 'predicado', 'objeto directo', 'objeto indirecto', 'complemento circunstancial', 'núcleo del sujeto', 'núcleo del predicado'],
  ['subordinada causal', 'subordinada condicional', 'subordinada concesiva', 'subordinada consecutiva', 'coordinada adversativa', 'coordinada copulativa', 'coordinada disyuntiva'],
  ['contraste', 'causa', 'consecuencia', 'condición', 'adición', 'finalidad', 'concesión', 'comparación'],
  ['punto y coma', 'coma', 'dos puntos', 'punto y seguido', 'punto y aparte', 'guion largo', 'paréntesis', 'comillas'],
  ['consonante', 'asonante', 'libre o blanca', 'sin rima', 'interna'],
  ['narrador protagonista', 'narrador omnisciente', 'narrador testigo', 'narrador en segunda persona'],
  ['ad hominem', 'falsa analogía', 'hombre de paja', 'ad populum', 'generalización apresurada', 'apelación a la autoridad', 'falso dilema'],
  ['Garcilaso de la Vega', 'Fray Luis de León', 'Luis de Góngora', 'Francisco de Quevedo', 'Sor Juana Inés de la Cruz', 'Miguel de Cervantes', 'Lope de Vega'],
  ['negrita', 'cursiva', 'alineación centrada', 'sangría de primera línea', 'interlineado', 'justificado', 'subrayado'],
  ['sinónimos', 'antónimos', 'homófonos', 'parónimos', 'polisemia', 'homógrafos'],
  // Biología
  ['autótrofa', 'heterótrofa', 'fotoautótrofa', 'quimioautótrofa', 'saprófita', 'parásita'],
  ['sexual', 'asexual', 'bipartición', 'gemación', 'esporulación', 'fragmentación', 'partenogénesis'],
  ['branquias', 'tráqueas', 'pulmones', 'cutánea', 'estomas', 'alvéolos pulmonares'],
  ['membrana plasmática', 'núcleo', 'ribosoma', 'cloroplasto', 'mitocondria', 'aparato de Golgi', 'retículo endoplasmático', 'lisosoma', 'vacuola', 'pared celular'],
  ['páncreas', 'hígado', 'vesícula biliar', 'glándulas salivales', 'estómago', 'intestino delgado', 'intestino grueso', 'esófago'],
  ['respuesta a estímulos', 'reproducción', 'homeostasis', 'crecimiento y desarrollo', 'metabolismo', 'adaptación', 'organización celular', 'irritabilidad'],
  ['proteínas', 'carbohidratos', 'lípidos', 'ácidos nucleicos', 'vitaminas', 'enzimas'],
  ['célula', 'tejido', 'órgano', 'sistema', 'organismo', 'población', 'comunidad', 'ecosistema', 'biosfera'],
  ['mitosis', 'meiosis', 'interfase', 'citocinesis', 'profase', 'metafase', 'anafase', 'telofase'],
  ['aerobia', 'anaerobia', 'fermentación láctica', 'fermentación alcohólica', 'glucólisis', 'ciclo de Krebs'],
  ['fotosíntesis', 'respiración celular', 'digestión', 'asimilación', 'excreción', 'transpiración', 'ósmosis', 'difusión'],
  // Química
  ['extensiva', 'intensiva', 'química', 'nuclear', 'física'],
  ['sólido', 'líquido', 'gas', 'plasma'],
  ['ácida', 'básica', 'neutra', 'anfótera'],
  ['enlace iónico', 'enlace covalente polar', 'enlace covalente no polar', 'enlace metálico', 'puente de hidrógeno'],
  ['destilación simple', 'filtración', 'decantación', 'evaporación', 'cristalización', 'cromatografía', 'imantación', 'centrifugación', 'tamizado'],
  ['síntesis', 'descomposición', 'sustitución simple', 'doble sustitución', 'neutralización', 'combustión', 'óxido-reducción'],
  ['carbono', 'hidrógeno', 'oxígeno', 'nitrógeno', 'sodio', 'cloro', 'calcio', 'hierro', 'potasio', 'magnesio', 'azufre', 'fósforo'],
  // Física (con símbolos SI en mayúscula exacta)
  ['conducción', 'convección', 'radiación', 'evaporación', 'condensación', 'sublimación', 'fusión', 'solidificación'],
  ['metro (m)', 'kilogramo (kg)', 'segundo (s)', 'newton (N)', 'joule (J)', 'watt (W)', 'pascal (Pa)', 'ampere (A)', 'volt (V)', 'ohm (Ω)', 'hertz (Hz)', 'kelvin (K)', 'mol (mol)'],
  ['velocidad', 'aceleración', 'desplazamiento', 'fuerza', 'masa', 'rapidez', 'energía', 'trabajo', 'potencia', 'presión', 'densidad', 'temperatura', 'tiempo', 'distancia'],
  ['se repelen', 'se atraen', 'permanecen en reposo', 'no interactúan'],
  ['en serie', 'en paralelo', 'mixto', 'abierto', 'en cortocircuito'],
  ['energía cinética', 'energía potencial gravitatoria', 'energía potencial elástica', 'energía térmica', 'energía eléctrica', 'energía química'],
  ['escalar', 'vectorial', 'fundamental', 'derivada'],
  // Geografía / Historia / Cívica / Filosofía / Economía
  ['Norte y occidental', 'Norte y oriental', 'Sur y occidental', 'Sur y oriental'],
  ['Norte', 'Sur', 'Este', 'Oeste', 'Noreste', 'Noroeste', 'Sureste', 'Suroeste'],
  ['montaña', 'meseta', 'llanura', 'depresión', 'valle', 'cordillera', 'sierra'],
  ['selva', 'bosque templado', 'desierto', 'tundra', 'pradera', 'estepa', 'sabana', 'taiga'],
  ['Tabasco', 'Estado de México', 'Yucatán', 'Jalisco', 'Veracruz', 'Oaxaca', 'Chiapas', 'Chihuahua', 'Sonora', 'Nuevo León', 'Puebla', 'Guanajuato'],
  ['primario', 'secundario', 'terciario', 'cuaternario'],
  ['representatividad', 'soberanía popular', 'pluralismo político', 'legalidad', 'rendición de cuentas', 'división de poderes', 'transparencia', 'participación ciudadana', 'equidad'],
  ['privacidad y consentimiento', 'acoso y trato digno', 'privacidad digital', 'organización y responsabilidad', 'discriminación', 'equidad', 'tolerancia y diálogo', 'autonomía moral'],
  ['ética aristotélica', 'ética kantiana', 'utilitarismo', 'epicureísmo', 'estoicismo', 'relativismo moral', 'racionalismo', 'empirismo'],
  ['justificación empírica', 'fiabilidad del testimonio', 'acierto accidental', 'popularidad', 'resistencia a la evidencia', 'coherencia lógica', 'falsabilidad'],
  ['administración científica', 'teoría clásica', 'modelo burocrático', 'relaciones humanas', 'enfoque de contingencia', 'teoría de sistemas'],
  ['escasez', 'costo de oportunidad', 'bien intermedio', 'productividad', 'interdependencia', 'inflación', 'ventaja comparativa', 'oferta y demanda', 'producto interno bruto'],
  ['activo', 'pasivo', 'capital', 'ingreso', 'gasto', 'costo'],
  ['enfoque complementario', 'comparación de perspectivas', 'análisis multicausal', 'reduccionismo', 'análisis cualitativo', 'análisis cuantitativo'],
];

function normKey(s) {
  return stripLatex(s).toLowerCase().replace(/[.,;:!?¿¡]+$/g, '').replace(/\s+/g, ' ').trim();
}

function findSemanticFamily(answer) {
  const key = normKey(answer);
  for (const fam of SEMANTIC_FAMILIES) {
    if (fam.some(entry => normKey(entry) === key)) return fam;
  }
  return null;
}

function capLike(sample, str) {
  if (/^[A-ZÁÉÍÓÚÑ]/.test(sample)) return str.charAt(0).toUpperCase() + str.slice(1);
  return str;
}

function buildSmartNumericDistractors(rawAnswer, seed) {
  const cleaned = cleanText(rawAnswer);
  const trailingDot = /\.$/.test(cleaned) ? '.' : '';
  const body = cleaned.replace(/\.$/, '').trim();

  // 1) Año histórico (1400..2025)
  const yearMatch = body.match(/^(\d{4})$/);
  if (yearMatch) {
    const y = Number(yearMatch[1]);
    if (y >= 1400 && y <= 2035) {
      const deltas = deterministicShuffle([-15, -8, -4, -2, 3, 6, 11, 18], seed);
      const out = [];
      for (const d of deltas) {
        const cand = y + d;
        if (cand >= 1450 && cand <= 2025 && cand !== y) out.push(String(cand) + trailingDot);
        if (out.length >= 3) break;
      }
      return out;
    }
  }

  // 2) Notación científica: $\frac{a}{b}\times 10^{e}$ [unit] o $a\times 10^{e}$ [unit]
  const sciMatch = body.match(/^\$([^$]+)\\times\s*10\^\{?(-?\d+)\}?\$(?:\s*(.+))?$/);
  if (sciMatch) {
    const coeff = sciMatch[1].trim();
    const exp = Number(sciMatch[2]);
    const unit = sciMatch[3] ? ' ' + sciMatch[3].trim() : '';
    const cands = [
      `$${coeff}\\times 10^{${exp + 1}}$${unit}${trailingDot}`,
      `$${coeff}\\times 10^{${exp - 1}}$${unit}${trailingDot}`,
      `$${coeff}\\times 10^{${exp >= 0 ? exp + 2 : exp - 2}}$${unit}${trailingDot}`,
      `$${coeff}\\times 10^{${-exp || 2}}$${unit}${trailingDot}`,
    ].filter(c => normKey(c) !== normKey(cleaned));
    return deterministicShuffle([...new Set(cands)], seed).slice(0, 3);
  }

  // 3) Fracción LaTeX: $\frac{a}{b}$ [unit]
  const fracMatch = body.match(/^\$(-?)\\frac\{(\d+)\}\{(\d+)\}\$(?:\s*(.+))?$/);
  if (fracMatch) {
    const sign = fracMatch[1];
    const num = Number(fracMatch[2]);
    const den = Number(fracMatch[3]);
    const unit = fracMatch[4] ? ' ' + fracMatch[4].trim() : '';
    if (num > 0 && den > 0) {
      const pairs = [
        [num + 1, den], [Math.max(1, num - 1), den],
        [num, den * 2], [num * 2, den],
        [den, num], [num + den, den], [num, den + 1],
      ];
      const out = [];
      const seen = new Set([`${sign}${num}/${den}`]);
      for (const [n, d] of deterministicShuffle(pairs, seed)) {
        if (n <= 0 || d <= 0 || n === d) continue;
        const g = (function gcd(x, y) { return y ? gcd(y, x % y) : x; })(n, d);
        const rn = n / g; const rd = d / g;
        if (rd === 1) continue;
        const k = `${sign}${rn}/${rd}`;
        if (seen.has(k)) continue;
        seen.add(k);
        out.push(`$${sign}\\frac{${rn}}{${rd}}$${unit}${trailingDot}`);
        if (out.length >= 3) break;
      }
      if (out.length === 3) return out;
    }
  }

  // 4) Vector o par ordenado en LaTeX: $(a, b)$ [unit]
  const vecMatch = body.match(/^\$\(([^,$]+),\s*([^)$]+)\)\$(?:\s*(.+))?$/);
  if (vecMatch) {
    const x = vecMatch[1].trim();
    const y = vecMatch[2].trim();
    const unit = vecMatch[3] ? ' ' + vecMatch[3].trim() : '';
    const cands = [
      `$(${y}, ${x})$${unit}${trailingDot}`,
      `$(-${x}, ${y})$${unit}${trailingDot}`,
      `$(${x}, -${y})$${unit}${trailingDot}`,
      `$(${y}, -${x})$${unit}${trailingDot}`,
    ].filter(c => normKey(c) !== normKey(cleaned));
    const uniq = [...new Set(cands)];
    if (uniq.length >= 3) return deterministicShuffle(uniq, seed).slice(0, 3);
  }

  // 5) Vector resultante $R=(a,b), \quad |R|=r$ [unit]
  const resVecMatch = body.match(/^\$R=\((-?\d+),\s*(-?\d+)\),\\quad\s*\|R\|=([^$]+)\$(?:\s*(.+))?$/);
  if (resVecMatch) {
    const rx = Number(resVecMatch[1]);
    const ry = Number(resVecMatch[2]);
    const mag = resVecMatch[3].trim();
    const unit = resVecMatch[4] ? ' ' + resVecMatch[4].trim() : '';
    const cands = [
      `$R=(${ry},${rx}),\\quad |R|=${mag}$${unit}${trailingDot}`,
      `$R=(${rx + 2},${ry - 1}),\\quad |R|=${Math.round(Math.hypot(rx + 2, ry - 1))}$${unit}${trailingDot}`,
      `$R=(${rx - 2},${ry + 2}),\\quad |R|=${Math.round(Math.hypot(rx - 2, ry + 2))}$${unit}${trailingDot}`,
    ].filter(c => normKey(c) !== normKey(cleaned));
    if (cands.length >= 3) return cands.slice(0, 3);
  }

  // 6) Número con unidad opcional (incluye multi-palabra y preserva formato $...$ para no delatar la correcta)
  const numUnit = body.match(/^(\$?)(-?\d+(?:\.\d+)?)\$?(?:\s*([a-zA-Z%°²³/\-\sáéíóúÁÉÍÓÚñÑ()^0-9\\{}]+))?$/);
  if (numUnit) {
    const wrapDollar = Boolean(numUnit[1]);
    const val = Number(numUnit[2]);
    const rawUnit = (numUnit[3] || '').trim();
    if (Number.isFinite(val) && rawUnit.length <= 32) {
      const isInt = Number.isInteger(val);
      const decs = isInt ? 0 : (numUnit[2].split('.')[1]?.length || 1);
      const fmt = n => {
        const s = isInt ? String(Math.round(n)) : Number(n.toFixed(decs)).toString();
        const numPart = wrapDollar ? `$${s}$` : s;
        return rawUnit ? `${numPart} ${rawUnit}${trailingDot}` : `${numPart}${trailingDot}`;
      };
      const cands = isInt
        ? (Math.abs(val) <= 12
          ? [val + 1, val + 2, val - 1, val * 2, val + 3, val + 4]
          : [val * 2, Math.round(val / 2), val + Math.max(2, Math.round(Math.abs(val) * 0.2)), val - Math.max(2, Math.round(Math.abs(val) * 0.2)), val + Math.max(5, Math.round(Math.abs(val) * 0.5)), Math.round(val * 1.5)])
        : [val * 2, val / 2, val + Math.max(0.2, Math.abs(val) * 0.25), val * 1.5, val * 0.75, val + 1];
      const out = [];
      const seen = new Set([normKey(cleaned)]);
      for (const c of deterministicShuffle(cands, seed)) {
        if (!Number.isFinite(c) || (val >= 0 && c <= 0)) continue;
        const label = fmt(c);
        const k = normKey(label);
        if (!seen.has(k)) { seen.add(k); out.push(label); }
        if (out.length >= 3) break;
      }
      if (out.length === 3) return out;
    }
  }
  return [];
}

function answerShape(ans) {
  const s = cleanText(ans);
  const plain = stripLatex(s);
  const hasLatex = /\$/.test(s);
  const isNum = /^[-+]?\d/.test(plain);
  const words = plain.split(/\s+/).filter(Boolean).length;
  const semi = (s.match(/;/g) || []).length;
  const hasArrow = /→/.test(s);
  const startsPorque = /^porque\b/i.test(plain);
  const unitMatch = s.match(/\s([a-zA-Z°²³/%]+(?:\s*\/\s*[a-zA-Z]+)?)\.?$/);
  const unit = isNum && unitMatch ? unitMatch[1].toLowerCase() : '';
  return { hasLatex, isNum, words, semi, hasArrow, startsPorque, unit };
}

function shapesCompatible(targetShape, candText) {
  const cs = answerShape(candText);
  if (cs.hasLatex !== targetShape.hasLatex) return false;
  if (cs.isNum !== targetShape.isNum) return false;
  if (targetShape.isNum && targetShape.unit !== cs.unit) return false;
  if ((targetShape.semi > 0) !== (cs.semi > 0)) return false;
  if (cs.hasArrow !== targetShape.hasArrow) return false;
  if (cs.startsPorque !== targetShape.startsPorque) return false;
  const ratio = Math.max(targetShape.words, cs.words) / Math.max(1, Math.min(targetShape.words, cs.words));
  if (ratio > 2.2) return false;
  if (Math.abs(targetShape.words - cs.words) > 6) return false;
  return true;
}

function pickPlausibleDistractors(correctAns, sameTemplateAnswers, sameBlockAnswers, sameTopicAnswers, seed) {
  const target = cleanText(correctAns);
  const targetKey = normKey(target);
  const tShape = answerShape(target);
  const out = [];
  const seen = new Set([targetKey]);
  const trailingDot = /\.$/.test(target) ? '.' : '';

  const tryPush = (cand, strictShape = true) => {
    const c = cleanText(cand);
    const k = normKey(c);
    if (!c || seen.has(k) || FORBIDDEN_RE.test(c) || YESNO_START_RE.test(c)) return false;
    if (c.length > 95) return false;
    if (strictShape && !shapesCompatible(tShape, c)) return false;
    seen.add(k);
    out.push(c);
    return out.length >= 3;
  };

  // 1) Familia semántica académica exacta (máxima calidad pedagógica)
  const fam = findSemanticFamily(target);
  if (fam) {
    for (const f of deterministicShuffle(fam, seed)) {
      const styled = capLike(target, f) + (/\.$/.test(f) ? '' : trailingDot);
      if (tryPush(styled, false)) return out;
    }
  }

  // 2) Distractores numéricos / fracciones / notación científica / vectores con unidad exacta
  const smartNums = buildSmartNumericDistractors(target, seed);
  for (const n of smartNums) { if (tryPush(n, false)) return out; }

  // 3) Respuestas de la MISMA sub-plantilla en source-bank (100% misma categoría)
  for (const c of deterministicShuffle(sameTemplateAnswers || [], seed + 7)) {
    if (tryPush(c, true)) return out;
  }

  // 4) Respuestas del mismo bloque/tema SOLO si tienen exactamente la misma forma estructural
  if (!tShape.isNum && !tShape.hasLatex) {
    for (const c of deterministicShuffle(sameBlockAnswers || [], seed + 13)) {
      if (tryPush(c, true)) return out;
    }
    for (const c of deterministicShuffle(sameTopicAnswers || [], seed + 29)) {
      if (tryPush(c, true)) return out;
    }
  }

  return out;
}

// --- Constructores estandarizados de reactivos del temario (tipos 4, 5, 6, 7, 12) ---
function makeBase(meta) {
  const out = {
    id: meta.id, code: meta.code, packageId: meta.packageId, stage: meta.stage,
    subject: meta.subject, topicRef: meta.topicRef, topicTitle: meta.topicTitle,
    sourceCode: meta.sourceCode || meta.id, level: meta.level || 2,
    skill: meta.skill || 'Razonamiento aplicado', calculator: Boolean(meta.calculator),
    stimulus: meta.stimulus ? cleanText(meta.stimulus) : '',
    question: cleanText(meta.question), explanation: cleanText(meta.explanation || ''),
    isOriginal: false,
  };
  if (meta.canvasSpec) out.canvasSpec = meta.canvasSpec;
  if (meta.figureSvg) out.figureSvg = meta.figureSvg;
  return out;
}

function mkTipo4(meta, correctText, distractors, seed) {
  const corr = cleanText(correctText);
  const dists = distractors.map(cleanText).filter(d => d && normKey(d) !== normKey(corr)).slice(0, 3);
  const opts = deterministicShuffle(
    [{ text: corr, isCorrect: true }, ...dists.map(text => ({ text, isCorrect: false }))],
    seed
  ).map((o, idx) => ({ ...o, id: String.fromCharCode(65 + idx) }));
  return { ...makeBase(meta), tipo: 4, tokenId: `${meta.id}_t1`, options: opts, correctAnswer: corr };
}

function mkTipo5(meta, categories, statements, seed) {
  const cats = categories.map(([id, title]) => ({ id, title: cleanText(title) }));
  const stmts = deterministicShuffle(
    statements.map(([text, category], idx) => ({ id: `${meta.id}_s${idx + 1}`, text: cleanText(text), category })),
    seed
  );
  const ansSummary = cats.map(c => `${c.title}: ${stmts.filter(s => s.category === c.id).map(s => s.text).join('; ')}`).join(' | ');
  return { ...makeBase(meta), tipo: 5, categories: cats, statements: stmts, correctAnswer: ansSummary };
}

function mkTipo6(meta, orderedSteps, seed) {
  const correctOrder = orderedSteps.map((text, idx) => ({ id: `${meta.id}_o${idx + 1}`, text: cleanText(text) }));
  const shuffled = deterministicShuffle(correctOrder, seed);
  if (shuffled.every((s, i) => s.id === correctOrder[i].id) && shuffled.length >= 2) {
    [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
  }
  return {
    ...makeBase(meta), tipo: 6,
    sentences: correctOrder, displayOrder: shuffled.map(s => s.id),
    correctAnswer: correctOrder.map((s, i) => `${i + 1}) ${s.text}`).join(' → '),
  };
}

function mkTipo12(meta, rows, seed) {
  const mapped = rows.map(([prompt, expected, opts], idx) => ({
    key: `r${idx + 1}`, prompt: cleanText(prompt), expected: cleanText(expected),
    options: deterministicShuffle(opts.map(cleanText), seed + idx * 17),
  }));
  return {
    ...makeBase(meta), tipo: 12, rows: mapped,
    correctAnswer: mapped.map(r => `${r.prompt} → ${r.expected}`).join(' | '),
  };
}

function mkTipo7(meta, expectedText, numericValue = null, tolerance = 0.01, unit = '') {
  return {
    ...makeBase(meta), tipo: 7, numericValue, tolerance, unit: cleanText(unit),
    expectedText: cleanText(expectedText),
    correctAnswer: cleanText(unit && !String(expectedText).includes(unit) ? `${expectedText} ${unit}` : expectedText),
  };
}

module.exports = {
  FORBIDDEN_RE, cleanText, stripLatex, deterministicHash, deterministicShuffle,
  templateFingerprint, isObjectiveCandidate, normKey, pickPlausibleDistractors,
  mkTipo4, mkTipo5, mkTipo6, mkTipo12, mkTipo7,
};
