<script setup lang="ts">
import { h, ref } from 'vue';

import {
  UTransfer,
  type TransferExpose,
  type TransferItem,
  type TransferKey,
} from '@uilo/kit-transfer';

const dataSource: TransferItem[] = [
  { key: 'a', label: '产品', description: '需求' },
  { key: 'b', label: '设计', description: '视觉' },
  { key: 'c', label: '研发', description: '交付' },
];

const mainRef = ref<TransferExpose | null>(null);
const mainValue = ref<TransferKey[]>(['a']);
const exposedText = ref('');

const readExpose = (): void => {
  const instance = mainRef.value;
  if (!instance) {
    exposedText.value = 'missing';
    return;
  }
  exposedText.value = [
    instance.root ? instance.root.className : 'no-root',
    instance.subComponents.input ? 'input' : 'no-input',
    instance.subComponents.targetInput ? 'target-input' : 'no-target-input',
  ].join('|');
};
const focusTransfer = (): void => mainRef.value?.focus();
const clearTransfer = (): void => mainRef.value?.clear();

const lockedRef = ref<TransferExpose | null>(null);
const lockedValue = ref<TransferKey[]>(['b']);
const clearLocked = (): void => lockedRef.value?.clear();

const templateValue = ref<TransferKey[]>(['a']);
const configuredValue = ref<TransferKey[]>(['a']);
const configuredSubComponents = {
  icon: {
    slots: {
      default: () => h('span', { class: 'configured-icon' }, 'C'),
    },
  },
};
</script>

<template>
  <div class="transfer-coverage-demo">
    <section class="transfer-coverage-demo__item">
      <button id="transfer-read" type="button" @click="readExpose">读取实例</button>
      <button id="transfer-focus" type="button" @click="focusTransfer">聚焦输入</button>
      <button id="transfer-clear" type="button" @click="clearTransfer">清空值</button>
      <button id="transfer-clear-locked" type="button" @click="clearLocked">清空禁用</button>
      <span id="transfer-exposed">{{ exposedText }}</span>
      <span id="transfer-main-value">{{ mainValue.join(',') || 'empty' }}</span>
      <span id="transfer-locked-value">{{ lockedValue.join(',') || 'empty' }}</span>
      <UTransfer
        id="transfer-main"
        ref="mainRef"
        v-model="mainValue"
        :data-source="dataSource"
        :titles="['主来源', '主目标']"
        searchable
        :list-height="120"
      />
    </section>

    <section class="transfer-coverage-demo__item">
      <UTransfer
        id="transfer-locked"
        ref="lockedRef"
        v-model="lockedValue"
        :data-source="dataSource"
        :titles="['禁用来源', '禁用目标']"
        searchable
        disabled
        :list-height="120"
      />
    </section>

    <section class="transfer-coverage-demo__item">
      <UTransfer
        id="transfer-slot"
        v-model="templateValue"
        :data-source="dataSource"
        :titles="['插槽图标来源', '插槽图标目标']"
        searchable
        :list-height="120"
      >
        <template #sub-component-icon-default>
          <span class="template-icon">T</span>
        </template>
      </UTransfer>
    </section>

    <section class="transfer-coverage-demo__item">
      <UTransfer
        id="transfer-configured"
        v-model="configuredValue"
        :data-source="dataSource"
        :titles="['配置图标来源', '配置图标目标']"
        searchable
        :sub-components="configuredSubComponents"
        :list-height="120"
      />
    </section>
  </div>
</template>

<style scoped>
.transfer-coverage-demo {
  display: grid;
  gap: var(--uilo-space-4);
}

.transfer-coverage-demo__item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}
</style>
