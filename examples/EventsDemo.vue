<script setup lang="ts">
import { ref } from 'vue';

import {
  UTransfer,
  type TransferItem,
  type TransferKey,
  type TransferSide,
} from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '杭州', description: '华东' },
  { key: 'b', label: '上海', description: '华东' },
  { key: 'c', label: '成都', description: '西南' },
  { key: 'd', label: '深圳', description: '华南' },
];

const value = ref<TransferKey[]>(['a']);
const lastEvent = ref('');
const lastConfirm = ref('');

const onChange = (keys: TransferKey[]): void => {
  lastEvent.value = `change：${keys.join('、') || '无'}`;
};
const onSearch = (side: TransferSide, query: string): void => {
  lastEvent.value = `search：${side} / ${query || '空'}`;
};
const onSelectChange = (side: TransferSide, keys: TransferKey[]): void => {
  lastEvent.value = `selectChange：${side} / ${keys.join('、') || '无'}`;
};
const onMove = (keys: TransferKey[], from: TransferSide, moved: TransferKey[]): void => {
  lastEvent.value = `move：${from} / ${moved.join('、')} → ${keys.join('、') || '无'}`;
};
const onConfirm = (keys: TransferKey[]): void => {
  lastConfirm.value = keys.join('、') || '无';
};
</script>

<template>
  <div class="example-row">
    <UTransfer
      v-model="value"
      :data-source="dataSource"
      :titles="['可选城市', '已选城市']"
      searchable
      search-placeholder="搜索城市"
      show-select-all
      confirmable
      :list-height="160"
      empty-text="暂无城市"
      @change="onChange"
      @search="onSearch"
      @select-change="onSelectChange"
      @move="onMove"
      @confirm="onConfirm"
    />
    <p class="hint">最近事件：{{ lastEvent || '无' }}</p>
    <p class="hint confirm-hint">确认：{{ lastConfirm || '未点击' }}</p>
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
