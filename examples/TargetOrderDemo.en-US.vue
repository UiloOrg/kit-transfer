<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Design' },
  { key: 'b', label: 'Engineering' },
  { key: 'c', label: 'Testing' },
];

const originalValue = ref<TransferKey[]>(['b', 'a']);
const pushValue = ref<TransferKey[]>(['b', 'a']);
const unshiftValue = ref<TransferKey[]>(['b', 'a']);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Original order</h3>
      <UTransfer
        v-model="originalValue"
        :data-source="dataSource"
        :titles="['Source', 'Data source order']"
        target-order="original"
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Append to end</h3>
      <UTransfer
        v-model="pushValue"
        :data-source="dataSource"
        :titles="['Source', 'Added order']"
        target-order="push"
        :list-height="120"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Insert at top</h3>
      <UTransfer
        v-model="unshiftValue"
        :data-source="dataSource"
        :titles="['Source', 'Newest first']"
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
