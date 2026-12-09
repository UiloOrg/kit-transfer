<script setup lang="ts">
import { ref } from 'vue';

import {
  UTransfer,
  type TransferItem,
  type TransferKey,
  type TransferSide,
} from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '产品', description: '需求与规划' },
  { key: 'b', label: '设计', description: '视觉与体验' },
  { key: 'c', label: '研发', description: '实现与交付' },
  { key: 'd', label: '运营', description: '增长与内容' },
];

const highlightValue = ref<TransferKey[]>(['b']);
const customValue = ref<TransferKey[]>(['c']);
const eventValue = ref<TransferKey[]>(['d']);
const lastSearch = ref('');

const onSearch = (side: TransferSide, query: string): void => {
  lastSearch.value = `${side === 'source' ? '源' : '目标'}：${query || '空'}`;
};

const byDescription = (query: string, item: TransferItem): boolean =>
  (item.description ?? '').toLowerCase().includes(query.trim().toLowerCase());
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">命中高亮与本地过滤</h3>
      <UTransfer
        v-model="highlightValue"
        :data-source="dataSource"
        :titles="['候选角色', '已分配角色']"
        searchable
        search-placeholder="搜索角色"
        :list-height="160"
        @search="onSearch"
      />
      <p class="hint">最近搜索：{{ lastSearch || '无' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义过滤函数</h3>
      <UTransfer
        v-model="customValue"
        :data-source="dataSource"
        :titles="['按说明搜索', '目标']"
        searchable
        search-placeholder="搜索说明"
        :filter-method="byDescription"
        :list-height="160"
        @search="onSearch"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">只派发搜索事件</h3>
      <UTransfer
        v-model="eventValue"
        :data-source="dataSource"
        :titles="['不过滤列表', '目标']"
        searchable
        :filterable="false"
        search-placeholder="输入关键字"
        :list-height="160"
        @search="onSearch"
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

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
