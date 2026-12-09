<script setup lang="ts">
import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Design' },
  { key: 'b', label: 'Build' },
  { key: 'c', label: 'Test' },
];

const value: TransferKey[] = ['b'];
</script>

<template>
  <div class="gallery-demo">
    <UTransfer
      :model-value="value"
      :data-source="dataSource"
      :titles="['Source', 'Target']"
      size="sm"
      :list-height="24"
    />
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  width: calc(180 * var(--uilo-unit));
  gap: var(--uilo-space-1);
  padding: var(--uilo-space-3);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
  box-shadow: var(--uilo-shadow-sm);
}

.gallery-demo :deep(.u-transfer__layout) {
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  gap: var(--uilo-space-1);
}

.gallery-demo :deep(.u-transfer__header) {
  min-height: var(--uilo-space-4);
  gap: var(--uilo-space-1);
  padding: 0 var(--uilo-space-1);
}

.gallery-demo :deep(.u-transfer__title),
.gallery-demo :deep(.u-transfer__count) {
  font-size: var(--uilo-font-size-12);
}

.gallery-demo :deep(.u-transfer__body) {
  height: calc(24 * var(--uilo-unit));
  gap: 0;
  padding: 0;
}

.gallery-demo :deep(.u-transfer__item) {
  min-height: calc(20 * var(--uilo-unit));
  padding: 0 var(--uilo-space-1);
  font-size: var(--uilo-font-size-12);
}

.gallery-demo :deep(.u-transfer__actions) {
  gap: 0;
}

.gallery-demo :deep(.u-transfer__move) {
  width: calc(20 * var(--uilo-unit));
  min-width: calc(20 * var(--uilo-unit));
  height: calc(20 * var(--uilo-unit));
  min-height: calc(20 * var(--uilo-unit));
}

.gallery-demo :deep(.u-transfer__glyph) {
  font-size: var(--uilo-font-size-12);
}
</style>
