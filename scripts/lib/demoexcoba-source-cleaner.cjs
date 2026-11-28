'use strict';
// Limpiador estricto, pulidor de redacción natural y generador de distractores a medida
// para filtrar y transformar únicamente los reactivos realmente claros del banco curricular.

const { cleanText, stripLatex, deterministicShuffle, normKey, mkTipo4, mkTipo7 } = require('./demoexcoba-distractors.cjs');

// Patrones de banco fuente que se descartan SIEMPRE por ser robóticos, confusos, triviales o incompletos
const BANNED_SOURCE_Q_RE = new RegExp([
  '^en\\s+[^,]+,\\s+(?:el|la)\\s+[a-z\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1]+\\s+abri[o\u00f3]\\s+en\\s+\\d{4}',
  'ordena:\\s*cierre,\\s*apertura',
  'una\\s+biblioteca\\s+ampli[o\u00f3]\\s+su\\s+horario',
  'un\\s+barrio\\s+separa\\s+residuos',
  'un\\s+huerto\\s+escolar\\s+abastece',
  'una\\s+ruta\\s+ciclista\\s+conecta',
  'un\\s+pueblo\\s+repara\\s+fugas',
  '^biblioteca:\\s*cuentos',
  '^noticia\\s+sobre\\s+',
  '^pasa\\s+a\\s+indirecto:',
  '^sustituye\\s+ambos\\s+complementos',
  '^localiza\\s+el\\s+verbo\\s+incorrecto',
  'corrige\\s+el\\s+conector',
  '^explica\\s+la\\s+diferencia\\s+de\\s+significado\\s+entre',
  '^¿qu[e\u00e9]\\s+dato\\s+pedir[i\u00ed]as\\s+para\\s+precisar',
  '^¿qu[e\u00e9]\\s+cambia\\s+al\\s+pasar\\s+«',
  '^identifica\\s+la\\s+consecuencia\\.?$',
  '¿qu[e\u00e9]\\s+tipo\\s+de\\s+dato\\s+solicita\\?',
  '\\bgr[a\u00e1]fica\\s+[a-z]\\b',
  'construye\\s+tabla\\s+de\\s+frecuencias',
  '¿la\\s+cifra\\s+es\\s+un\\s+dato\\s+comprobable',
  'identifica\\s+el\\s+elemento\\s+indicado\\s+por\\s+significado',
  '^¿qu[e\u00e9]\\s+debe\\s+indicarse\\s+junto\\s+con\\s+cualquier\\s+medida',
  '^¿qu[e\u00e9]\\s+coincidencia\\s+o\\s+diferencia\\s+explica',
  '^identifica\\s+la\\s+voz\\s+en\\s+«',
  '^ordena\\s+de\\s+menor\\s+a\\s+mayor',
  '^indica\\s+coeficiente\\s+y\\s+grado',
  'aristas\\s+y\\s+v[e\u00e9]rtices',
  'uni[o\u00f3]n\\s+e\\s+intersecci[o\u00f3]n',
  '¿entre\\s+qu[e\u00e9]\\s+enteros\\s+consecutivos',
  'mayor\\s+lado\\s+entero',
  '¿qu[e\u00e9]\\s+rasgo\\s+sustenta\\s+la\\s+clasificaci[o\u00f3]n',
  '^mismo\\s+tipo\\s+de\\s+',
  '^desarrollo\\s+lateral\\s+de\\s+cilindro',
  'rango\\s+real\\.?$',
].join('|'), 'i');

// Respuestas de Matemáticas tipo 7 que no encajan limpiamente en un solo recuadro de texto
const AWKWARD_MATH_ANS_RE = /;|grado\s+\d|cuadrados|aristas|v[eé]rtices|uni[oó]n|intersecci[oó]n|sigue\s+\d|creciente|decreciente|c[oó]ncava|sim[eé]trica|paralela|perpendicular|recta\s+vertical|no\s+es\s+funci[oó]n|al\s+\d+%|entre\s+\d|^no\b|^s[ií]\b/i;

