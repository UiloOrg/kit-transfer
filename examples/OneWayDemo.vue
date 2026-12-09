<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '产品' },
  { key: 'b', label: '设计' },
  { key: 'c', label: '研发' },
];

const value = ref<TransferKey[]>(['a']);
</script>

<template>
  <div class="example-row">
    <UTransfer
      v-model="value"
      :data-source="dataSource"
      :titles="['单向来源', '单向目标']"
      one-way
      show-select-all
      searchable
      :list-height="160"
    />
    <p class="hint">目标列表中的条目不可移回源列表。</p>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
