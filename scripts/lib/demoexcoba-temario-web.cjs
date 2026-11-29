'use strict';
// Ensamblador 100% artesanal del banco Temario EXCOBA: 126 temas × 20 reactivos = 2,520 reactivos únicos.

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { FORBIDDEN_RE, cleanText, deterministicHash, normKey } = require('./demoexcoba-distractors.cjs');
const { getArtisanalOriginals, artisanalFiles } = require('./artisanal/index.cjs');
const { attachTemarioVisual } = require('./demoexcoba-temario-visuals.cjs');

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
const isPhysicsTopic = (prefix, ref) => prefix === '3.3' || /^2\.3\.2\b/.test(String(ref || ''));

function computeVersion(sourceBytes) {
  const hash = crypto.createHash('sha256').update(sourceBytes);
  const artDir = path.join(__dirname, 'artisanal');
  for (const file of artisanalFiles) {
    hash.update(fs.readFileSync(path.join(artDir, file)));
  }
  return `web-demoexcoba-v4-${hash.digest('hex').slice(0, 10)}`;
}

function buildTemarioWebBank(sourcePath = path.join(__dirname, '..', '..', 'data', 'source-bank.json')) {
  const rawBytes = fs.readFileSync(sourcePath);
  const source = JSON.parse(rawBytes.toString('utf8'));
  const version = computeVersion(rawBytes);

  const pkgByPrefix = new Map(TEMARIO_PACKAGES.map(p => [p.prefix, p]));
  const pkgsMap = new Map(TEMARIO_PACKAGES.map(p => [p.id, { ...p, topics: [], items: [] }]));
  const globalSeenQ = new Set();
  const allItems = [];

  for (const row of source.curriculum) {
    const ref = row.reference;
    const prefix = ref.split('.').slice(0, 2).join('.');
    const pkgMeta = pkgByPrefix.get(prefix);
    if (!pkgMeta) throw new Error(`Prefijo de temario sin paquete: ${ref}`);
    const pkg = pkgsMap.get(pkgMeta.id);
    const isMath = MATH_PREFIXES.has(prefix);
    const topicTitle = cleanText(row.title);

    const factories = getArtisanalOriginals(ref);
    if (factories.length !== REACTIVOS_PER_TOPIC) {
      throw new Error(`Tema ${ref} (${topicTitle}) tiene ${factories.length} reactivos artesanales en lugar de ${REACTIVOS_PER_TOPIC}`);
    }

    const topicItems = [];
    for (let i = 0; i < factories.length; i++) {
      const code = `T${ref.replace(/\./g, '_')}_${String(i + 1).padStart(2, '0')}`;
      const meta = {
        id: code,
        code,
        packageId: pkgMeta.id,
        stage: pkgMeta.stage,
        subject: pkgMeta.subject,
        topicRef: ref,
        topicTitle,
        level: (i % 4) + 1,
        skill: 'Comprensión y razonamiento aplicado',
        calculator: ['1.2', '2.2', '2.3', '3.2', '3.3'].includes(prefix),
      };
      const built = attachTemarioVisual(factories[i](meta, deterministicHash(`art:${ref}:${i}`)));
      const qKey = normKey(built.question);
      if (globalSeenQ.has(qKey)) {
        throw new Error(`Pregunta duplicada detectada en ${code} (${ref}): ${built.question}`);
      }
      globalSeenQ.add(qKey);
      if ((isMath || isPhysicsTopic(prefix, ref)) && built.tipo !== 7) {
        throw new Error(`Reactivo de Matemáticas/Física ${code} debe ser tipo 7 (es ${built.tipo})`);
      }
      if (FORBIDDEN_RE.test(JSON.stringify(built))) {
        throw new Error(`Patrón prohibido detectado en ${code} (${ref})`);
      }
      topicItems.push(built);
      pkg.items.push(built);
      allItems.push(built);
    }
    pkg.topics.push({ ref, title: topicTitle, count: topicItems.length });
  }

  return {
    version,
    totalTopics: source.curriculum.length,
    reactivosPerTopic: REACTIVOS_PER_TOPIC,
    totalReactivos: allItems.length,
    packages: [...pkgsMap.values()].map(p => ({ ...p, count: p.items.length })),
    items: allItems,
  };
}

module.exports = { TEMARIO_PACKAGES, REACTIVOS_PER_TOPIC, buildTemarioWebBank };
