<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '产品' },
  { key: 'b', label: '设计' },
  { key: 'c', label: '研发' },
];

const disabledValue = ref<TransferKey[]>(['a']);
const readOnlyValue = ref<TransferKey[]>(['b']);
const errorValue = ref<TransferKey[]>(['c']);
const warningValue = ref<TransferKey[]>([]);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">禁用</h3>
      <UTransfer
        v-model="disabledValue"
        :data-source="dataSource"
        :titles="['禁用', '禁用目标']"
        disabled
        searchable
        show-select-all
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">只读</h3>
      <UTransfer
        v-model="readOnlyValue"
        :data-source="dataSource"
        :titles="['只读', '只读目标']"
        read-only
        searchable
        show-select-all
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">错误</h3>
      <UTransfer
        v-model="errorValue"
        :data-source="dataSource"
        :titles="['错误', '错误目标']"
        status="error"
        :list-height="120"
        empty-text="请至少选择一项"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">警告</h3>
      <UTransfer
        v-model="warningValue"
        :data-source="dataSource"
        :titles="['警告', '警告目标']"
        status="warning"
        :list-height="120"
        empty-text="尚未选择"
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
