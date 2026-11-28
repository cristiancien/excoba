'use strict';
// Generador web independiente del banco Temario: 126 temas × 20 reactivos = 2,520 reactivos.
// Garantiza: 0 "Respuesta modelo", 0 "Sí;/No;" abiertas, 0 duplicados exactos globales,
// 0 distractores heterogéneos y diversidad de formatos EXCOBA (tipos 4, 5, 6, 7, 12).

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { parseScalar } = require('../../composables/answerValidation.js');
const {
  FORBIDDEN_RE, cleanText, stripLatex, deterministicHash, deterministicShuffle,
  templateFingerprint, isObjectiveCandidate, normKey, pickPlausibleDistractors, mkTipo4, mkTipo7,
} = require('./demoexcoba-distractors.cjs');
const { getSpanishOriginals } = require('./demoexcoba-spanish-bank.cjs');
const { getLenguajeOriginals } = require('./demoexcoba-lenguaje-bank.cjs');
const { getSciencesOriginals } = require('./demoexcoba-sciences-bank.cjs');
const { getSocialsOriginals } = require('./demoexcoba-socials-bank.cjs');
const { getExtraOriginals } = require('./demoexcoba-extra-originals.cjs');
const { synthesizeMathItems } = require('./demoexcoba-math-synth.cjs');
const { attachTemarioVisual } = require('./demoexcoba-temario-visuals.cjs');
const {
  isCleanSourceCandidate,
  polishQuestionText,
  tryBuildBespokeTipo4,
  hasKeywordGiveaway,
  cleanMathAnswerAndUnit,
} = require('./demoexcoba-source-cleaner.cjs');

const TEMARIO_PACKAGES = Object.freeze([
  { id: 170, prefix: '1.1', stage: 'EDUCACIÓN PRIMARIA', subject: 'Español', careerCode: 'TEM170PRI01', careerName: 'TEMARIO EXCOBA - PRIMARIA ESPAÑOL (200)' },
  { id: 171, prefix: '1.2', stage: 'EDUCACIÓN PRIMARIA', subject: 'Matemáticas', careerCode: 'TEM171PRI02', careerName: 'TEMARIO EXCOBA - PRIMARIA MATEMÁTICAS (180)' },
  { id: 172, prefix: '2.1', stage: 'EDUCACIÓN SECUNDARIA', subject: 'Español', careerCode: 'TEM172SEC01', careerName: 'TEMARIO EXCOBA - SECUNDARIA ESPAÑOL (120)' },
  { id: 173, prefix: '2.2', stage: 'EDUCACIÓN SECUNDARIA', subject: 'Matemáticas', careerCode: 'TEM173SEC02', careerName: 'TEMARIO EXCOBA - SECUNDARIA MATEMÁTICAS (320)' },
  { id: 174, prefix: '2.3', stage: 'EDUCACIÓN SECUNDARIA', subject: 'Ciencias Naturales', careerCode: 'TEM174SEC03', careerName: 'TEMARIO EXCOBA - SECUNDARIA CIENCIAS NATURALES (240)' },
  { id: 175, prefix: '2.4', stage: 'EDUCACIÓN SECUNDARIA', subject: 'Ciencias Sociales', careerCode: 'TEM175SEC04', careerName: 'TEMARIO EXCOBA - SECUNDARIA CIENCIAS SOCIALES (380)' },
  { id: 176, prefix: '3.2', stage: 'BACHILLERATO', subject: 'Matemáticas para Cálculo', careerCode: 'TEM176BAC01', careerName: 'TEMARIO EXCOBA - BACHILLERATO MATEMÁTICAS (500)' },
  { id: 177, prefix: '3.3', stage: 'BACHILLERATO', subject: 'Física', careerCode: 'TEM177BAC02', careerName: 'TEMARIO EXCOBA - BACHILLERATO FÍSICA (160)' },
  { id: 178, prefix: '3.5', stage: 'BACHILLERATO', subject: 'Lenguaje', careerCode: 'TEM178BAC03', careerName: 'TEMARIO EXCOBA - BACHILLERATO LENGUAJE (420)' },
]);

const REACTIVOS_PER_TOPIC = 20;
const MATH_PREFIXES = new Set(['1.2', '2.2', '3.2']);

function getDomainOriginals(topicRef) {
  return [
    ...getSpanishOriginals(topicRef),
    ...getLenguajeOriginals(topicRef),
    ...getSciencesOriginals(topicRef),
    ...getSocialsOriginals(topicRef),
    ...getExtraOriginals(topicRef),
  ];
}

