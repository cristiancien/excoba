/** Estado WhatsApp de reactivos (✓ leída / ✓✓ dominada), estadísticas de pool y persistencia por versión. */
(function (root) {
  'use strict';

  const MASTERY_STORAGE_KEY = 'excoba_demo_mastery_v1';

  function parseJson(storage, key) {
    try {
      const p = JSON.parse(storage?.getItem?.(key) || 'null');
      return p && typeof p === 'object' ? p : null;
    } catch (_) { return null; }
  }

  function readMasteryStore(storage) {
    const s = parseJson(storage, MASTERY_STORAGE_KEY);
    return s?.byVersion && typeof s.byVersion === 'object' ? s : { schema: 1, byVersion: {} };
  }

  function loadVersionMastery(storage, bankVersion, byId, getFp = null) {
    const ver = String(bankVersion || '');
    const store = readMasteryStore(storage);
    let entry = store.byVersion?.[ver];
    let isCarryover = false;
    if (!entry && ver.startsWith('web-demoexcoba-v4-')) {
      const candidates = Object.entries(store.byVersion || {})
        .filter(([k, v]) => k.startsWith('web-demoexcoba-v4-') && v && typeof v === 'object')
        .sort((a, b) => String(b[1].updatedAt || '').localeCompare(String(a[1].updatedAt || '')));
      if (candidates.length) { entry = candidates[0][1]; isCarryover = true; }
    }
    const readIds = new Set(), masteredIds = new Set();
    if (entry && typeof entry === 'object') {
      const savedFps = entry.fp && typeof entry.fp === 'object' ? entry.fp : null;
      const keepId = id => {
        const sid = String(id);
        const it = byId ? byId.get(sid) : null;
        if (byId && !it) return false;
        if (!isCarryover || !getFp || !savedFps || !savedFps[sid]) return true;
        return savedFps[sid] === getFp(it);
      };
      for (const id of (entry.readIds || [])) { if (keepId(id)) readIds.add(String(id)); }
      for (const id of (entry.masteredIds || [])) {
        if (keepId(id)) { masteredIds.add(String(id)); readIds.add(String(id)); }
      }
    }
    return { readIds, masteredIds };
  }

  function writeVersionMastery(storage, bankVersion, readIds, masteredIds, byId = null, getFp = null) {
    try {
      const ver = String(bankVersion || '');
      const store = readMasteryStore(storage);
      store.schema = 1;
      const fp = {};
      if (byId && getFp) {
        for (const id of readIds) { const it = byId.get(String(id)); if (it) fp[id] = getFp(it); }
        for (const id of masteredIds) { const it = byId.get(String(id)); if (it) fp[id] = getFp(it); }
      }
      store.byVersion[ver] = { readIds: [...readIds], masteredIds: [...masteredIds], fp, updatedAt: new Date().toISOString() };
      storage?.setItem?.(MASTERY_STORAGE_KEY, JSON.stringify(store));
    } catch (_) {}
  }

  function computePoolStats(items, masteredIds) {
    const list = Array.isArray(items) ? items : [];
    let mastered = 0;
    for (const it of list) if (masteredIds.has(String(it.id))) mastered++;
    return { mastered, total: list.length, remaining: Math.max(0, list.length - mastered) };
  }

  function buildTopicStatsMap(allItems, masteredIds) {
    const byTopic = new Map();
    for (const it of (allItems || [])) {
      const key = it.isOriginal ? `orig:${it.subject}` : `t:${it.topicRef}`;
      let row = byTopic.get(key);
      if (!row) { row = { key, ref: it.topicRef, title: it.topicTitle || it.subject, mastered: 0, total: 0, remaining: 0 }; byTopic.set(key, row); }
      row.total++;
      if (masteredIds.has(String(it.id))) row.mastered++;
    }
    for (const row of byTopic.values()) row.remaining = Math.max(0, row.total - row.mastered);
    return byTopic;
  }

  function getItemStatus(itemId, readIds, masteredIds) {
    const id = String(itemId || '');
    return masteredIds.has(id) ? 'mastered' : (readIds.has(id) ? 'read' : 'unread');
  }

  function createMasteryController({ Vue, storage, bankVersion, allItems, byId, getFp = null, onFirstPersist = null, sessionItems, activeSubjectGroup, selectionMode, selectedTopicRef }) {
    const { ref, computed } = Vue;
    const init = loadVersionMastery(storage, bankVersion, byId, getFp);
    const readIds = ref(init.readIds);
    const masteredIds = ref(init.masteredIds);
    const temarioPool = allItems.filter(it => !it.isOriginal);
    const persist = () => writeVersionMastery(storage, bankVersion, readIds.value, masteredIds.value, byId, getFp);

    const markRead = itemId => {
      const id = String(itemId || '');
      if (!id || !byId.has(id) || readIds.value.has(id)) return;
      readIds.value = new Set(readIds.value).add(id);
      persist();
    };
    const toggleMastered = (itemId, forceVal = null) => {
      const id = String(itemId || '');
      if (!id || !byId.has(id)) return;
      const nextM = new Set(masteredIds.value), nextR = new Set(readIds.value);
      const target = forceVal === null ? !nextM.has(id) : Boolean(forceVal);
      if (target) { nextM.add(id); nextR.add(id); } else nextM.delete(id);
      masteredIds.value = nextM; readIds.value = nextR;
      persist();
      if (onFirstPersist) onFirstPersist();
    };
    const unmasterItems = ids => {
      const rem = new Set((ids || []).map(String));
      if (!rem.size) return;
      const nextM = new Set(masteredIds.value);
      for (const id of rem) nextM.delete(id);
      masteredIds.value = nextM;
      persist();
    };
    const resetMastered = (scopeOnly = false) => {
      if (scopeOnly) return unmasterItems(sessionItems.value.map(it => it.id));
      masteredIds.value = new Set();
      persist();
    };

    const topicStatsMap = computed(() => buildTopicStatsMap(allItems, masteredIds.value));
    const topicStatsFor = it => {
      if (!it) return { mastered: 0, total: 0, remaining: 0, title: '' };
      return topicStatsMap.value.get(it.isOriginal ? `orig:${it.subject}` : `t:${it.topicRef}`) || { mastered: 0, total: 0, remaining: 0, title: it.topicTitle || it.subject };
    };
    const poolMastery = computed(() => {
      const isGlobalDemo = selectionMode.value === 'subject' && activeSubjectGroup.value?.isDemo180 && !selectedTopicRef.value;
      return isGlobalDemo
        ? { ...computePoolStats(temarioPool, masteredIds.value), scope: 'pool180' }
        : { ...computePoolStats(sessionItems.value, masteredIds.value), scope: 'session' };
    });
    const masteredList = computed(() => allItems.filter(it => masteredIds.value.has(String(it.id))));

    return {
      readIds, masteredIds, poolMastery, masteredList,
      markRead, toggleMastered, unmasterItems, resetMastered, topicStatsFor,
      itemMasteryStatus: it => getItemStatus(it?.id, readIds.value, masteredIds.value),
    };
  }

  root.EXCOBA_DEMO_MASTERY = {
    MASTERY_STORAGE_KEY, loadVersionMastery, writeVersionMastery, computePoolStats,
    buildTopicStatsMap, getItemStatus, createMasteryController,
  };
  if (typeof module === 'object' && module.exports) module.exports = root.EXCOBA_DEMO_MASTERY;
})(typeof window !== 'undefined' ? window : globalThis);
