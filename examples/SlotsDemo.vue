<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '产品', description: '需求与规划' },
  { key: 'b', label: '设计', description: '视觉与体验' },
  { key: 'c', label: '研发', description: '实现与交付' },
];

const value = ref<TransferKey[]>(['b']);
const emptyValue = ref<TransferKey[]>([]);
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">条目与底部插槽</h3>
      <UTransfer
        v-model="value"
        :data-source="dataSource"
        :titles="['自定义来源', '自定义目标']"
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
          <span>{{ side === 'source' ? '待选' : '已选' }}共 {{ total }} 项</span>
        </template>
      </UTransfer>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">空态插槽</h3>
      <UTransfer v-model="emptyValue" :data-source="[]" :titles="['来源', '目标']">
        <template #empty="{ side }">
          <span class="custom-empty">{{ side === 'source' ? '来源为空' : '目标为空' }}</span>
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
