<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '设计' },
  { key: 'b', label: '研发' },
  { key: 'c', label: '测试' },
];

const originalValue = ref<TransferKey[]>(['b', 'a']);
const pushValue = ref<TransferKey[]>(['b', 'a']);
const unshiftValue = ref<TransferKey[]>(['b', 'a']);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">原始顺序</h3>
      <UTransfer
        v-model="originalValue"
        :data-source="dataSource"
        :titles="['源', '按数据源顺序']"
        target-order="original"
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">追加到末尾</h3>
      <UTransfer
        v-model="pushValue"
        :data-source="dataSource"
        :titles="['源', '按添加顺序']"
        target-order="push"
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">插入到最前</h3>
      <UTransfer
        v-model="unshiftValue"
        :data-source="dataSource"
        :titles="['源', '最新在前']"
        target-order="unshift"
        :list-height="120"
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
