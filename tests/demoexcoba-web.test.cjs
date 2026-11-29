'use strict';
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { context, memoryStorage } = require('./test-utils.cjs');

function loadDemoEnv(storage = memoryStorage()) {
  const env = context({ storage, globals: { setInterval: () => 1, clearInterval() {} } });
  env.ctx['vue3-sfc-loader'] = { loadModule() {} };
  env.ctx.__SFC_OPTIONS__ = {};
  for (const file of [
    'data/questions.js',
    'data/demoexcoba-temario.js',
    'data/excoba-formulas.js',
    'composables/useQuestionBank.js',
    'composables/useTimer.js',
    'composables/useScoring.js',
    'composables/useTheme.js',
    'composables/useCalculator.js',
    'composables/openAnswerEvaluator.js',
    'composables/demoMastery.js',
    'composables/useDemoExcoba.js',
  ]) env.load(file);
  return env;
}

test('useDemoExcoba serves 70 original unique items + 20 reactivos per topic across all 126 topics and grades cleanly', () => {
  const env = loadDemoEnv();
  const demo = env.ctx.useDemoExcoba();
  assert.equal(demo.originalCount, 70);
  assert.equal(demo.totalTopics, 126);
  assert.equal(demo.reactivosPerTopic, 20);
  assert.equal(demo.totalReactivos, 2520);
  assert.equal(demo.packages.length, 10); // 1 showcase (70) + 9 Temario (2,520)
  // Default view is the random 180-question Demostrativo in strict Temario.pdf order (9 blocks x 20 = 180)
  const expectedPkgOrder = [170, 171, 172, 173, 174, 175, 176, 177, 178];
  const verifyStrictTemario180 = (items) => {
    assert.equal(items.length, 180);
    assert.equal(new Set(items.map(i => i.id)).size, 180, 'Demostrativo 180 items must be distinct');
    expectedPkgOrder.forEach((pkgId, blockIdx) => {
      const slice = items.slice(blockIdx * 20, (blockIdx + 1) * 20);
      assert.equal(slice.length, 20);
      const pkg = demo.packages.find(p => p.id === pkgId);
      const topicIdx = new Map(pkg.topics.map((t, idx) => [t.ref, idx]));
      let prevTopic = -1;
      for (const it of slice) {
        assert.equal(it.packageId, pkgId, `Block ${blockIdx} must stay strictly in package ${pkgId}`);
        const curTopic = topicIdx.get(it.topicRef);
        assert.ok(curTopic >= prevTopic, `Topics inside package ${pkgId} must stay in strict Temario.pdf order`);
        prevTopic = curTopic;
      }
    });
  };
  verifyStrictTemario180(demo.sessionItems.value);

  // Verify regenerateDemo180 keeps exact 9 x 20 strict Temario.pdf order
  demo.regenerateDemo180();
  verifyStrictTemario180(demo.sessionItems.value);

  // Verify subject-group aggregation exposes Demostrativo (180), all 2,520 temario items grouped by subject + 70 interactive
  const grpByKey = Object.fromEntries(demo.subjectGroups.map(g => [g.key, g.count]));
  assert.equal(grpByKey.DEMO180, 180);
  assert.equal(grpByKey.ORIG, 70);
  assert.equal(grpByKey['Matemáticas'], 1000);
  assert.equal(grpByKey['Español'], 320);
  assert.equal(grpByKey.ALL, 2520);
  // Verify every subject group stays strictly ordered by Temario.pdf curriculum sequence
  const curriculumRank = new Map();
  let r = 0;
  for (const p of demo.packages.filter(p => !p.isOriginal)) {
    for (const t of p.topics) curriculumRank.set(`${p.id}:${t.ref}`, r++);
  }
  for (const key of ['Español', 'Matemáticas', 'Ciencias Naturales', 'Ciencias Sociales', 'Física', 'Lenguaje', 'ALL']) {
    demo.selectSubjectGroup(key);
    let prev = -1;
    for (const it of demo.sessionItems.value) {
      const rank = curriculumRank.get(`${it.packageId}:${it.topicRef}`);
      assert.ok(rank !== undefined && rank >= prev, `${key} must stay in strict Temario.pdf order`);
      prev = rank;
    }
  }
  demo.selectSubjectGroup('Matemáticas');
  assert.equal(demo.totalCount.value, 1000);
  assert.equal(demo.topicsByStage.value.length, 3);
  demo.selectSubjectGroup('ALL');
  assert.equal(demo.totalCount.value, 2520);

  // Verify enriched formula catalog has 4 tabs with vars/tip/example help
  const formulas = env.ctx.EXCOBA_FORMULAS;
  assert.equal(formulas.tabs.length, 4);
  for (const t of formulas.tabs) {
    const cards = formulas.sections[t.id];
    assert.ok(cards.length >= 3);
    assert.ok(cards.every(c => c.vars && c.tip && c.example));
  }

  // Verify clock status transitions: ok -> warn (<= 15 min left) -> over (past limit, keeps running)
  demo.selectSubjectGroup('DEMO180');
  assert.equal(demo.timeLimitSeconds.value, 180 * 60);
  demo.elapsedSeconds.value = 100;
  assert.equal(demo.clockStatus.value, 'ok');
  demo.elapsedSeconds.value = 165 * 60; // 15 min remaining
  assert.equal(demo.clockStatus.value, 'warn');
  demo.elapsedSeconds.value = 185 * 60; // 5 min overtime, continues running
  assert.equal(demo.clockStatus.value, 'over');
  assert.equal(demo.elapsedFormatted.value, '03:05:00');

  // Verify finish() grades by general group (Etapa › Materia) and lists wrong items
  demo.selectSubjectGroup('DEMO180');
  const firstItem = demo.sessionItems.value[0];
  if (firstItem.tipo === 7) demo.setAnswer(firstItem.id, { text: String(firstItem.numericValue ?? firstItem.expectedText) });
  else if (firstItem.tipo === 4) demo.setAnswer(firstItem.id, { optionId: firstItem.options.find(o => o.isCorrect).id });
  else if (firstItem.tipo === 5) demo.setAnswer(firstItem.id, { map: Object.fromEntries(firstItem.statements.map(s => [s.id, s.category])) });
  else if (firstItem.tipo === 6) demo.setAnswer(firstItem.id, { seq: firstItem.sentences.map(s => s.id) });
  else if (firstItem.tipo === 12) demo.setAnswer(firstItem.id, { rows: Object.fromEntries(firstItem.rows.map(r => [r.key, r.expected])) });
  demo.finish();
  assert.equal(demo.hasFinished.value, true);
  assert.equal(demo.resultsSummary.value.totalCorrect, 1);
  assert.equal(demo.resultsSummary.value.totalWrong, 179);
  assert.equal(demo.resultsSummary.value.rows.length, 9);
  assert.equal(demo.resultsSummary.value.rows[0].title, 'Primaria › Español');
  assert.equal(demo.resultsSummary.value.rows[0].wrongItems.length, 19);

  // Switch to Bachillerato Matematicas para Calculo (176) and verify 20 reactivos per topic
  demo.selectPackage(176);
  assert.equal(demo.availableTopics.value.length, 25);
  assert.equal(demo.totalCount.value, 20);

  const utils = env.ctx.EXCOBA_DEMO_UTILS;

  // Verify independent showcase items (70 visual SVG/Canvas/LaTeX, 0 recovered/ references)
  const fs = require('node:fs');
  const rawBundle = fs.readFileSync('data/demoexcoba-temario.js', 'utf8');
  assert.equal(/recovered\/|Excoba3\//i.test(rawBundle), false);

  const origItems = env.ctx.EXCOBA_DEMO_TEMARIO.items.filter(i => i.isOriginal);
  assert.equal(origItems.length, 70);
  assert.ok(origItems.some(i => i.figureSvg), 'Expected procedural SVG figures');
  assert.ok(origItems.some(i => i.canvasSpec), 'Expected Canvas 2D plot specs');
  const expectedTipos = [3, 4, 5, 6, 7, 8, 11, 12, 15, 16, 18, 19, 22, 23, 24];
  const actualTipos = [...new Set(origItems.map(i => i.tipo))].sort((a, b) => a - b);
  assert.deepEqual(actualTipos, expectedTipos, 'All 15 DemoExcoba interactive question types must be present');
  const origT5 = origItems.find(i => i.tipo === 5);
  assert.ok(origT5 && origT5.statements.length > 0);
  const origRightMap = Object.fromEntries(origT5.statements.map(s => [s.id, s.category]));
  assert.equal(utils.gradeDemoItem(origT5, { map: origRightMap }), true);
  assert.equal(utils.gradeDemoItem(origT5, { map: {} }), false);

  const origT4 = origItems.find(i => i.tipo === 4);
  assert.ok(origT4 && origT4.tokens.length > 0);
  const origRightToks = Object.fromEntries(origT4.tokens.map(t => [t.id, (t.options.find(o => o.correcta === 1) || t.options[0]).val]));
  assert.equal(utils.gradeDemoItem(origT4, { tokens: origRightToks }), true);

  const origHotspot = origItems.find(i => i.tipo === 24 && i.areas?.length);
  assert.ok(origHotspot);
  const wantIds = origHotspot.areas.filter(a => a.correcta).map(a => a.id);
  assert.equal(utils.gradeDemoItem(origHotspot, { picked: wantIds }), true);
  assert.equal(utils.gradeDemoItem(origHotspot, { picked: [] }), false);

  // Grade one item of each type across Temario items (non-original)
  const temarioItems = env.ctx.EXCOBA_DEMO_TEMARIO.items.filter(i => !i.isOriginal);
  assert.equal(temarioItems.length, 2520);
  // All 1,000 Math Temario items (171, 173, 176) and all 240 Physics Temario items (2.3.2.* in 174 + all 177) must be tipo 7
  const mathItems = temarioItems.filter(i => [171, 173, 176].includes(i.packageId));
  assert.equal(mathItems.length, 1000);
  assert.ok(mathItems.every(i => i.tipo === 7), 'Every Mathematics Temario item must be open input box (tipo 7)');
  const physicsItems = temarioItems.filter(i => i.packageId === 177 || /^2\.3\.2\b/.test(i.topicRef));
  assert.equal(physicsItems.length, 240);
  assert.ok(physicsItems.every(i => i.tipo === 7 && Number.isFinite(Number(i.numericValue))), 'Every Physics Temario item must be open input box (tipo 7) with numericValue');

  const t7 = temarioItems.find(i => i.tipo === 7 && Number.isFinite(i.numericValue));
  const t7Alg = mathItems.find(i => i.numericValue === null);
  const t4 = temarioItems.find(i => i.tipo === 4);
  const t5 = temarioItems.find(i => i.tipo === 5);

  assert.equal(utils.gradeDemoItem(t7, { text: String(t7.numericValue) }), true);
  assert.equal(utils.gradeDemoItem(t7, { text: String(t7.numericValue + 9999) }), false);
  if (t7Alg) {
    assert.equal(utils.gradeDemoItem(t7Alg, { text: t7Alg.expectedText }), true);
  }
  assert.equal(utils.matchOpenMathExpression('-6, 6', 'x = -6; x = 6.'), true);
  assert.equal(utils.matchOpenMathExpression('6, -6', 'x = -6; x = 6.'), true);
  assert.equal(utils.matchOpenMathExpression('  14 y 12 ', '12 y 14 años.'), true);
  assert.equal(utils.matchOpenMathExpression('0, 4.25', 'x=0; x=(17)/(4).'), true);
  assert.equal(utils.matchOpenMathExpression('7x + 4x^2', '4 x^2 + 7 x'), true);
  assert.equal(utils.matchOpenMathExpression('y = 0.5x - 2', 'y=(x)/(2) - 2.'), true);
  assert.equal(utils.matchOpenMathExpression('6.28', '2 π cm.'), true);
  assert.equal(utils.matchOpenMathExpression('7, -4', '(7,-4).'), true);
  assert.equal(utils.matchOpenMathExpression('54x + 63', '(9)(6 x + 7)'), true);
  assert.equal(utils.matchOpenMathExpression('  no  ', 'No.'), true);
  assert.equal(utils.matchOpenMathExpression('999', '4 x^2 + 7 x'), false);
  // Decimal comma must normalize to 4.25 (never truncated to 4)
  assert.equal(utils.parseNumericAnswer('4,25'), 4.25);
  assert.equal(utils.parseNumericAnswer('-0,75'), -0.75);
  assert.equal(utils.matchOpenMathExpression('4,25', '4.25'), true);
  assert.equal(utils.matchOpenMathExpression('4,25', '4'), false);
  const decOpenItem = { isOriginal: false, tipo: 7, numericValue: 4.25, expectedText: '4.25', correctAnswer: '4.25', tolerance: 0.01 };
  const intOpenItem = { isOriginal: false, tipo: 7, numericValue: 4, expectedText: '4', correctAnswer: '4', tolerance: 0.01 };
  assert.equal(utils.gradeDemoItem(decOpenItem, { text: '4,25' }), true);
  assert.equal(utils.gradeDemoItem(intOpenItem, { text: '4,25' }), false);

  // Automatic rounding to 2 decimals + power (^) syntax support
  assert.equal(utils.parseNumericAnswer('2^3'), 8);
  assert.equal(utils.parseNumericAnswer('10^-2'), 0.01);
  assert.equal(utils.roundToTwo(3.14159), 3.14);
  assert.equal(utils.numbersMatchRounded(3.14159, 3.14, 0.01), true);
  assert.equal(utils.numbersMatchRounded(0.333333, 0.33, 0.01), true);

  const rightOpt = t4.options.find(o => o.isCorrect);
  const wrongOpt = t4.options.find(o => !o.isCorrect);
  assert.equal(utils.gradeDemoItem(t4, { optionId: rightOpt.id }), true);
  assert.equal(utils.gradeDemoItem(t4, { optionId: wrongOpt.id }), false);

  const rightMap = Object.fromEntries(t5.statements.map(s => [s.id, s.category]));
  const catIds = t5.categories.map(c => c.id);
  const wrongMap = Object.fromEntries(t5.statements.map(s => [s.id, s.category === catIds[0] ? catIds[1] : catIds[0]]));
  assert.equal(utils.gradeDemoItem(t5, { map: rightMap }), true);
  assert.equal(utils.gradeDemoItem(t5, { map: wrongMap }), false);

  // Temario quality guards: 0 "Respuesta modelo", 0 fake cards, 0 exact dupes, visual support, tipo 6 & 12
  const forbiddenRe = /respuesta\s*modelo|conclusi[oó]n\s+incompatible|dato\s+incongruente|no\s+corresponde\s+al\s+reactivo|representa\s+la\s+respuesta/i;
  assert.equal(temarioItems.filter(i => forbiddenRe.test(JSON.stringify(i))).length, 0, 'No temario item may contain Respuesta modelo or fake filler');
  assert.equal(temarioItems.filter(i => i.tipo === 4 && /^(?:s[ií]|no)(?:\s*$|[.,;:!?])/i.test(i.correctAnswer)).length, 0, 'No tipo 4 may have trivial Sí/No correctAnswer');
  assert.equal(new Set(temarioItems.map(i => i.question.toLowerCase().replace(/\s+/g, ' ').trim())).size, 2520, 'All 2,520 temario questions must be unique');
  assert.equal(temarioItems.filter(i => /villa luna|ordena: cierre|gr[aá]fica b:|sobre .+ a dice «ya son/i.test(i.question)).length, 0, 'Banned robotic templates must be absent');
  const optionSpoilerRe = /\(\s*(?:ej\.|como\s|por\s+presencia|la\s+fuerza\s+es|ataque\s+personal|flashback|aumenta\s+\d|identificaci[oó]n\s+directa|primera\s+persona)/i;
  assert.equal(temarioItems.filter(i => i.tipo === 4 && i.options.some(o => optionSpoilerRe.test(o.text))).length, 0, 'Tipo 4 options must never contain example/definition spoilers');
  const { artisanalFiles } = require('../scripts/lib/artisanal/index.cjs');
  for (const f of artisanalFiles) {
    const lc = fs.readFileSync(path.resolve(__dirname, '..', 'scripts', 'lib', 'artisanal', f), 'utf8').split(/\r?\n/).length;
    assert.ok(lc <= 600, `Artisanal file exceeds 600 lines: ${f} (${lc})`);
  }
  const visualTemario = temarioItems.filter(i => i.canvasSpec || i.figureSvg);
  assert.ok(visualTemario.length >= 200, 'Temario must include >= 200 visual-support items across Math/Physics/Geo/History');
  const drawers = require('../composables/demoCanvasDrawers.js');
  const builtinKinds = new Set(['bar-chart', 'line-graph', 'coord-plane', 'parabola-plot']);
  for (const v of visualTemario) {
    if (v.canvasSpec) assert.ok(builtinKinds.has(v.canvasSpec.kind) || typeof drawers[v.canvasSpec.kind] === 'function', `Unknown canvasSpec kind: ${v.canvasSpec.kind}`);
  }

  const t6 = temarioItems.find(i => i.tipo === 6);
  assert.ok(t6 && t6.sentences.length >= 3, 'Temario must include ordering (tipo 6) items');
  assert.equal(utils.gradeDemoItem(t6, { seq: t6.sentences.map(s => s.id) }), true);
  assert.equal(utils.gradeDemoItem(t6, { seq: [...t6.sentences.map(s => s.id)].reverse() }), false);

  const t12 = temarioItems.find(i => i.tipo === 12);
  assert.ok(t12 && t12.rows.length >= 3, 'Temario must include matching (tipo 12) items');
  assert.equal(utils.gradeDemoItem(t12, { rows: Object.fromEntries(t12.rows.map(r => [r.key, r.expected])) }), true);
  assert.equal(utils.gradeDemoItem(t12, { rows: {} }), false);
});

test('App.vue switches cleanly between classic (11,300) and DemoExcoba replica modes with persistence', () => {
  const storage = memoryStorage();
  const env = loadDemoEnv(storage);
  const state = env.component('App.vue').setup();

  assert.equal(state.uiMode.value, 'classic');
  assert.equal(state.bankQuestionCount, 11300);

  state.setUiMode('demoexcoba');
  assert.equal(state.uiMode.value, 'demoexcoba');
  assert.equal(storage.getItem('excoba_ui_mode_v1'), 'demoexcoba');
  assert.equal(state.bankQuestionCount, 11300);

  state.setUiMode('classic');
  assert.equal(state.uiMode.value, 'classic');
  assert.equal(storage.getItem('excoba_ui_mode_v1'), 'classic');
});

test('useTheme and useDemoExcoba persist same-version progress and isolate sessions across colliding bank versions', () => {
  const storage = memoryStorage();
  const env1 = loadDemoEnv(storage);
  const theme1 = env1.ctx.useTheme();
  assert.equal(theme1.isDarkMode.value, false);
  theme1.toggleTheme();
  assert.equal(theme1.isDarkMode.value, true);
  assert.equal(storage.getItem('excoba_theme_v1'), 'dark');

  const demo1 = env1.ctx.useDemoExcoba();
  demo1.selectSubjectGroup('Matemáticas', '2.2.3');
  demo1.goTo(7);
  const activeItem = demo1.currentItem.value;
  demo1.setAnswer(activeItem.id, { text: '42' });
  demo1.elapsedSeconds.value = 325;
  demo1.finish();

  // Same-version reload restores finished state, answers, selection, elapsed, and theme cleanly
  const env2 = loadDemoEnv(storage);
  const theme2 = env2.ctx.useTheme();
  assert.equal(theme2.isDarkMode.value, true, 'Theme must persist across reload');
  const demoSameVer = env2.ctx.useDemoExcoba();
  assert.equal(demoSameVer.selectedSubjectKey.value, 'Matemáticas');
  assert.equal(demoSameVer.selectedTopicRef.value, '2.2.3');
  assert.equal(demoSameVer.currentIndex.value, 7);
  assert.equal(demoSameVer.currentItem.value.id, activeItem.id);
  assert.deepEqual(demoSameVer.answers.value[activeItem.id], { text: '42' });
  assert.equal(demoSameVer.elapsedSeconds.value, 325);
  assert.equal(demoSameVer.hasFinished.value, true);

  // Legacy unversioned v3 attempt in excoba_demo_session_v1 with colliding IDs must NEVER be re-graded against a new bank version
  storage.setItem('excoba_demo_session_v1', JSON.stringify({
    schema: 1, selectedSubjectKey: 'DEMO180', hasFinished: true, showResults: true,
    answers: { [activeItem.id]: { text: 'v3-old-answer' } }, elapsedSeconds: 90,
  }));
  const updatedDataset = { ...env2.ctx.EXCOBA_DEMO_TEMARIO, version: 'web-demoexcoba-v99-new-questions' };
  const demoNewVer = env2.ctx.useDemoExcoba(updatedDataset);
  assert.equal(demoNewVer.hasFinished.value, false);
  assert.equal(demoNewVer.answers.value[activeItem.id], undefined, 'Old-version answers must not be re-graded against new questions');
  assert.ok(demoNewVer.archivedSessions.value.some(s => s.bankVersion === env1.ctx.EXCOBA_DEMO_TEMARIO.version));
  assert.ok(demoNewVer.archivedSessions.value.some(s => s.bankVersion === 'legacy-pre-v4' && s.hasFinished));
  assert.ok(storage.getItem('excoba_demo_session_v1'), 'Legacy session must remain preserved in storage');

  // Within v4 minor updates, unchanged questions carry over progress automatically while changed questions are isolated
  const changedId = demoSameVer.sessionItems.value[0].id;
  demoSameVer.resetSessionState();
  demoSameVer.selectSubjectGroup('Matemáticas', '2.2.3');
  const unchangedItem = demoSameVer.sessionItems.value[3];
  demoSameVer.setAnswer(unchangedItem.id, { text: String(unchangedItem.numericValue ?? unchangedItem.expectedText) });
  demoSameVer.toggleMastered(unchangedItem.id, true);
  demoSameVer.elapsedSeconds.value = 111;
  demoSameVer.persistSession();

  const minorUpdatedV4 = {
    ...env2.ctx.EXCOBA_DEMO_TEMARIO,
    version: 'web-demoexcoba-v4-minorpatch',
    items: env2.ctx.EXCOBA_DEMO_TEMARIO.items.map(it => it.id === changedId ? { ...it, question: 'Pregunta modificada v4' } : it),
  };
  const demoCarry = env2.ctx.useDemoExcoba(minorUpdatedV4);
  assert.equal(demoCarry.selectedSubjectKey.value, 'Matemáticas');
  assert.equal(demoCarry.elapsedSeconds.value, 111);
  assert.deepEqual({ ...demoCarry.answers.value[unchangedItem.id] }, { text: String(unchangedItem.numericValue ?? unchangedItem.expectedText) });
  assert.equal(demoCarry.itemMasteryStatus(unchangedItem), 'mastered');
});

test('useDemoExcoba tracks WhatsApp read (1 check) / mastered (2 checks), excludes mastered from random 180 pool, and supports reset/unmaster', () => {
  const storage = memoryStorage();
  const env = loadDemoEnv(storage);
  const demo = env.ctx.useDemoExcoba();

  // Initial item is automatically marked read (1 check); unvisited item stays unread
  const first = demo.sessionItems.value[0];
  const third = demo.sessionItems.value[2];
  assert.equal(demo.itemMasteryStatus(first), 'read');
  assert.equal(demo.itemMasteryStatus(third), 'unread');

  demo.goTo(2);
  assert.equal(demo.itemMasteryStatus(third), 'read');

  // Toggle mastered on entire 1.2.1 topic (20 items) and verify topic pool stats 5/20 -> 20/20
  demo.selectSubjectGroup('Matemáticas', '1.2.1');
  const topicItems = [...demo.sessionItems.value];
  assert.equal(topicItems.length, 20);
  for (let i = 0; i < 5; i++) demo.toggleMastered(topicItems[i].id, true);
  assert.deepEqual({ ...demo.poolMastery.value }, { mastered: 5, total: 20, remaining: 15, scope: 'session' });
  assert.equal(demo.topicStatsFor(topicItems[0]).mastered, 5);
  assert.equal(demo.topicStatsFor(topicItems[0]).remaining, 15);
  assert.equal(demo.itemMasteryStatus(topicItems[0]), 'mastered');

  // Master all 20 of topic 1.2.1 and regenerate random 180 pool: none of those 20 may appear in DEMO180
  for (const it of topicItems) demo.toggleMastered(it.id, true);
  demo.regenerateDemo180();
  const excludedSet = new Set(topicItems.map(it => it.id));
  assert.equal(demo.sessionItems.value.some(it => excludedSet.has(it.id)), false, 'Mastered items must never appear in random 180 pool');

  // Unmaster exact 2 items via edit action and verify only 18 remain mastered
  demo.unmasterItems([topicItems[0].id, topicItems[1].id]);
  assert.equal(demo.itemMasteryStatus(topicItems[0]), 'read');
  assert.equal(demo.masteredList.value.length, 18);

  // Persistence across reload in same bankVersion
  const env2 = loadDemoEnv(storage);
  const demo2 = env2.ctx.useDemoExcoba();
  assert.equal(demo2.masteredList.value.length, 18);
  assert.equal(demo2.itemMasteryStatus(topicItems[2]), 'mastered');

  // Scope reset & full reset restore mastered items back to read state
  demo2.selectSubjectGroup('Matemáticas', '1.2.1');
  assert.deepEqual({ ...demo2.poolMastery.value }, { mastered: 18, total: 20, remaining: 2, scope: 'session' });
  demo2.resetMastered(true);
  assert.equal(demo2.poolMastery.value.mastered, 0);
  assert.equal(demo2.itemMasteryStatus(topicItems[2]), 'read');
});
