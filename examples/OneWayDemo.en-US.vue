<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Product' },
  { key: 'b', label: 'Design' },
  { key: 'c', label: 'Engineering' },
];

const value = ref<TransferKey[]>(['a']);
</script>

<template>
  <div class="example-row">
    <UTransfer
      v-model="value"
      :data-source="dataSource"
      :titles="['One-way source', 'One-way target']"
      one-way
      show-select-all
      searchable
      :list-height="160"
    />
    <p class="hint">Items in the target list cannot move back to the source list.</p>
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
