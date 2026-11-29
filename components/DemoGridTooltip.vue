<template>
  <div v-if="data" class="dqt" role="tooltip" :style="{ left: x + 'px', top: y + 'px' }">
    <div class="dqt-head">
      <span class="dqt-num">#{{ data.num }}</span>
      <span class="dqt-status" :class="'dqt-' + data.status">{{ data.statusLabel }}</span>
    </div>
    <div class="dqt-topic">{{ data.topic }}</div>
    <div class="dqt-ttitle">{{ data.topicTitle }}</div>
    <div class="dqt-bar">
      <span class="dqt-badge">✓✓ {{ data.mastered }}/{{ data.total }}</span>
      <span class="dqt-rem">{{ data.remaining }} por dominar</span>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    data: { type: Object, default: null },
    x: { type: Number, default: 0 },
    y: { type: Number, default: 0 },
  },
};
</script>

<style scoped>
.dqt{position:fixed;transform:translate(-50%,-100%);z-index:2000;background:#141923;border:1px solid #334155;border-radius:7px;padding:8px 11px;min-width:170px;max-width:250px;pointer-events:none;box-shadow:0 8px 28px rgba(0,0,0,.65);color:#f3f4f6;font-size:11.5px;line-height:1.45;font-family:Arial,Helvetica,sans-serif}
.dqt-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;gap:6px}
.dqt-num{font-weight:800;color:#ffc12b;font-size:12px}
.dqt-status{font-size:10px;font-weight:700;padding:1px 6px;border-radius:999px;white-space:nowrap}
.dqt-mastered{background:#092638;color:#38bdf8;border:1px solid #0284c7}
.dqt-read{background:#1a2130;color:#94a3b8;border:1px solid #475569}
.dqt-unread{background:#1a2130;color:#6b7280;border:1px solid #374151}
.dqt-topic{font-weight:700;color:#e5e7eb;font-size:11.5px}
.dqt-ttitle{color:#9ca3af;font-size:10.5px;margin-bottom:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:230px}
.dqt-bar{display:flex;align-items:center;gap:7px;border-top:1px solid #263142;padding-top:5px;margin-top:2px}
.dqt-badge{display:inline-flex;align-items:center;gap:3px;background:#0f2b3a;color:#38bdf8;border:1px solid #0284c7;border-radius:999px;padding:1px 7px;font-size:10px;font-weight:700}
.dqt-rem{color:#9ca3af;font-size:10px}
</style>
