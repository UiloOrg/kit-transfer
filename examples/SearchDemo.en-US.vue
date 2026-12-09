<script setup lang="ts">
import { ref } from 'vue';

import {
  UTransfer,
  type TransferItem,
  type TransferKey,
  type TransferSide,
} from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Product', description: 'Requirements and planning' },
  { key: 'b', label: 'Design', description: 'Visuals and experience' },
  { key: 'c', label: 'Engineering', description: 'Build and delivery' },
  { key: 'd', label: 'Operations', description: 'Growth and content' },
];

const highlightValue = ref<TransferKey[]>(['b']);
const customValue = ref<TransferKey[]>(['c']);
const eventValue = ref<TransferKey[]>(['d']);
const lastSearch = ref('');

const onSearch = (side: TransferSide, query: string): void => {
  lastSearch.value = `${side === 'source' ? 'Source' : 'Target'}: ${query || 'empty'}`;
};

const byDescription = (query: string, item: TransferItem): boolean =>
  (item.description ?? '').toLowerCase().includes(query.trim().toLowerCase());
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Highlight and local filter</h3>
      <UTransfer
        v-model="highlightValue"
        :data-source="dataSource"
        :titles="['Candidate roles', 'Assigned roles']"
        searchable
        search-placeholder="Search roles"
        :list-height="160"
        @search="onSearch"
      />
      <p class="hint">Latest search: {{ lastSearch || 'none' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom filter function</h3>
      <UTransfer
        v-model="customValue"
        :data-source="dataSource"
        :titles="['Search by description', 'Target']"
        searchable
        search-placeholder="Search description"
        :filter-method="byDescription"
        :list-height="160"
        @search="onSearch"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Search events only</h3>
      <UTransfer
        v-model="eventValue"
        :data-source="dataSource"
        :titles="['No local filter', 'Target']"
        searchable
        :filterable="false"
        search-placeholder="Type a keyword"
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
