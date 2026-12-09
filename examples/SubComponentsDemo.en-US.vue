<script setup lang="ts">
import { ref } from 'vue';

import { UTransfer, type TransferItem, type TransferKey } from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Product' },
  { key: 'b', label: 'Design' },
  { key: 'c', label: 'Engineering' },
];

const value = ref<TransferKey[]>(['a']);

const subComponents = {
  checkbox: { props: { name: 'members' } },
  input: { props: { autocomplete: 'off' } },
  button: { props: { round: true } },
  icon: { props: { strokeWidth: 2.5 } },
};
</script>

<template>
  <div class="example-row">
    <UTransfer
      v-model="value"
      :data-source="dataSource"
      :titles="['Custom internals', 'Target']"
      searchable
      search-placeholder="Search"
      show-select-all
      :sub-components="subComponents"
      :list-height="160"
    >
      <template #sub-component-input-prefix>
        <span class="custom-prefix">*</span>
      </template>
    </UTransfer>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.custom-prefix {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
