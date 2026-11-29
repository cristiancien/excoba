/** Composable unificado para el entorno EXCOBA (70 muestra + 2,520 temario agrupados por materia). */
(function (root) {
  'use strict';

  const SUBJECT_GROUP_ORDER = [
    { key: 'DEMO180', label: 'Demostrativo', packageIds: [], isDemo180: true, isOriginal: false },
    { key: 'Español', label: 'Español', packageIds: [170, 172], isOriginal: false },
    { key: 'Matemáticas', label: 'Matemáticas', packageIds: [171, 173, 176], isOriginal: false },
    { key: 'Ciencias Naturales', label: 'C. Naturales', packageIds: [174], isOriginal: false },
    { key: 'Ciencias Sociales', label: 'C. Sociales', packageIds: [175], isOriginal: false },
    { key: 'Física', label: 'Física', packageIds: [177], isOriginal: false },
    { key: 'Lenguaje', label: 'Lenguaje', packageIds: [178], isOriginal: false },
    { key: 'ORIG', label: 'Interactivos', packageIds: [1670], isOriginal: true },
    { key: 'ALL', label: 'Todo el temario', packageIds: [170, 171, 172, 173, 174, 175, 176, 177, 178], isOriginal: false },
  ];

  function shuffleArray(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // Construye un examen demostrativo aleatorio de 180 reactivos siguiendo
  // estrictamente el orden de Temario.pdf: 20 reactivos aleatorios de cada
  // una de las 9 materias/bloques del temario (9 x 20 = 180).
  function buildRandomDemo180(packages, allItems, perPackage = 20, excludedIds = null) {
    const excluded = excludedIds instanceof Set ? excludedIds : new Set(excludedIds || []);
    const temarioPkgs = (packages || []).filter(p => !p.isOriginal);
    const chosen = [];

    for (const pkg of temarioPkgs) {
      const pkgItems = allItems.filter(it => !it.isOriginal && it.packageId === pkg.id && !excluded.has(String(it.id)));
      const topicOrder = new Map((pkg.topics || []).map((t, idx) => [t.ref, idx]));
      const byTopic = new Map();
      for (const it of pkgItems) {
        if (!byTopic.has(it.topicRef)) byTopic.set(it.topicRef, []);
        byTopic.get(it.topicRef).push(it);
      }

      const orderedRefs = (pkg.topics || []).map(t => t.ref).filter(r => byTopic.has(r));
      const picked = [];
      const seen = new Set();
      const targetCount = Math.min(perPackage, pkgItems.length);

      if (orderedRefs.length <= targetCount) {
        for (const ref of orderedRefs) {
          const pool = byTopic.get(ref);
          const pick = pool[Math.floor(Math.random() * pool.length)];
          if (pick && !seen.has(pick.id)) { picked.push(pick); seen.add(pick.id); }
        }
        const remRefs = shuffleArray(orderedRefs);
        let cursor = 0;
        while (picked.length < targetCount && remRefs.length && cursor < remRefs.length * 20) {
          const ref = remRefs[cursor % remRefs.length];
          cursor++;
          const avail = byTopic.get(ref).filter(it => !seen.has(it.id));
          if (!avail.length) continue;
          const pick = avail[Math.floor(Math.random() * avail.length)];
          picked.push(pick);
          seen.add(pick.id);
        }
      } else {
        for (const ref of shuffleArray(orderedRefs).slice(0, targetCount)) {
          const pool = byTopic.get(ref);
          const pick = pool[Math.floor(Math.random() * pool.length)];
          if (pick && !seen.has(pick.id)) { picked.push(pick); seen.add(pick.id); }
        }
      }

      picked.sort((a, b) => {
        const ta = topicOrder.get(a.topicRef) ?? 9999;
        const tb = topicOrder.get(b.topicRef) ?? 9999;
        return ta !== tb ? ta - tb : (a.level - b.level);
      });
      chosen.push(...picked.slice(0, targetCount));
    }

    return chosen;
  }

  const openEval = root.EXCOBA_OPEN_EVAL || (typeof require === 'function' ? require('./openAnswerEvaluator.js') : null);
  const masteryMod = root.EXCOBA_DEMO_MASTERY || (typeof require === 'function' ? require('./demoMastery.js') : null);
  const { roundToTwo, parseNumericAnswer, numbersMatchRounded, matchOpenMathExpression } = openEval;
  const { loadVersionMastery, createMasteryController } = masteryMod;

  function formatAnswerPreview(item, answer) {
    if (!item || answer == null) return 'Sin responder';
    if (item.tipo === 5) {
      const map = answer.map || {};
      if (!Object.keys(map).length) return 'Sin responder';
      return (item.categories || []).map(c => `${c.title}: ${(item.statements || []).filter(s => map[s.id] === c.id).map(s => s.text).join('; ') || '—'}`).join(' | ');
    }
    if (item.tipo === 6) {
      const seq = Array.isArray(answer.seq) ? answer.seq : [];
      const sep = item.isOriginal ? ' ' : ' → ';
      return seq.length ? seq.map((id, i) => `${i + 1}. ${(item.sentences || []).find(s => s.id === id)?.text || id}`).join(sep) : 'Sin responder';
    }
    if (item.tipo === 12) {
      const rows = (item.rows || []).map(r => `${r.prompt} → ${answer.rows?.[r.key] || '—'}`);
      return Object.values(answer.rows || {}).some(Boolean) ? rows.join(' | ') : 'Sin responder';
    }
    if (item.isOriginal) {
      if (item.tipo === 4 || item.tipo === 23) {
        const vals = (item.tokens || []).map(t => answer.tokens?.[t.id] || '—');
        return vals.some(v => v !== '—') ? vals.join(' | ') : 'Sin responder';
      }
      if ([3, 16, 18, 19, 24].includes(item.tipo)) {
        const picked = Array.isArray(answer.picked) ? answer.picked : [];
        if (!picked.length) return 'Sin responder';
        return item.areas ? picked.map(id => item.areas.find(a => a.id === id)?.title || id).join(' | ') : `${picked.length} frase(s) seleccionada(s)`;
      }
      if (item.fields) {
        const vals = item.fields.map(f => {
          const v = String(answer.fields?.[f.key] || '').trim();
          return v ? `${v}${f.unit ? ' ' + f.unit : ''}` : '—';
        });
        return vals.some(v => v !== '—') ? vals.join(' | ') : 'Sin responder';
      }
      return 'Sin responder';
    }
    if (item.tipo === 7) {
      const txt = String(answer.text ?? '').trim();
      return txt ? `${txt}${item.unit ? ' ' + item.unit : ''}` : 'Sin responder';
    }
    if (item.tipo === 4) {
      const opt = (item.options || []).find(o => o.id === answer.optionId);
      return opt ? `${opt.id}) ${opt.text}` : 'Sin responder';
    }
    return 'Sin responder';
  }

  function gradeDemoItem(item, answer) {
    if (!item || answer == null) return false;
    if (item.tipo === 5) {
      const map = answer.map || {};
      return (item.statements || []).length > 0 && item.statements.every(s => map[s.id] === s.category);
    }
    if (item.tipo === 6) {
      const seq = Array.isArray(answer.seq) ? answer.seq : [];
      return seq.length === (item.sentences || []).length && seq.every((id, i) => id === item.sentences[i].id);
    }
    if (item.tipo === 12) {
      const map = answer.rows || {};
      return (item.rows || []).length > 0 && item.rows.every(r => String(map[r.key] || '').trim().toLowerCase() === r.expected.trim().toLowerCase());
    }
    if (item.isOriginal) {
      if (item.tipo === 4 || item.tipo === 23) {
        const map = answer.tokens || {};
        return (item.tokens || []).length > 0 && item.tokens.every(t => {
          const best = t.options.find(o => o.correcta === 1) || t.options[0];
          return best && map[t.id] === best.val;
        });
      }
      if (item.tipo === 16 || item.tipo === 18) {
        const picked = Array.isArray(answer.picked) ? answer.picked : [];
        return picked.length > 0 && (item.correctIds || []).length > 0 && item.correctIds.every(id => picked.includes(id));
      }
      if (item.tipo === 3 || item.tipo === 19 || item.tipo === 24) {
        const want = (item.areas || []).filter(a => a.correcta).map(a => a.id);
        const picked = Array.isArray(answer.picked) ? answer.picked : [];
        return want.length > 0 ? want.length === picked.length && want.every(id => picked.includes(id)) : picked.length === (item.targetCount || (item.areas || []).length);
      }
      if (item.fields) {
        const map = answer.fields || {};
        return item.fields.every(f => {
          const raw = String(map[f.key] || '').trim();
          if (!raw) return false;
          const u = parseNumericAnswer(raw), e = parseNumericAnswer(f.expected);
          return u !== null && e !== null
            ? numbersMatchRounded(u, e, Number(f.tol) || 0.05)
            : raw.toLowerCase() === String(f.expected).trim().toLowerCase();
        });
      }
      return false;
    }
    if (item.tipo === 7) {
      const rawText = String(answer.text ?? answer ?? '').trim();
      if (!rawText) return false;
      if (item.numericValue !== null && item.numericValue !== undefined && Number.isFinite(Number(item.numericValue))) {
        if (numbersMatchRounded(parseNumericAnswer(rawText), Number(item.numericValue), Number(item.tolerance) || 0.01)) return true;
      }
      return matchOpenMathExpression(rawText, item.expectedText || item.correctAnswer);
    }
    if (item.tipo === 4) return Boolean((item.options || []).find(o => o.id === String(answer.optionId || '') && o.isCorrect));
    return false;
  }

  function isDemoItemAnswered(item, answer) {
    if (!item || answer == null) return false;
    if (item.tipo === 5) return (item.statements || []).length > 0 && item.statements.every(s => Boolean(answer.map?.[s.id]));
    if (item.tipo === 6) return Array.isArray(answer.seq) && answer.seq.length > 0;
    if (item.tipo === 12) return Object.values(answer.rows || {}).some(v => String(v || '').trim().length > 0);
    if (item.isOriginal) {
      if (item.tipo === 4 || item.tipo === 23) return Object.values(answer.tokens || {}).some(Boolean);
      if ([3, 16, 18, 19, 24].includes(item.tipo)) return Array.isArray(answer.picked) && answer.picked.length > 0;
      return item.fields ? Object.values(answer.fields || {}).some(v => String(v || '').trim().length > 0) : false;
    }
    if (item.tipo === 7) return String(answer.text ?? '').trim().length > 0;
    return item.tipo === 4 ? Boolean(answer.optionId) : false;
  }

  function formatSeconds(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const pad = n => String(n).padStart(2, '0');
    return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
  }

  const DEMO_LEGACY_KEY = 'excoba_demo_session_v1';
  const DEMO_STORAGE_KEY = 'excoba_demo_sessions_v2';

  function parseStorageJson(storage, key) {
    try {
      const p = JSON.parse(storage?.getItem?.(key) || 'null');
      return p && typeof p === 'object' ? p : null;
    } catch (_) { return null; }
  }

  function readVersionedStore(storage) {
    const s = parseStorageJson(storage, DEMO_STORAGE_KEY);
    return s?.byVersion && typeof s.byVersion === 'object' ? s : { schema: 2, byVersion: {} };
  }

  function itemFingerprint(it) {
    if (!it) return '';
    const s = [it.tipo, it.question || it.promptHtml || '', it.correctAnswer || '', it.expectedText || ''].join('|');
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }

  function loadVersionedSession(storage, bankVersion, byId) {
    const ver = String(bankVersion || '');
    const store = readVersionedStore(storage);
    const exact = store.byVersion?.[ver];
    if (exact && exact.bankVersion === ver) return exact;
    // Migra progreso compatible dentro de la misma serie v4 validando huella por reactivo (sin recalificar v3/cambiados)
    if (ver.startsWith('web-demoexcoba-v4-')) {
      const prev = Object.entries(store.byVersion || {})
        .filter(([k, v]) => k.startsWith('web-demoexcoba-v4-') && v && typeof v === 'object')
        .sort((a, b) => String(b[1].updatedAt || '').localeCompare(String(a[1].updatedAt || '')))[0]?.[1];
      if (prev) {
        const fps = prev.answerFingerprints || {};
        const hasFps = Object.keys(fps).length > 0;
        const nextAns = {};
        let changedCount = 0;
        for (const [k, v] of Object.entries(prev.answers || {})) {
          const it = byId.get(String(k));
          if (!it) { changedCount++; continue; }
          if (!hasFps || !fps[k] || fps[k] === itemFingerprint(it)) nextAns[k] = v;
          else changedCount++;
        }
        if (!(prev.hasFinished && changedCount > 0)) {
          return { ...prev, answers: nextAns, migratedFrom: prev.bankVersion };
        }
      }
    }
    const legacy = parseStorageJson(storage, DEMO_LEGACY_KEY);
    return legacy?.bankVersion === ver ? legacy : null;
  }

  function writeDemoStorage(storage, bankVersion, payload, byId) {
    try {
      const ver = String(bankVersion || '');
      const store = readVersionedStore(storage);
      store.schema = 2;
      const answerFingerprints = {};
      if (byId && payload?.answers) {
        for (const k of Object.keys(payload.answers)) {
          const it = byId.get(String(k));
          if (it) answerFingerprints[k] = itemFingerprint(it);
        }
      }
      store.byVersion[ver] = { ...payload, answerFingerprints, schema: 2, bankVersion: ver, updatedAt: new Date().toISOString() };
      const keys = Object.keys(store.byVersion);
      if (keys.length > 5) {
        keys.sort((a, b) => String(store.byVersion[b]?.updatedAt || '').localeCompare(String(store.byVersion[a]?.updatedAt || '')));
        for (const stale of keys.slice(5)) delete store.byVersion[stale];
      }
      storage?.setItem?.(DEMO_STORAGE_KEY, JSON.stringify(store));
    } catch (_) {}
  }

  function summarizeSavedSession(entry, fallbackVer) {
    if (!entry || typeof entry !== 'object') return null;
    return {
      bankVersion: String(entry.bankVersion || fallbackVer),
      updatedAt: entry.updatedAt || null,
      activeTitle: entry.activeTitle || entry.selectedSubjectKey || 'EXCOBA',
      selectedSubjectKey: entry.selectedSubjectKey || 'DEMO180',
      selectedTopicRef: entry.selectedTopicRef || '',
      answeredCount: Object.keys(entry.answers || {}).length,
      elapsedSeconds: Number.isFinite(Number(entry.elapsedSeconds)) ? Math.floor(Number(entry.elapsedSeconds)) : 0,
      hasFinished: Boolean(entry.hasFinished),
      frozenResults: entry.frozenResults || null,
    };
  }

  function collectArchivedSessions(storage, currentVersion, migratedFrom = '') {
    const ver = String(currentVersion || ''), skip = String(migratedFrom || '');
    const out = Object.entries(readVersionedStore(storage).byVersion || {})
      .filter(([k]) => k !== ver && k !== skip).map(([k, entry]) => summarizeSavedSession(entry, k)).filter(Boolean);
    const legacy = parseStorageJson(storage, DEMO_LEGACY_KEY);
    if (legacy && legacy.bankVersion !== ver) {
      const legVer = legacy.bankVersion || 'legacy-pre-v4';
      if (!out.some(s => s.bankVersion === legVer)) out.push(summarizeSavedSession(legacy, legVer));
    }
    return out;
  }

  function restoreDemo180(savedIds, packages, allItems, byId, excludedIds) {
    if (!Array.isArray(savedIds) || !savedIds.length) return buildRandomDemo180(packages, allItems, 20, excludedIds);
    const resolved = savedIds.map(id => byId.get(String(id))).filter(Boolean);
    return resolved.length >= Math.max(1, Math.floor(savedIds.length * 0.9))
      ? resolved
      : buildRandomDemo180(packages, allItems, 20, excludedIds);
  }

  root.useDemoExcoba = (datasetOverride = null) => {
    const { ref, computed } = root.Vue;
    let storage = null;
    try { storage = root.localStorage || null; } catch (_) { storage = null; }
    const raw = datasetOverride || root.EXCOBA_DEMO_TEMARIO || {
      version: 'empty', totalTopics: 0, reactivosPerTopic: 20, totalReactivos: 0, originalCount: 0, packages: [], items: [],
    };
    const bankVersion = String(raw.version || 'empty');
    const packages = raw.packages || [], allItems = raw.items || [];
    const byId = new Map(allItems.map(it => [String(it.id), it]));
    // Aislamiento estricto por versión del banco + exclusión inicial de dominadas en pool 180
    const saved = loadVersionedSession(storage, bankVersion, byId);
    const archivedSessions = ref(collectArchivedSessions(storage, bankVersion, saved?.migratedFrom));
    const initMastery = loadVersionMastery(storage, bankVersion, byId, itemFingerprint);

    const demo180Items = ref(restoreDemo180(saved?.demo180Ids, packages, allItems, byId, initMastery.masteredIds));
    const demo180Topics = () => packages.filter(p => !p.isOriginal).map(p => ({
      ref: String(p.id),
      prefix: p.prefix,
      title: `${p.prefix} · ${p.stage} · ${p.subject}`,
      subject: `${p.prefix} · ${p.stage} · ${p.subject}`,
      count: demo180Items.value.filter(it => it.packageId === p.id).length,
      packageStage: p.stage,
    }));

    // Agrupaciones por materia que exponen el demostrativo aleatorio (180 en orden del temario) + 2,520 por materia
    const subjectGroups = SUBJECT_GROUP_ORDER.map(def => {
      if (def.isDemo180) {
        return { ...def, count: demo180Items.value.length, topics: demo180Topics(), packages: [] };
      }
      const idSet = new Set(def.packageIds);
      const pkgs = packages.filter(p => idSet.has(p.id));
      const topics = pkgs.flatMap(p => (p.topics || []).map(t => ({ ...t, packageStage: p.stage, packageSubject: p.subject })));
      const count = pkgs.reduce((acc, p) => acc + (p.count || 0), 0);
      return { ...def, count, topics, packages: pkgs };
    }).filter(g => g.count > 0);

    const firstPkg = packages[0] || null;
    const validGroupKey = saved?.selectedSubjectKey && subjectGroups.some(g => g.key === saved.selectedSubjectKey)
      ? saved.selectedSubjectKey : (subjectGroups[0]?.key ?? 'DEMO180');
    const validPkgId = saved?.selectedPackageId && packages.some(p => p.id === Number(saved.selectedPackageId))
      ? Number(saved.selectedPackageId) : (firstPkg?.id ?? null);
    const savedAnswers = {};
    if (saved?.answers && typeof saved.answers === 'object') {
      for (const [k, v] of Object.entries(saved.answers)) {
        if (byId.has(String(k)) && v && typeof v === 'object') savedAnswers[k] = v;
      }
    }

    const selectedSubjectKey = ref(validGroupKey);
    const selectedPackageId = ref(validPkgId);
    const selectedTopicRef = ref(typeof saved?.selectedTopicRef === 'string' ? saved.selectedTopicRef : '');
    const selectionMode = ref(saved?.selectionMode === 'package' ? 'package' : 'subject');
    const currentIndex = ref(Math.max(0, Number.isInteger(saved?.currentIndex) ? saved.currentIndex : 0));
    const answers = ref(savedAnswers);
    const showResults = ref(Boolean(saved?.showResults));
    const hasFinished = ref(Boolean(saved?.hasFinished));
    const frozenResults = ref(saved?.frozenResults || null);
    const elapsedSeconds = ref(Math.max(0, Number.isFinite(Number(saved?.elapsedSeconds)) ? Math.floor(Number(saved.elapsedSeconds)) : 0));
    let intervalId = null;

    const activeSubjectGroup = computed(() => subjectGroups.find(g => g.key === selectedSubjectKey.value) || subjectGroups[0] || null);
    const activePackage = computed(() => packages.find(p => p.id === selectedPackageId.value) || packages[0] || null);

    const availableTopics = computed(() => {
      if (selectionMode.value === 'package') return activePackage.value?.topics || [];
      if (activeSubjectGroup.value?.isDemo180) return demo180Topics();
      return activeSubjectGroup.value?.topics || [];
    });

    const topicsByStage = computed(() => {
      const map = new Map();
      for (const t of availableTopics.value) {
        const grp = t.packageStage || t.stage || 'General';
        if (!map.has(grp)) map.set(grp, []);
        map.get(grp).push(t);
      }
      return [...map.entries()].map(([stage, topics]) => ({ stage, topics }));
    });

    // Mapa canónico del orden estricto de Temario.pdf (bloque -> subtema -> posición)
    const temarioOrderRank = new Map();
    let globalTopicRank = 0;
    for (const p of packages) {
      if (p.isOriginal) continue;
      for (const t of (p.topics || [])) {
        temarioOrderRank.set(`${p.id}:${t.ref}`, globalTopicRank++);
      }
    }
    const sortByTemarioOrder = list => [...list].sort((a, b) => {
      const ra = temarioOrderRank.get(`${a.packageId}:${a.topicRef}`) ?? 999999;
      const rb = temarioOrderRank.get(`${b.packageId}:${b.topicRef}`) ?? 999999;
      if (ra !== rb) return ra - rb;
      if (a.level !== b.level) return (a.level || 0) - (b.level || 0);
      return String(a.id).localeCompare(String(b.id));
    });

    const sessionItems = computed(() => {
      let pool;
      if (selectionMode.value === 'package') {
        pool = selectedPackageId.value ? allItems.filter(it => it.packageId === selectedPackageId.value) : allItems;
      } else if (activeSubjectGroup.value?.isDemo180) {
        pool = demo180Items.value;
      } else {
        const ids = new Set(activeSubjectGroup.value?.packageIds || []);
        const rawPool = ids.size ? allItems.filter(it => ids.has(it.packageId)) : allItems;
        pool = activeSubjectGroup.value?.isOriginal ? rawPool : sortByTemarioOrder(rawPool);
      }
      if (!selectedTopicRef.value) return pool;
      if (selectionMode.value === 'subject' && activeSubjectGroup.value?.isDemo180) {
        return pool.filter(it => String(it.packageId) === selectedTopicRef.value);
      }
      const filterBySubject = selectionMode.value === 'package'
        ? Boolean(activePackage.value?.isOriginal)
        : Boolean(activeSubjectGroup.value?.isOriginal);
      if (filterBySubject) return pool.filter(it => it.subject === selectedTopicRef.value);
      return pool.filter(it => it.topicRef === selectedTopicRef.value);
    });

    const currentItem = computed(() => sessionItems.value[currentIndex.value] || null);
    const totalCount = computed(() => sessionItems.value.length);
    const answeredCount = computed(() => sessionItems.value.filter(it => isDemoItemAnswered(it, answers.value[it.id])).length);
    const elapsedFormatted = computed(() => formatSeconds(elapsedSeconds.value));
    // Tiempo oficial de referencia: 1 min por reactivo (mín. 20 min, tope 3 h = 180 min para 180+)
    const timeLimitSeconds = computed(() => Math.min(180, Math.max(20, totalCount.value || 180)) * 60);
    const remainingSeconds = computed(() => timeLimitSeconds.value - elapsedSeconds.value);
    const clockStatus = computed(() => {
      if (remainingSeconds.value <= 0) return 'over';
      if (remainingSeconds.value <= 15 * 60) return 'warn';
      return 'ok';
    });
    const activeTitle = computed(() => {
      if (selectionMode.value === 'package') return activePackage.value?.subject || 'EXCOBA';
      return activeSubjectGroup.value?.label || 'EXCOBA';
    });

    // Ajustar índice restaurado al tamaño real de la sesión (sin perder progreso si cambia una actualización)
    if (sessionItems.value.length && currentIndex.value >= sessionItems.value.length) {
      currentIndex.value = sessionItems.value.length - 1;
    } else if (!sessionItems.value.length && selectedTopicRef.value) {
      selectedTopicRef.value = '';
      currentIndex.value = 0;
    }

    function persistSession() {
      writeDemoStorage(storage, bankVersion, {
        activeTitle: activeTitle.value, selectionMode: selectionMode.value, selectedSubjectKey: selectedSubjectKey.value,
        selectedPackageId: selectedPackageId.value, selectedTopicRef: selectedTopicRef.value,
        demo180Ids: demo180Items.value.map(it => it.id), currentIndex: currentIndex.value,
        answers: answers.value, elapsedSeconds: elapsedSeconds.value, hasFinished: hasFinished.value,
        showResults: showResults.value, frozenResults: frozenResults.value,
      }, byId);
    }
    function startClock() {
      if (intervalId) return;
      intervalId = setInterval(() => { elapsedSeconds.value += 1; if (elapsedSeconds.value % 5 === 0) persistSession(); }, 1000);
    }
    function stopClock() { if (intervalId) { clearInterval(intervalId); intervalId = null; } persistSession(); }
    const mastery = createMasteryController({
      Vue: root.Vue, storage, bankVersion, allItems, byId, getFp: itemFingerprint, onFirstPersist: persistSession,
      sessionItems, activeSubjectGroup, selectionMode, selectedTopicRef,
    });
    const { readIds, masteredIds, poolMastery, masteredList, markRead, toggleMastered, unmasterItems, resetMastered, topicStatsFor, itemMasteryStatus } = mastery;
    if (currentItem.value) markRead(currentItem.value.id);
    if (!saved || saved.migratedFrom) persistSession();

    function resetSessionState() {
      currentIndex.value = 0; answers.value = {}; showResults.value = false; hasFinished.value = false;
      frozenResults.value = null; elapsedSeconds.value = 0;
      if (currentItem.value) markRead(currentItem.value.id);
      persistSession();
    }
    function regenerateDemo180() {
      demo180Items.value = buildRandomDemo180(packages, allItems, 20, masteredIds.value);
      selectionMode.value = 'subject'; selectedSubjectKey.value = 'DEMO180'; selectedTopicRef.value = '';
      resetSessionState();
    }
    function selectSubjectGroup(key, topicRef = '') {
      const grp = subjectGroups.find(g => g.key === key) || subjectGroups[0];
      if (!grp) return;
      selectionMode.value = 'subject'; selectedSubjectKey.value = grp.key;
      selectedPackageId.value = grp.packageIds[0] ?? null; selectedTopicRef.value = String(topicRef || '');
      resetSessionState();
    }
    function selectPackage(pkgId, topicRef = null) {
      const idNum = Number(pkgId);
      selectionMode.value = 'package'; selectedPackageId.value = idNum;
      const pkg = packages.find(p => p.id === idNum);
      const owner = subjectGroups.find(g => g.key !== 'ALL' && g.packageIds.includes(idNum));
      if (owner) selectedSubjectKey.value = owner.key;
      selectedTopicRef.value = topicRef !== null ? String(topicRef) : (pkg?.isOriginal ? '' : (pkg?.topics?.[0]?.ref ?? ''));
      resetSessionState();
    }
    function selectTopic(topicRef) { selectedTopicRef.value = String(topicRef || ''); resetSessionState(); }
    function setAnswer(itemId, value) { answers.value = { ...answers.value, [itemId]: value }; markRead(itemId); persistSession(); }
    function goTo(index) {
      if (index >= 0 && index < sessionItems.value.length) {
        currentIndex.value = index; markRead(sessionItems.value[index]?.id); persistSession();
      }
    }
    function finish() {
      if (intervalId) { clearInterval(intervalId); intervalId = null; }
      const { totalCorrect, totalWrong, totalQuestions, percentage } = resultsSummary.value;
      frozenResults.value = { totalCorrect, totalWrong, totalQuestions, percentage, elapsedSeconds: elapsedSeconds.value, activeTitle: activeTitle.value, finishedAt: new Date().toISOString() };
      hasFinished.value = true; showResults.value = true; persistSession();
    }
    const STAGE_LABELS = { 'EDUCACIÓN PRIMARIA': 'Primaria', 'EDUCACIÓN SECUNDARIA': 'Secundaria', 'BACHILLERATO': 'Bachillerato', 'EXAMEN DEMOSTRATIVO': 'Examen Demostrativo' };
    const formatStageLabel = stage => STAGE_LABELS[String(stage || '').trim().toUpperCase()] || String(stage || '').trim() || 'General';

    const resultsSummary = computed(() => {
      const byGroup = new Map();
      const wrongIndices = [];
      let totalCorrect = 0;
      sessionItems.value.forEach((it, idx) => {
        const ok = gradeDemoItem(it, answers.value[it.id]);
        if (ok) totalCorrect++;
        else wrongIndices.push(idx);
        const groupLabel = `${formatStageLabel(it.stage)} › ${it.subject}`;
        if (!byGroup.has(groupLabel)) {
          byGroup.set(groupLabel, { key: groupLabel, title: groupLabel, correct: 0, wrongCount: 0, total: 0, wrongItems: [] });
        }
        const row = byGroup.get(groupLabel);
        row.total++;
        if (ok) row.correct++;
        else {
          row.wrongCount++;
          row.wrongItems.push({ index: idx, number: idx + 1, id: it.id, topicRef: it.topicRef, topicTitle: it.topicTitle });
        }
      });
      const rows = [...byGroup.values()];
      return {
        totalCorrect,
        totalWrong: wrongIndices.length,
        totalQuestions: sessionItems.value.length,
        percentage: sessionItems.value.length ? Math.round((totalCorrect / sessionItems.value.length) * 100) : 0,
        rows,
        wrongRows: rows.filter(r => r.wrongCount > 0),
        wrongIndices,
      };
    });

    return {
      version: raw.version,
      bankVersion,
      archivedSessions,
      frozenResults,
      totalTopics: raw.totalTopics,
      reactivosPerTopic: raw.reactivosPerTopic,
      totalReactivos: raw.totalReactivos,
      originalCount: raw.originalCount || 0,
      packages, subjectGroups, activeSubjectGroup, activePackage, activeTitle,
      availableTopics, topicsByStage,
      selectionMode, selectedSubjectKey, selectedPackageId, selectedTopicRef,
      sessionItems, currentIndex, currentItem, totalCount, answeredCount,
      answers, showResults, hasFinished, elapsedSeconds, elapsedFormatted,
      readIds, masteredIds, poolMastery, masteredList,
      timeLimitSeconds, remainingSeconds, clockStatus, resultsSummary,
      startClock, stopClock, selectSubjectGroup, regenerateDemo180, selectPackage, selectTopic, setAnswer, goTo,
      markRead, toggleMastered, unmasterItems, resetMastered, topicStatsFor, itemMasteryStatus,
      prev: () => goTo(currentIndex.value - 1),
      next: () => goTo(currentIndex.value + 1),
      finish, resetSessionState, persistSession,
      isAnswered: it => isDemoItemAnswered(it, answers.value[it.id]),
      isCorrect: it => gradeDemoItem(it, answers.value[it.id]),
      userAnswerText: it => formatAnswerPreview(it, answers.value[it.id]),
    };
  };

  root.EXCOBA_DEMO_UTILS = { roundToTwo, parseNumericAnswer, numbersMatchRounded, matchOpenMathExpression, formatAnswerPreview, gradeDemoItem, isDemoItemAnswered, formatSeconds, buildRandomDemo180 };
  if (typeof module === 'object' && module.exports) module.exports = root.EXCOBA_DEMO_UTILS;
})(typeof window !== 'undefined' ? window : globalThis);
