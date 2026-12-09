<script setup lang="ts">
import { ref } from 'vue';

import {
  UTransfer,
  type TransferItem,
  type TransferKey,
  type TransferSide,
} from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Hangzhou', description: 'East China' },
  { key: 'b', label: 'Shanghai', description: 'East China' },
  { key: 'c', label: 'Chengdu', description: 'Southwest China' },
  { key: 'd', label: 'Shenzhen', description: 'South China' },
];

const value = ref<TransferKey[]>(['a']);
const lastEvent = ref('');
const lastConfirm = ref('');

const onChange = (keys: TransferKey[]): void => {
  lastEvent.value = `change: ${keys.join(', ') || 'none'}`;
};
const onSearch = (side: TransferSide, query: string): void => {
  lastEvent.value = `search: ${side} / ${query || 'empty'}`;
};
const onSelectChange = (side: TransferSide, keys: TransferKey[]): void => {
  lastEvent.value = `selectChange: ${side} / ${keys.join(', ') || 'none'}`;
};
const onMove = (keys: TransferKey[], from: TransferSide, moved: TransferKey[]): void => {
  lastEvent.value = `move: ${from} / ${moved.join(', ')} -> ${keys.join(', ') || 'none'}`;
};
const onConfirm = (keys: TransferKey[]): void => {
  lastConfirm.value = keys.join(', ') || 'none';
};
</script>

<template>
  <div class="example-row">
    <UTransfer
      v-model="value"
      :data-source="dataSource"
      :titles="['Available cities', 'Selected cities']"
      searchable
      search-placeholder="Search cities"
      show-select-all
      confirmable
      :list-height="160"
      empty-text="No cities"
      @change="onChange"
      @search="onSearch"
      @select-change="onSelectChange"
      @move="onMove"
      @confirm="onConfirm"
    />
    <p class="hint">Latest event: {{ lastEvent || 'none' }}</p>
    <p class="hint confirm-hint">Confirmed: {{ lastConfirm || 'not yet' }}</p>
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