const GIVEAWAY_STOP = new Set([
  'entre', 'sobre', 'donde', 'desde', 'hasta', 'cuando', 'porque', 'como', 'para', 'todos', 'todas',
  'estos', 'estas', 'tiene', 'tienen', 'puede', 'pueden', 'cuales', 'indica', 'mayor', 'menor',
  'datos', 'texto', 'valor', 'forma', 'parte', 'punto', 'linea', 'recta', 'grado', 'media',
  'total', 'grupo', 'unidad', 'figura', 'angulo', 'numero', 'clase', 'funcion', 'proceso', 'sistema',
  'cambio', 'fuerza', 'masa', 'energia', 'cuerpo', 'region', 'siglo', 'guerra', 'leyes', 'poder',
]);

function isCleanSourceCandidate(raw, isMath) {
  const q = cleanText(raw?.q);
  const a = cleanText(raw?.a);
  if (!q || !a) return false;
  if (BANNED_SOURCE_Q_RE.test(q)) return false;
  if (isMath) {
    const plainA = stripLatex(a);
    if (plainA.length > 36 || AWKWARD_MATH_ANS_RE.test(plainA)) return false;
    if (/\by\b/i.test(plainA) && !/^-?\d+(?:\.\d+)?\s+y\s+-?\d+(?:\.\d+)?$/.test(plainA)) return false;
  }
  return true;
}

