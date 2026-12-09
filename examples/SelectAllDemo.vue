<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '产品' },
  { key: 'b', label: '设计' },
  { key: 'c', label: '研发' },
  { key: 'd', label: '运营' },
];

const enabledValue = ref<TransferKey[]>(['a']);
const disabledValue = ref<TransferKey[]>([]);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">展示全选</h3>
      <UTransfer
        v-model="enabledValue"
        :data-source="dataSource"
        :titles="['可选成员', '已选成员']"
        show-select-all
        :list-height="140"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">关闭全选能力</h3>
      <UTransfer
        v-model="disabledValue"
        :data-source="dataSource"
        :titles="['关闭全选', '目标']"
        show-select-all
        :select-all="false"
        :list-height="140"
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
