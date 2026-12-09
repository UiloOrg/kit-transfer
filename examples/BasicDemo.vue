<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'design', label: '设计师', description: '视觉与交互' },
  { key: 'frontend', label: '前端工程师', description: 'Web 与桌面端' },
  { key: 'backend', label: '后端工程师', description: '接口与数据' },
  { key: 'qa', label: '测试工程师', description: '质量保障' },
];

const value = ref<TransferKey[]>(['design']);
</script>

<template>
  <div class="example-row">
    <UTransfer
      v-model="value"
      :data-source="dataSource"
      :titles="['可选成员', '已选成员']"
      searchable
      search-placeholder="搜索成员"
      show-select-all
      :list-height="220"
      empty-text="暂无成员"
    />
    <p class="hint">已选：{{ value.join('、') || '无' }}</p>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