// Transforma enunciados telegráficos (estilo ficha con ":") en español natural claro estilo EXCOBA
function polishQuestionText(rawQ) {
  let q = cleanText(rawQ);
  let m;
  if ((m = q.match(/^Rombo de diagonales (\d+(?:\.\d+)?) y (\d+(?:\.\d+)?) (cm|m): [aá]rea\.?$/i))) {
    return `Calcula el área (en ${m[3]}²) de un rombo cuyas diagonales miden ${m[1]} ${m[3]} y ${m[2]} ${m[3]}.`;
  }
  if ((m = q.match(/^Tri[aá]ngulo de lados (\d+(?:\.\d+)?),\s*(\d+(?:\.\d+)?),\s*(\d+(?:\.\d+)?) (cm|m): per[ií]metro\.?$/i))) {
    return `Calcula el perímetro (en ${m[4]}) de un triángulo cuyos lados miden ${m[1]} ${m[4]}, ${m[2]} ${m[4]} y ${m[3]} ${m[4]}.`;
  }
  if ((m = q.match(/^Trapecio de bases (\d+(?:\.\d+)?) y (\d+(?:\.\d+)?) (cm|m) y [aá]rea (\d+(?:\.\d+)?) (?:cm²|m²): altura\.?$/i))) {
    return `Un trapecio tiene bases de ${m[1]} ${m[3]} y ${m[2]} ${m[3]}, y un área de ${m[4]} ${m[3]}². ¿Cuánto mide su altura (en ${m[3]})?`;
  }
  if ((m = q.match(/^Rect[aá]ngulo de [aá]rea (\d+(?:\.\d+)?) (cm²|m²) y base (\d+(?:\.\d+)?) (cm|m): altura\.?$/i))) {
    return `Un rectángulo tiene un área de ${m[1]} ${m[2]} y una base de ${m[3]} ${m[4]}. ¿Cuánto mide su altura (en ${m[4]})?`;
  }
  if ((m = q.match(/^Circunferencia de radio (\d+(?:\.\d+)?) (cm|m): longitud exacta\.?$/i))) {
    return `Calcula la longitud exacta de una circunferencia cuyo radio mide ${m[1]} ${m[2]} (puedes expresar el resultado con pi).`;
  }
  if ((m = q.match(/^Sector de [aá]ngulo \$?(\d+)\^\\circ\$? y [aá]rea \$?([^$]+)\$? (cm²|m²): radio\.?$/i))) {
    return `Un sector circular tiene un ángulo central de $${m[1]}^\\circ$ y un área de $${m[2]}$ ${m[3]}. ¿Cuánto mide su radio?`;
  }
  if ((m = q.match(/^Arco de longitud \$?([^$]+)\$? (cm|m) en radio (\d+(?:\.\d+)?) (cm|m): [aá]ngulo central\.?$/i))) {
    return `En una circunferencia de radio ${m[3]} ${m[4]}, un arco mide $${m[1]}$ ${m[2]}. ¿Cuánto mide su ángulo central (en grados)?`;
  }
  if ((m = q.match(/^[ÁA]ngulo inscrito de \$?(\d+)\^\\circ\$?: arco interceptado\.?$/i))) {
    return `En una circunferencia, un ángulo inscrito mide $${m[1]}^\\circ$. ¿Cuántos grados mide el arco que intercepta?`;
  }
  if ((m = q.match(/^Hipotenusa (\d+(?:\.\d+)?), cateto (\d+(?:\.\d+)?) (cm|m): otro cateto\.?$/i))) {
    return `Un triángulo rectángulo tiene una hipotenusa de ${m[1]} ${m[3]} y un cateto de ${m[2]} ${m[3]}. ¿Cuánto mide el otro cateto (en ${m[3]})?`;
  }
  if ((m = q.match(/^Catetos (\d+(?:\.\d+)?) y (\d+(?:\.\d+)?) (cm|m): hipotenusa\.?$/i))) {
    return `Un triángulo rectángulo tiene catetos de ${m[1]} ${m[3]} y ${m[2]} ${m[3]}. ¿Cuánto mide su hipotenusa (en ${m[3]})?`;
  }
  if ((m = q.match(/^Categor[ií]a con (\d+) % en gr[aá]fica circular: [aá]ngulo\.?$/i))) {
    return `En una gráfica circular, una categoría representa el ${m[1]} % del total. ¿Cuántos grados mide su sector?`;
  }
  if ((m = q.match(/^Pol[ií]gono regular:\s*per[ií]metro (\d+(?:\.\d+)?) (cm|m) y apotema (\d+(?:\.\d+)?) (cm|m)\.?\s*Halla el [aá]rea\.?$/i))) {
    return `Un polígono regular tiene un perímetro de ${m[1]} ${m[2]} y una apotema de ${m[3]} ${m[4]}. Calcula su área (en ${m[2]}²).`;
  }
  if ((m = q.match(/^Cuadril[aá]tero inscrito:\s*un [aá]ngulo mide \$?(\d+)\^\\circ\$?\.?\s*Halla el opuesto\.?$/i))) {
    return `En un cuadrilátero inscrito en una circunferencia, uno de sus ángulos interiores mide $${m[1]}^\\circ$. ¿Cuántos grados mide el ángulo opuesto?`;
  }
  if ((m = q.match(/^Dos cuerdas se cruzan:\s*segmentos (\d+),\s*(\d+) y (\d+),\s*\$?x\$?\s*(cm|m)\.?\s*Halla \$?x\$?\.?$/i))) {
    return `Dos cuerdas de una circunferencia se intersecan formando segmentos de ${m[1]} ${m[4]} y ${m[2]} ${m[4]} en la primera, y ${m[3]} ${m[4]} y $x$ en la segunda. Calcula el valor de $x$.`;
  }
  if ((m = q.match(/^Imagen \$?\(([^)]+)\)\$?,\s*vector \$?\(([^)]+)\)\$?:\s*punto original\.?$/i))) {
    return `Al trasladar un punto mediante el vector $(${m[2]})$ se obtiene la imagen $(${m[1]})$. ¿Cuáles son las coordenadas del punto original?`;
  }
  if ((m = q.match(/^Punto \$?\(([^)]+)\)\$? e imagen \$?\(([^)]+)\)\$?:\s*centro de simetr[ií]a\.?$/i))) {
    return `Bajo una simetría central, el punto $(${m[1]})$ tiene como imagen $(${m[2]})$. ¿Cuáles son las coordenadas del centro de simetría?`;
  }
  if ((m = q.match(/^Datos \[([^\]]+)\]:\s*frecuencia (relativa |acumulada )?de (.+)\.?$/i))) {
    const kind = m[1] ? m[1].trim() + ' ' : '';
    return `Considera el conjunto de datos $[${m[1] ? m[1] : m[1]}]$`.includes('undefined')
      ? `Considera el conjunto de datos [${m[1]}]. ¿Cuál es la frecuencia ${kind}del valor ${m[3].replace(/\.$/, '')}?`
      : `Considera el conjunto de datos [${m[1]}]. ¿Cuál es la frecuencia ${kind}del valor ${m[3].replace(/\.$/, '')}?`;
  }
  if ((m = q.match(/^Datos \[([^\]]+)\]:\s*total de observaciones\.?$/i))) {
    return `Considera el conjunto de datos [${m[1]}]. ¿Cuál es el número total de observaciones?`;
  }
  if ((m = q.match(/^Clasifica la relaci[oó]n:\s*(.+)\.?$/i))) {
    return `¿Qué relación semántica se presenta en el siguiente par: ${m[1].replace(/\.$/, '')}?`;
  }
  if ((m = q.match(/^Clasifica:\s*«([^»]+)»\.?$/i))) {
    return `Lee el siguiente ejemplo: «${m[1]}». ¿A qué categoría corresponde?`;
  }
  if ((m = q.match(/^Identifica la funci[oó]n predominante:\s*«([^»]+)»\.?$/i))) {
    return `¿Qué función del lenguaje predomina en el enunciado «${m[1]}»?`;
  }
  if ((m = q.match(/^Identifica la figura:\s*«([^»]+)»\.?$/i))) {
    return `¿Qué figura retórica se emplea en la expresión «${m[1]}»?`;
  }
  if ((m = q.match(/^Clasifica por su prop[oó]sito:\s*«([^»]+)»\.?$/i))) {
    return `Por su propósito comunicativo, ¿cómo se clasifica el fragmento «${m[1]}»?`;
  }
  if ((m = q.match(/^Identifica la intenci[oó]n:\s*«([^»]+)»\.?$/i))) {
    return `¿Cuál es la intención comunicativa principal del enunciado «${m[1]}»?`;
  }
  if ((m = q.match(/^Clasifica la relaci[oó]n de rima:\s*«([^»]+)»\.?$/i))) {
    return `¿Qué tipo de rima comparten las palabras «${m[1]}»?`;
  }
  if ((m = q.match(/^A est[aá] en (\d+°\s*[NS],\s*\d+°\s*[OE])\.?\s*Indica sus hemisferios\.?$/i))) {
    return `Un punto geográfico se ubica en las coordenadas ${m[1]}. ¿En qué hemisferios se localiza?`;
  }
  if ((m = q.match(/^Suma de [aá]ngulos interiores de un pol[ií]gono de (\d+) lados\.?$/i))) {
    return `¿Cuál es la suma de los ángulos interiores (en grados) de un polígono convexo de ${m[1]} lados?`;
  }
  if ((m = q.match(/^Sucesi[oó]n aritm[eé]tica:\s*\$?a_1=(-?\d+)\$?,\s*d=(-?\d+)\.?\s*Suma los primeros (\d+) t[eé]rminos\.?$/i))) {
    return `En una sucesión aritmética con primer término $a_1 = ${m[1]}$ y diferencia común $d = ${m[2]}$, calcula la suma de los primeros ${m[3]} términos.`;
  }
  if ((m = q.match(/^Convierte (.+) a (.+)\.?$/i))) {
    return `Convierte ${m[1]} a ${m[2].replace(/\.$/, '')}.`;
  }
  // Limpieza algebraica de signos dobles en ecuaciones: (x-(-2)) -> (x+2), (x-(2)) -> (x-2), +( -1 ) -> -1
  q = q
    .replace(/\(([xy])-\(-(\d+)\)\)/g, '($1+$2)')
    .replace(/\(([xy])-\((\d+)\)\)/g, '($1-$2)')
    .replace(/\(([xy])-0\)/g, '$1')
    .replace(/\+\(-(\d+)\)/g, '-$1')
    .replace(/\+\((\d+)\)/g, '+$1');

  // Convertidor universal de ficha telegráfica "<sujeto>: <magnitud pedida>." -> oración completa en español natural
  const colonM = q.match(/^(.+?):\s*([a-z\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1][a-z\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1\s,]{2,42})\.?$/i);
  if (colonM && !/[¿?]/.test(q)) {
    const subj = colonM[1].trim();
    const ask = colonM[2].trim();
    const askLow = ask.toLowerCase();
    const femRe = /^(?:altura|hipotenusa|longitud|media|mediana|moda|base|diagonal|apotema)/i;
    const plMascRe = /^(?:focos|v[eé]rtices|lados)/i;
    const art = plMascRe.test(askLow) ? 'los' : femRe.test(askLow) ? 'la' : 'el';
    if (/^(?:[aá]rea|volumen|per[ií]metro|altura|radio|hipotenusa|longitud|media|mediana|moda|rango|v[eé]rtice|foco|focos|centro|[aá]ngulo|pendiente|otro cateto|tercer lado)/i.test(askLow)) {
      const verb = /^(?:v[eé]rtice|foco|focos|centro|rango)/i.test(askLow) ? 'Determina' : 'Calcula';
      const subjClean = /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(subj) ? subj.charAt(0).toLowerCase() + subj.slice(1) : subj;
      return `${verb} ${art} ${askLow} para: ${subjClean}.`;
    }
  }
  return q;
}