// Convierte un reactivo desde un candidato objetivo de source-bank.json (tipo 7 para matemáticas, tipo 4 para otras áreas)
function convertSourceCandidate(raw, meta, sameTemplateAnswers, sameBlockAnswers, sameTopicAnswers, isMath, seed) {
  if (!isObjectiveCandidate(raw, isMath) || !isCleanSourceCandidate(raw, isMath)) return null;
  // Intentar constructor a medida (homófonos, orden alfabético, grafías) antes del flujo general
  if (!isMath) {
    const bespoke = tryBuildBespokeTipo4(raw, meta, seed);
    if (bespoke) return bespoke;
  }
  const q = polishQuestionText(raw.q);
  const a = cleanText(raw.a);
  const work = cleanText(raw.work);
  const stim = cleanText(raw.intro);
  const itemMeta = {
    ...meta, sourceCode: raw.uid, level: raw.level || meta.level,
    skill: cleanText(raw.skill) || meta.skill, stimulus: stim, question: q,
    explanation: work || `Respuesta correcta: ${a}.`,
  };
  if (isMath) {
    const scalar = parseScalar(raw.a);
    const numOk = scalar && Number.isFinite(scalar.n / scalar.d) && Math.abs(scalar.n / scalar.d) < 1e9
      ? Math.round((scalar.n / scalar.d) * 10000) / 10000 : null;
    const tol = numOk !== null ? (Number.isInteger(numOk) ? 0.01 : 0.05) : 0.01;
    const cleaned = cleanMathAnswerAndUnit(a, scalar?.unit || '');
    return mkTipo7(itemMeta, cleaned.expectedText, numOk, tol, cleaned.unit);
  }
  // No-matemáticas: solo aceptar si obtenemos 3 distractores plausibles y sin pista léxica obvia
  const distractors = pickPlausibleDistractors(a, sameTemplateAnswers, sameBlockAnswers, sameTopicAnswers, seed);
  if (distractors.length < 3) return null;
  const built = mkTipo4(itemMeta, a, distractors, seed);
  if (hasKeywordGiveaway(built.question, built.options)) return null;
  return built;
}

// Selecciona candidatos objetivos con estricta diversidad de plantilla y 0 duplicados globales
function selectDiverseCandidates(ref, candidateBlocks, fallbackPool, usedIds, globalSeenQ, isMath, needed, topicAnswers, subTplAnswerMap) {
  const rawPool = [];
  for (const block of candidateBlocks) {
    const blockAnswers = block.items.filter(it => isObjectiveCandidate(it, isMath)).map(it => cleanText(it.a));
    for (let i = 0; i < block.items.length; i++) {
      const it = block.items[i];
      if (!isObjectiveCandidate(it, isMath)) continue;
      const fp = templateFingerprint(it.q);
      const tplKey = `${block.code}:${fp}`;
      const tplAnswers = subTplAnswerMap.get(tplKey) || [];
      rawPool.push({
        ...it, uid: `${block.code}_${String(i + 1).padStart(3, '0')}`,
        blockCode: block.code, blockAnswers, tplAnswers, intro: block.intro || '', fp,
      });
    }
  }
  const seedBase = deterministicHash(`sel:${ref}`);
  const ordered = deterministicShuffle(rawPool, seedBase);
  const fallbackOrdered = deterministicShuffle(
    fallbackPool.filter(it => isObjectiveCandidate(it, isMath)),
    seedBase ^ 0x55aa33cc
  );

  const chosen = [];
  const localIds = new Set();
  const fpCount = new Map();

  const tryPick = (pool, maxPerFp, allowReusedAcrossTopics) => {
    for (const cand of pool) {
      if (chosen.length >= needed) break;
      if (localIds.has(cand.uid)) continue;
      if (!allowReusedAcrossTopics && usedIds.has(cand.uid)) continue;
      if (!isCleanSourceCandidate(cand, isMath)) continue;
      const qPolished = polishQuestionText(cand.q);
      const qKey = normKey(qPolished);
      if (globalSeenQ.has(qKey)) continue;
      const curFp = fpCount.get(cand.fp) || 0;
      if (curFp >= maxPerFp) continue;
      if (!isMath) {
        const probeSeed = deterministicHash(`${ref}|${cand.uid}`);
        const bespoke = tryBuildBespokeTipo4(cand, { id: 'p', code: 'p', packageId: 0, stage: '', subject: '', topicRef: ref, topicTitle: '' }, probeSeed);
        if (!bespoke) {
          const probeDists = pickPlausibleDistractors(cand.a, cand.tplAnswers, cand.blockAnswers, topicAnswers, probeSeed);
          if (probeDists.length < 3) continue;
          const probeItem = mkTipo4({ id: 'p', code: 'p', packageId: 0, stage: '', subject: '', topicRef: ref, topicTitle: '', question: qPolished }, cand.a, probeDists, probeSeed);
          if (hasKeywordGiveaway(probeItem.question, probeItem.options)) continue;
        }
      }
      chosen.push(cand);
      localIds.add(cand.uid);
      globalSeenQ.add(qKey);
      fpCount.set(cand.fp, curFp + 1);
      if (!allowReusedAcrossTopics) usedIds.add(cand.uid);
    }
  };

  // Rondas progresivas: priorizar 1 por plantilla sin reusar entre temas -> 2 por plantilla -> fallback mismo paquete
  for (const cap of [1, 2, 3]) {
    tryPick(ordered, cap, false);
    if (chosen.length >= needed) break;
  }
  if (chosen.length < needed) {
    for (const cap of [1, 2, 3]) {
      tryPick(fallbackOrdered, cap, false);
      if (chosen.length >= needed) break;
    }
  }
  if (chosen.length < needed) {
    for (const cap of [2, 4, 6]) {
      tryPick(ordered, cap, true);
      if (chosen.length >= needed) break;
    }
  }
  if (chosen.length < needed) {
    for (const cap of [2, 4, 8]) {
      tryPick(fallbackOrdered, cap, true);
      if (chosen.length >= needed) break;
    }
  }
  return chosen;
}

