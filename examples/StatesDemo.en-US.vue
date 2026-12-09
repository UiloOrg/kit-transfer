<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Product' },
  { key: 'b', label: 'Design' },
  { key: 'c', label: 'Engineering' },
];

const disabledValue = ref<TransferKey[]>(['a']);
const readOnlyValue = ref<TransferKey[]>(['b']);
const errorValue = ref<TransferKey[]>(['c']);
const warningValue = ref<TransferKey[]>([]);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <UTransfer
        v-model="disabledValue"
        :data-source="dataSource"
        :titles="['Disabled', 'Disabled target']"
        disabled
        searchable
        show-select-all
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Read-only</h3>
      <UTransfer
        v-model="readOnlyValue"
        :data-source="dataSource"
        :titles="['Read-only', 'Read-only target']"
        read-only
        searchable
        show-select-all
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Error</h3>
      <UTransfer
        v-model="errorValue"
        :data-source="dataSource"
        :titles="['Error', 'Error target']"
        status="error"
        :list-height="120"
        empty-text="Select at least one item"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Warning</h3>
      <UTransfer
        v-model="warningValue"
        :data-source="dataSource"
        :titles="['Warning', 'Warning target']"
        status="warning"
        :list-height="120"
        empty-text="Nothing selected yet"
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
