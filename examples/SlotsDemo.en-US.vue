<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Product', description: 'Requirements and planning' },
  { key: 'b', label: 'Design', description: 'Visuals and experience' },
  { key: 'c', label: 'Engineering', description: 'Build and delivery' },
];

const value = ref<TransferKey[]>(['b']);
const emptyValue = ref<TransferKey[]>([]);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Item and footer slots</h3>
      <UTransfer
        v-model="value"
        :data-source="dataSource"
        :titles="['Custom source', 'Custom target']"
        searchable
        :list-height="140"
      >
        <template #item="{ item, checked }">
          <span class="custom-item" :class="{ 'is-checked': checked }">
            <span class="custom-item__label">{{ item.label }}</span>
            <span class="custom-item__description">{{ item.description }}</span>
          </span>
        </template>
        <template #footer="{ side, total }">
          <span>{{ side === 'source' ? 'Available' : 'Selected' }}: {{ total }}</span>
        </template>
      </UTransfer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Empty slot</h3>
      <UTransfer v-model="emptyValue" :data-source="[]" :titles="['Source', 'Target']">
        <template #empty="{ side }">
          <span class="custom-empty">{{
            side === 'source' ? 'Source is empty' : 'Target is empty'
          }}</span>
        </template>
      </UTransfer>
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

.custom-item {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  color: var(--uilo-color-text-primary);
}

.custom-item__label {
  font-weight: var(--uilo-font-weight-medium);
}

.custom-item__description {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.custom-item.is-checked .custom-item__label {
  color: var(--uilo-color-action-primary);
}

.custom-empty {
  display: block;
  padding: var(--uilo-space-3);
  color: var(--uilo-color-text-muted);
  text-align: center;
}
</style>