function buildTemarioWebBank(sourcePath = path.join(__dirname, '..', '..', 'data', 'source-bank.json')) {
  const rawBytes = fs.readFileSync(sourcePath);
  const source = JSON.parse(rawBytes.toString('utf8'));
  const version = `web-demoexcoba-v3-${crypto.createHash('sha256').update(rawBytes).digest('hex').slice(0, 10)}`;

  const pkgByPrefix = new Map(TEMARIO_PACKAGES.map(p => [p.prefix, p]));
  const usedIds = new Set();
  const globalSeenQ = new Set();

  // Mapear respuestas objetivas por sub-plantilla (block:fp) y por paquete/prefijo
  const subTplAnswerMap = new Map();
  const pkgAnswerPools = new Map();
  for (const b of source.blocks) {
    const isMathBlock = b.area === 'Matemáticas';
    for (const it of b.items) {
      if (!isObjectiveCandidate(it, isMathBlock)) continue;
      const key = `${b.code}:${templateFingerprint(it.q)}`;
      if (!subTplAnswerMap.has(key)) subTplAnswerMap.set(key, []);
      subTplAnswerMap.get(key).push(cleanText(it.a));
    }
    for (const r of (b.refs || [])) {
      const pref = r.split('.').slice(0, 2).join('.');
      if (!pkgAnswerPools.has(pref)) pkgAnswerPools.set(pref, []);
      const isM = MATH_PREFIXES.has(pref);
      for (const it of b.items) {
        if (isObjectiveCandidate(it, isM)) pkgAnswerPools.get(pref).push(cleanText(it.a));
      }
    }
  }

  const pkgsMap = new Map(TEMARIO_PACKAGES.map(p => [p.id, { ...p, topics: [], items: [] }]));
  const allItems = [];

  for (const row of source.curriculum) {
    const ref = row.reference;
    const prefix = ref.split('.').slice(0, 2).join('.');
    const pkgMeta = pkgByPrefix.get(prefix);
    if (!pkgMeta) throw new Error(`Prefijo de temario sin paquete: ${ref}`);
    const pkg = pkgsMap.get(pkgMeta.id);
    const isMath = MATH_PREFIXES.has(prefix);
    const topicTitle = cleanText(row.title);

    const candidateBlocks = source.blocks.filter(b => (b.refs || []).includes(ref));
    const fallbackBlocks = source.blocks.filter(b => (b.refs || []).some(r => r.startsWith(prefix + '.')));
    const fallbackPool = fallbackBlocks.flatMap(b => {
      const bAns = b.items.filter(it => isObjectiveCandidate(it, isMath)).map(it => cleanText(it.a));
      return b.items.map((it, i) => {
        const fp = templateFingerprint(it.q);
        return {
          ...it, uid: `${b.code}_${String(i + 1).padStart(3, '0')}`,
          blockCode: b.code, blockAnswers: bAns,
          tplAnswers: subTplAnswerMap.get(`${b.code}:${fp}`) || [],
          intro: b.intro || '', fp,
        };
      });
    });

    const topicAnswers = candidateBlocks.flatMap(b =>
      b.items.filter(it => isObjectiveCandidate(it, isMath)).map(it => cleanText(it.a))
    );
    const combinedTopicAnswers = [...topicAnswers, ...(pkgAnswerPools.get(prefix) || [])];

    const makeMeta = (idx) => ({
      id: `T${ref.replace(/\./g, '_')}_${String(idx + 1).padStart(2, '0')}`,
      code: `T${ref.replace(/\./g, '_')}_${String(idx + 1).padStart(2, '0')}`,
      packageId: pkgMeta.id, stage: pkgMeta.stage, subject: pkgMeta.subject,
      topicRef: ref, topicTitle,
      level: (idx % 4) + 1, skill: 'Comprensión y razonamiento aplicado',
      calculator: ['1.2', '2.2', '2.3', '3.2', '3.3'].includes(prefix),
    });

    const topicItems = [];

    // 1) Reactivos originales de filosofía EXCOBA del dominio (Español, Lenguaje, Ciencias, Sociales)
    const origFactories = getDomainOriginals(ref);
    for (let i = 0; i < origFactories.length && topicItems.length < REACTIVOS_PER_TOPIC; i++) {
      const built = origFactories[i](makeMeta(topicItems.length), deterministicHash(`orig:${ref}:${i}`));
      const qKey = normKey(built.question);
      if (!globalSeenQ.has(qKey)) {
        globalSeenQ.add(qKey);
        topicItems.push(built);
      }
    }

    // 2) En Matemáticas: sintetizar 3-4 problemas paramétricos aplicados (máximo 2 por generador)
    if (isMath) {
      const synthCount = Math.min(4, REACTIVOS_PER_TOPIC - topicItems.length);
      const synth = synthesizeMathItems(ref, synthCount, offset => makeMeta(topicItems.length + offset));
      for (const s of synth) {
        const qKey = normKey(s.question);
        if (!globalSeenQ.has(qKey)) {
          globalSeenQ.add(qKey);
          topicItems.push(s);
        }
      }
    }

    // 3) Completar hasta 20 con candidatos objetivos y diversos de source-bank.json (0 Respuesta modelo)
    const remaining = REACTIVOS_PER_TOPIC - topicItems.length;
    if (remaining > 0) {
      const picked = selectDiverseCandidates(
        ref, candidateBlocks, fallbackPool, usedIds, globalSeenQ, isMath, remaining, combinedTopicAnswers, subTplAnswerMap
      );
      for (const raw of picked) {
        const meta = makeMeta(topicItems.length);
        const built = convertSourceCandidate(
          raw, meta, raw.tplAnswers, raw.blockAnswers, combinedTopicAnswers, isMath, deterministicHash(`${ref}|${raw.uid}`)
        );
        if (built) topicItems.push(built);
      }
    }

    // 4) Si aún faltan en Matemáticas, completar con más variantes aplicadas sintetizadas
    if (isMath && topicItems.length < REACTIVOS_PER_TOPIC) {
      const need = REACTIVOS_PER_TOPIC - topicItems.length;
      const extra = synthesizeMathItems(ref, need + 4, offset => makeMeta(topicItems.length + offset + 20));
      for (const s of extra) {
        if (topicItems.length >= REACTIVOS_PER_TOPIC) break;
        const qKey = normKey(s.question);
        if (!globalSeenQ.has(qKey)) { globalSeenQ.add(qKey); topicItems.push(s); }
      }
    }

    if (topicItems.length !== REACTIVOS_PER_TOPIC) {
      throw new Error(`Tema ${ref} (${topicTitle}) generó ${topicItems.length} reactivos en lugar de ${REACTIVOS_PER_TOPIC}`);
    }

    const finalTopicItems = topicItems.map((it, idx) => {
      const code = `T${ref.replace(/\./g, '_')}_${String(idx + 1).padStart(2, '0')}`;
      return attachTemarioVisual({ ...it, id: code, code, level: (idx % 4) + 1 });
    });

    for (const it of finalTopicItems) {
      if (FORBIDDEN_RE.test(JSON.stringify(it))) throw new Error(`Patrón prohibido detectado en ${it.id} (${ref})`);
      pkg.items.push(it);
      allItems.push(it);
    }
    pkg.topics.push({ ref, title: topicTitle, count: finalTopicItems.length });
  }

  return {
    version, totalTopics: source.curriculum.length, reactivosPerTopic: REACTIVOS_PER_TOPIC,
    totalReactivos: allItems.length,
    packages: [...pkgsMap.values()].map(p => ({ ...p, count: p.items.length })),
    items: allItems,
  };
}

module.exports = { TEMARIO_PACKAGES, REACTIVOS_PER_TOPIC, buildTemarioWebBank };