// Convierte patrones especiales (homófonos, completar letra, orden alfabético) con distractores A MEDIDA
function tryBuildBespokeTipo4(raw, meta, seed) {
  const q = cleanText(raw.q);
  const a = cleanText(raw.a);
  const work = cleanText(raw.work);
  let m;

  // 1) Homófonos: "Elige calló/cayó: «dejó de hablar»."
  if ((m = q.match(/^Elige\s+([a-záéíóúñ]+)\/([a-záéíóúñ]+):\s*«([^»]+)»\.?$/i))) {
    const [, w1, w2, def] = m;
    const ans = a.replace(/\.$/, '').trim();
    const other = ans.toLowerCase() === w1.toLowerCase() ? w2 : w1;
    // Generar 2 distractores ortográficos cercanos pero incorrectos para el mismo par
    const alt1 = ans.replace(/ll/i, 'y').replace(/v/i, 'b').replace(/c(?=[ei])/i, 's').replace(/z/i, 's');
    const alt2 = other.replace(/[áéíóú]/i, ch => ({ á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' }[ch.toLowerCase()] || ch));
    const pool = [other, alt1, alt2, ans + 's', 'h' + ans].filter(x => x && x.toLowerCase() !== ans.toLowerCase());
    const uniq = [...new Set(pool.map(x => x.toLowerCase()))].slice(0, 3);
    if (uniq.length === 3) {
      return mkTipo4({
        ...meta, sourceCode: raw.uid,
        question: `¿Cuál de las siguientes formas ortográficas corresponde al significado «${def}»?`,
        explanation: work || `«${ans}» corresponde a «${def}».`,
      }, ans, uniq, seed);
    }
  }

  // 2) Orden alfabético: "Ordena alfabéticamente: broma, breve, brisa." -> 4 permutaciones de las MISMAS 3 palabras
  if ((m = q.match(/^Ordena alfab[eé]ticamente:\s*([a-záéíóúñ]+),\s*([a-záéíóúñ]+),\s*([a-záéíóúñ]+)\.?$/i))) {
    const words = [m[1], m[2], m[3]].sort((x, y) => x.localeCompare(y, 'es'));
    const corr = `${words[0]}, ${words[1]}, ${words[2]}`;
    const perms = [
      `${words[0]}, ${words[2]}, ${words[1]}`,
      `${words[1]}, ${words[0]}, ${words[2]}`,
      `${words[2]}, ${words[1]}, ${words[0]}`,
    ];
    return mkTipo4({
      ...meta, sourceCode: raw.uid,
      question: `Selecciona la opción que ordena alfabéticamente las palabras «${m[1]}», «${m[2]}» y «${m[3]}».`,
      explanation: `Al comparar letra por letra, el orden alfabético es ${corr}.`,
    }, corr, perms, seed);
  }

  // 3) Completar grafía: "Completa «prote_er» según el contexto..."
  if ((m = q.match(/^Completa\s+«([a-záéíóúñ]+)_([a-záéíóúñ]+)»/i))) {
    const ans = a.replace(/\.$/, '').trim();
    const pre = m[1], suf = m[2];
    const confusables = ['b', 'v', 'g', 'j', 's', 'c', 'z', 'y', 'll', 'h'];
    const cands = deterministicShuffle(confusables, seed)
      .map(ch => `${pre}${ch}${suf}`)
      .filter(w => w.toLowerCase() !== ans.toLowerCase());
    if (cands.length >= 3) {
      return mkTipo4({
        ...meta, sourceCode: raw.uid,
        question: q.replace(/^Completa/, 'Elige la escritura correcta para completar'),
        explanation: work || `La escritura normativa es «${ans}».`,
      }, ans, cands.slice(0, 3), seed);
    }
  }
  return null;
}

// Detecta si un reactivo tipo 4 regala la respuesta por repetir una palabra clave o por desbalance fuerte de longitud
function hasKeywordGiveaway(question, options) {
  const corrObj = (options || []).find(o => o.isCorrect);
  if (!corrObj) return true;
  const dists = options.filter(o => !o.isCorrect).map(o => o.text);
  const avgDistLen = dists.reduce((s, d) => s + d.length, 0) / Math.max(1, dists.length);
  if (corrObj.text.length > 32 && corrObj.text.length / Math.max(1, avgDistLen) > 1.65) return true;
  const qWords = new Set((String(question).toLowerCase().match(/[a-záéíóúñ]{5,}/g) || []).filter(w => !GIVEAWAY_STOP.has(w)));
  const corr = corrObj.text.toLowerCase();
  const distsLow = dists.map(d => d.toLowerCase());
  const cHits = [...qWords].filter(w => corr.includes(w));
  if (!cHits.length) return false;
  const anyDistShares = cHits.some(w => distsLow.some(d => d.includes(w)));
  return !anyDistShares;
}

// Limpia unidades duplicadas en respuestas abiertas matemáticas (evita "60 cm². cm2" o "36^°. grados")
function cleanMathAnswerAndUnit(expectedText, unit) {
  let text = stripLatex(expectedText).replace(/\^°/g, '°').replace(/\s+/g, ' ').trim();
  let u = cleanText(unit);
  if (u) {
    const normT = text.toLowerCase().replace(/²/g, '2').replace(/³/g, '3').replace(/°/g, 'grados');
    const normU = u.toLowerCase().replace(/²/g, '2').replace(/³/g, '3').replace(/°/g, 'grados');
    if (normT.includes(normU) || /grados|°|cm|m²|m³|%|pesos|años|km|kg|ml|l\b/i.test(text)) {
      u = '';
    }
  }
  return { expectedText: text, unit: u };
}

module.exports = {
  isCleanSourceCandidate,
  polishQuestionText,
  tryBuildBespokeTipo4,
  hasKeywordGiveaway,
  cleanMathAnswerAndUnit,
};
