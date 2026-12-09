<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Product' },
  { key: 'b', label: 'Design' },
  { key: 'c', label: 'Engineering' },
];

const smValue = ref<TransferKey[]>(['a']);
const mdValue = ref<TransferKey[]>(['b']);
const lgValue = ref<TransferKey[]>(['c']);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Small</h3>
      <UTransfer
        v-model="smValue"
        :data-source="dataSource"
        :titles="['Source', 'Target']"
        size="sm"
        :list-height="120"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Medium</h3>
      <UTransfer
        v-model="mdValue"
        :data-source="dataSource"
        :titles="['Source', 'Target']"
        size="md"
        :list-height="120"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Large</h3>
      <UTransfer
        v-model="lgValue"
        :data-source="dataSource"
        :titles="['Source', 'Target']"
        size="lg"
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
