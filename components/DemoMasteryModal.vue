<template>
  <div v-if="open" class="dm-bg" @click.self="$emit('close')">
    <div class="dm-modal" role="dialog" aria-label="Editar preguntas dominadas">
      <header class="dm-head">
        <strong>✓✓ Preguntas dominadas ({{ activeCount }})</strong>
        <button type="button" class="dm-x" @click="$emit('close')" title="Cerrar">×</button>
      </header>

      <div class="dm-controls">
        <input v-model="query" type="search" class="dm-search" placeholder="Filtrar por tema o texto..." aria-label="Filtrar dominadas" />
        <button v-if="snapshotItems.length" type="button" class="dm-btn dm-warn" @click="$emit('reset-all')" title="Quitar marca de dominada a todas">
          ↺ Resetear todas
        </button>
      </div>

      <div v-if="!snapshotItems.length" class="dm-empty">
        No hay preguntas marcadas como dominadas (✓✓). Marca cualquiera con el botón de doble paloma para excluirla del pool aleatorio de 180.
      </div>
      <div v-else-if="!filteredItems.length" class="dm-empty">
        Sin coincidencias para «{{ query }}».
      </div>

      <div v-else class="dm-list">
        <label v-for="it in filteredItems" :key="it.id" class="dm-row" :class="{ off: !masteredIds.has(String(it.id)) }">
          <input type="checkbox" :checked="masteredIds.has(String(it.id))" @change="$emit('toggle', it.id)" />
          <span class="dm-tag">{{ it.isOriginal ? it.subject : it.topicRef }}</span>
          <span class="dm-txt">{{ previewText(it) }}</span>
          <span class="dm-state">{{ masteredIds.has(String(it.id)) ? '✓✓' : '✓' }}</span>
        </label>
      </div>

      <footer class="dm-foot">
        <small>Desmarca las que quieras volver a incluir en el pool aleatorio.</small>
        <button type="button" class="dm-btn dm-ok" @click="$emit('close')">Listo</button>
      </footer>
    </div>
  </div>
</template>

<script>
const { ref, computed, watch } = Vue;

export default {
  props: {
    open: { type: Boolean, default: false },
    items: { type: Array, default: () => [] },
    masteredIds: { type: Object, default: () => new Set() },
  },
  emits: ['close', 'toggle', 'reset-all'],
  setup(props) {
    const query = ref('');
    const snapshotItems = ref([]);

    watch(() => props.open, isOpen => {
      if (isOpen) {
        query.value = '';
        snapshotItems.value = [...props.items];
      }
    }, { immediate: true });

    const activeCount = computed(() => snapshotItems.value.filter(it => props.masteredIds.has(String(it.id))).length);
    const filteredItems = computed(() => {
      const q = query.value.trim().toLowerCase();
      if (!q) return snapshotItems.value;
      return snapshotItems.value.filter(it =>
        String(it.topicRef || '').toLowerCase().includes(q)
        || String(it.subject || '').toLowerCase().includes(q)
        || String(it.topicTitle || '').toLowerCase().includes(q)
        || String(it.question || it.promptHtml || '').toLowerCase().includes(q)
      );
    });
    const previewText = it => String(it.question || it.promptHtml || it.topicTitle || it.id).replace(/\$/g, '').replace(/\s+/g, ' ').trim().slice(0, 74);
    return { query, snapshotItems, activeCount, filteredItems, previewText };
  },
};
</script>

<style scoped>
.dm-bg{position:fixed;inset:0;background:rgba(0,0,0,.68);display:flex;align-items:center;justify-content:center;z-index:1200;padding:12px}
.dm-modal{width:100%;max-width:500px;max-height:76vh;background:#141923;border:1.5px solid #2bc1ff;border-radius:7px;color:#f3f4f6;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 16px 40px rgba(0,0,0,.55)}
.dm-head{display:flex;align-items:center;justify-content:space-between;padding:8px 11px;background:#1e2636;border-bottom:1px solid #334155;font-size:13px;color:#38bdf8}
.dm-x{background:none;border:0;color:#cbd5e1;font-size:18px;line-height:1;cursor:pointer;padding:0 4px}
.dm-controls{display:flex;gap:6px;padding:8px 10px;border-bottom:1px solid #263142}
.dm-search{flex:1;background:#0f131b;border:1px solid #334155;color:#fff;border-radius:4px;padding:5px 8px;font-size:12px}
.dm-btn{background:#1f2735;color:#e5e7eb;border:1px solid #475569;border-radius:4px;padding:4px 9px;font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap}
.dm-warn{border-color:#f87171;color:#fecaca}.dm-ok{background:#0d4a41;border-color:#00d8b3;color:#fff}
.dm-empty{padding:16px 12px;font-size:12px;color:#9ca3af;text-align:center;line-height:1.45}
.dm-list{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:4px;padding:8px 10px}
.dm-row{display:flex;align-items:center;gap:7px;background:#1a2130;border:1px solid #2b3547;border-radius:4px;padding:5px 8px;cursor:pointer;font-size:11.5px}
.dm-row.off{opacity:.58;border-style:dashed}
.dm-tag{background:#0f2b3a;color:#7dd3fc;border:1px solid #0284c7;border-radius:3px;padding:1px 5px;font-size:10px;font-weight:700;flex-shrink:0}
.dm-txt{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#e5e7eb}
.dm-state{font-size:11px;font-weight:700;color:#38bdf8;flex-shrink:0}
.dm-row.off .dm-state{color:#94a3b8}
.dm-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;background:#10151f;border-top:1px solid #263142;font-size:11px;color:#9ca3af}
</style>
