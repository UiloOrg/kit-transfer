<script lang="ts">
/**
 * 穿梭框条目键。
 * @en Transfer item key.
 */
export type TransferKey = string | number;

/**
 * 穿梭框侧别。
 * @en Transfer side.
 */
export type TransferSide = 'source' | 'target';

/**
 * 穿梭框尺寸。
 * @en Transfer size.
 */
export type TransferSize = 'sm' | 'md' | 'lg';

/**
 * 目标列表排序方式。
 * @en Target list ordering.
 */
export type TransferTargetOrder = 'original' | 'push' | 'unshift';

/**
 * 穿梭框校验状态。
 * @en Transfer validation status.
 */
export type TransferStatus = 'default' | 'error' | 'warning';

/**
 * 穿梭框条目。
 * @en Transfer item.
 */
export interface TransferItem {
  /**
   * 唯一键。
   * @en Unique key.
   */
  key: TransferKey;
  /**
   * 主文案。
   * @en Primary label.
   */
  label: string;
  /**
   * 是否禁用该条目。
   * @en Whether the item is disabled.
   */
  disabled?: boolean;
  /**
   * 辅助说明。
   * @en Secondary description.
   */
  description?: string;
}

/**
 * 内部复选框配置。
 * @en Internal checkbox configuration.
 */
export interface TransferCheckboxPart {
  props?: Partial<CheckboxProps>;
  events?: EventHandlers<CheckboxEmits>;
  slots?: {
    default?: CheckboxSlots['default'];
  };
}

/**
 * 内部搜索框配置。
 * @en Internal search input configuration.
 */
export interface TransferInputPart {
  props?: Partial<InputProps>;
  events?: EventHandlers<InputEmits>;
  slots?: {
    prefix?: InputSlots['prefix'];
    suffix?: InputSlots['suffix'];
  };
}

/**
 * 内部按钮配置。
 * @en Internal button configuration.
 */
export interface TransferButtonPart {
  props?: Partial<ButtonProps>;
  events?: EventHandlers<ButtonEmits>;
  slots?: {
    default?: ButtonSlots['default'];
    icon?: ButtonSlots['icon'];
  };
}

/**
 * 内部图标配置。
 * @en Internal icon configuration.
 */
export interface TransferIconPart {
  props?: Partial<IconProps>;
  slots?: {
    default?: IconSlots['default'];
  };
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  checkbox?: TransferCheckboxPart;
  input?: TransferInputPart;
  button?: TransferButtonPart;
  icon?: TransferIconPart;
}

/** 穿梭框属性。 */
export interface Props {
  /**
   * 右侧已选项键集合；传入时受控。
   * @default []
   */
  modelValue?: TransferKey[];
  /**
   * 全量数据源。
   * @default []
   */
  dataSource?: TransferItem[];
  /**
   * 左右列表标题，顺序为源列表、目标列表。
   * @default ['', '']
   */
  titles?: [string, string];
  /**
   * 是否展示搜索框。
   * @default false
   */
  searchable?: boolean;
  /**
   * 搜索框占位文案。
   * @default ''
   */
  searchPlaceholder?: string;
  /**
   * 是否禁用整个穿梭框。
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否只读：可浏览与搜索，不可改变选中值。
   * @default false
   */
  readOnly?: boolean;
  /**
   * 搜索时是否在本地过滤列表。
   * @default true
   */
  filterable?: boolean;
  /**
   * 自定义搜索匹配函数；返回 true 表示命中，未提供时按主文案与辅助说明做包含匹配。
   * @en Custom search matcher; return true to keep the item. Falls back to a label/description contains match.
   * @default undefined
   * @defaultEn undefined
   */
  filterMethod?: (query: string, item: TransferItem, side: TransferSide) => boolean;
  /**
   * 校验状态，用于表单错误或警告提示。
   * @en Validation status for form error or warning feedback.
   * @default 'default'
   * @defaultEn 'default'
   */
  status?: TransferStatus;
  /**
   * 是否展示每列表的全选控件。
   * @default false
   */
  showSelectAll?: boolean;
  /**
   * 是否启用全选能力；为 false 时不渲染全选控件。
   * @default true
   */
  selectAll?: boolean;
  /**
   * 单向模式：只允许从源列表添加到目标列表。
   * @default false
   */
  oneWay?: boolean;
  /**
   * 目标列表排序方式。
   * @default 'push'
   */
  targetOrder?: TransferTargetOrder;
  /**
   * 触屏是否展示底部操作条。
   * @default true
   */
  mobileBar?: boolean;
  /**
   * 触屏底部操作条是否展示清空按钮。
   * @default true
   */
  clearable?: boolean;
  /**
   * 触屏底部操作条是否展示确定按钮。
   * @default false
   */
  confirmable?: boolean;
  /**
   * 空列表文案；为空时使用全局语言包。
   * @default ''
   */
  emptyText?: string;
  /**
   * 尺寸。
   * @default 'md'
   */
  size?: TransferSize;
  /**
   * 列表可视高度；数字按设计稿单位换算。
   * @default 240
   */
  listHeight?: number | string;
  /** 内部组件配置。 */
  subComponents?: SubComponents;
}

/** 穿梭框事件。 */
export interface Emits {
  /** 已选项键集合变化。 */
  'update:modelValue': [value: TransferKey[]];
  /** 已选项键集合在用户操作后变化。 */
  change: [value: TransferKey[]];
  /** 某一侧搜索词变化。 */
  search: [side: TransferSide, query: string];
  /** 某一侧勾选集合变化。 */
  selectChange: [side: TransferSide, keys: TransferKey[]];
  /**
   * 条目在两侧之间移动完成，携带最新目标键、来源侧与本次移动的键。
   * @en Emitted after items move between sides with the next target keys, source side and moved keys.
   */
  move: [
    value: TransferKey[],
    from: TransferSide,
    keys: TransferKey[],
  ]; /** 触屏底部操作条点击确定。 */
  confirm: [value: TransferKey[]];
}

/**
 * 自定义条目插槽参数。
 * @en Custom item slot scope.
 */
export interface TransferItemScope {
  item: TransferItem;
  side: TransferSide;
  checked: boolean;
  disabled: boolean;
}

/**
 * 空态插槽参数。
 * @en Empty state slot scope.
 */
export interface TransferEmptyScope {
  side: TransferSide;
  query: string;
}

/**
 * 面板底部插槽参数。
 * @en Panel footer slot scope.
 */
export interface TransferFooterScope {
  side: TransferSide;
  total: number;
}

/** 穿梭框插槽。 */
export interface Slots {
  /** 自定义单个条目内容。 */
  item?: (scope: TransferItemScope) => unknown;
  /** 自定义空态内容。 */
  empty?: (scope: TransferEmptyScope) => unknown;
  /**
   * 自定义某一侧面板底部内容。
   * @en Custom panel footer content.
   */
  footer?: (scope: TransferFooterScope) => unknown;
  /** 内部复选框默认插槽。 */
  'sub-component-checkbox-default'?: () => unknown;
  /** 内部搜索框前缀插槽。 */
  'sub-component-input-prefix'?: () => unknown;
  /** 内部搜索框后缀插槽。 */
  'sub-component-input-suffix'?: () => unknown;
  /** 内部按钮图标插槽。 */
  'sub-component-button-icon'?: () => unknown;
  /** 内部图标默认插槽。 */
  'sub-component-icon-default'?: () => unknown;
}

/** 穿梭框暴露。 */
export interface Expose {
  root: HTMLElement | null;
  subComponents: {
    input: InputExpose | null;
    targetInput: InputExpose | null;
  };
  focus: () => void;
  clear: () => void;
}
</script>

<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UCheckbox } from '@uilo/kit-checkbox';
import { useComponentProps, useComponentSize, useInputMode, useUiloLocale } from '@uilo/kit-config';
import { UIcon } from '@uilo/kit-icon';
import { UInput } from '@uilo/kit-input';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { useId } from '@uilo/kit-use-id';
import { computed, h, reactive, ref, useSlots } from 'vue';

import type { ButtonEmits, ButtonProps, ButtonSlots } from '@uilo/kit-button';
import type { CheckboxEmits, CheckboxProps, CheckboxSlots } from '@uilo/kit-checkbox';
import type { IconProps, IconSlots } from '@uilo/kit-icon';
import type { InputEmits, InputExpose, InputProps, InputSlots } from '@uilo/kit-input';
import type { EventHandlers } from '@uilo/kit-sub-components';
import type { Component, CSSProperties, VNodeChild } from 'vue';

interface TransferEntry {
  item: TransferItem;
  side: TransferSide;
  checked: boolean;
  disabled: boolean;
  content: Component | null;
}

interface TextSegment {
  text: string;
  match: boolean;
}

interface SelectAllState {
  all: boolean;
  some: boolean;
  disabled: boolean;
}

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  dataSource: () => [],
  titles: () => ['', ''] as [string, string],
  searchable: false,
  searchPlaceholder: '',
  disabled: false,
  readOnly: false,
  filterable: true,
  filterMethod: undefined,
  status: 'default',
  showSelectAll: false,
  selectAll: true,
  oneWay: false,
  targetOrder: 'push',
  mobileBar: true,
  clearable: true,
  confirmable: false,
  emptyText: '',
  size: 'md',
  listHeight: 240,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UTransfer', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'] as const, 'UTransfer');
const { locale } = useUiloLocale();
const inputMode = useInputMode();
const slots = useSlots();
defineSlots<Slots>();

const isMobile = computed(() => inputMode.value.coarsePointer);
const selectAllVisible = computed(() => props.showSelectAll && props.selectAll);

const rootEl = ref<HTMLElement | null>(null);
const sourceSearchRef = ref<InputExpose | null>(null);
const targetSearchRef = ref<InputExpose | null>(null);
const sourceTitleId = useId('u-transfer-source-title');
const targetTitleId = useId('u-transfer-target-title');

const queries = reactive<Record<TransferSide, string>>({ source: '', target: '' });
const checkedState = reactive<Record<TransferSide, TransferKey[]>>({ source: [], target: [] });
const innerValue = ref<TransferKey[]>([]);

const MOVE_GLYPHS = {
  right: '→',
  allRight: '»',
  left: '←',
  allLeft: '«',
} as const;

const controlled = computed(() => props.modelValue !== undefined);
const values = computed<TransferKey[]>(() =>
  controlled.value ? (props.modelValue ?? []) : innerValue.value,
);
const valueSet = computed(() => new Set(values.value));
const locked = computed(() => props.disabled || props.readOnly);

const itemMap = computed(() => {
  const map = new Map<TransferKey, TransferItem>();
  for (const item of props.dataSource) map.set(item.key, item);
  return map;
});
const sourceItems = computed(() =>
  props.dataSource.filter((item) => !valueSet.value.has(item.key)),
);
const orderedTargetKeys = computed<TransferKey[]>(() => {
  if (props.targetOrder === 'original') {
    return props.dataSource.filter((item) => valueSet.value.has(item.key)).map((item) => item.key);
  }
  const keys = props.targetOrder === 'unshift' ? [...values.value].reverse() : values.value;
  return [...new Set(keys)];
});
const targetItems = computed(() => {
  const result: TransferItem[] = [];
  for (const key of orderedTargetKeys.value) {
    const item = itemMap.value.get(key);
    if (item) result.push(item);
  }
  return result;
});
const itemsFor = (side: TransferSide): TransferItem[] =>
  side === 'source' ? sourceItems.value : targetItems.value;

const matchesQuery = (item: TransferItem, query: string, side: TransferSide): boolean => {
  if (!query.trim()) return true;
  if (props.filterMethod) return props.filterMethod(query, item, side);
  const keyword = query.trim().toLowerCase();
  return (
    item.label.toLowerCase().includes(keyword) ||
    (item.description ?? '').toLowerCase().includes(keyword)
  );
};
const visibleItems = (side: TransferSide): TransferItem[] => {
  const items = itemsFor(side);
  if (!props.searchable || !props.filterable) return items;
  return items.filter((item) => matchesQuery(item, queries[side], side));
};

const activeKeyword = (side: TransferSide): string => {
  if (!props.searchable || !props.filterable) return '';
  return queries[side].trim().toLowerCase();
};
const splitByKeyword = (text: string, keyword: string): TextSegment[] => {
  if (!keyword) return [{ text, match: false }];
  const lower = text.toLowerCase();
  const segments: TextSegment[] = [];
  let cursor = 0;
  let index = lower.indexOf(keyword);
  while (index >= 0) {
    if (index > cursor) segments.push({ text: text.slice(cursor, index), match: false });
    segments.push({ text: text.slice(index, index + keyword.length), match: true });
    cursor = index + keyword.length;
    index = lower.indexOf(keyword, cursor);
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor), match: false });
  return segments;
};
const segmentsFor = (side: TransferSide, text: string): TextSegment[] =>
  splitByKeyword(text, activeKeyword(side));

const isItemDisabled = (item: TransferItem): boolean => Boolean(props.disabled || item.disabled);
const isSideItemDisabled = (side: TransferSide, item: TransferItem): boolean =>
  isItemDisabled(item) || (side === 'target' && props.oneWay);
const isChecked = (side: TransferSide, key: TransferKey): boolean =>
  checkedState[side].includes(key);
const activeChecked = (side: TransferSide): TransferKey[] => {
  const allowed = new Set(itemsFor(side).map((item) => item.key));
  return checkedState[side].filter((key) => allowed.has(key));
};

const setValue = (next: TransferKey[]): void => {
  if (!controlled.value) innerValue.value = next;
  emit('update:modelValue', next);
  emit('change', next);
};
const setChecked = (side: TransferSide, keys: TransferKey[]): void => {
  checkedState[side] = keys;
  emit('selectChange', side, keys);
};

const toComponent = (render?: () => unknown): Component | null =>
  render ? { render: () => render() as VNodeChild } : null;

const itemContent = (
  item: TransferItem,
  side: TransferSide,
  checked: boolean,
  disabled: boolean,
): Component | null => {
  const scope: TransferItemScope = { item, side, checked, disabled };
  if (slots.item) return toComponent(() => slots.item?.(scope));
  if (slots['sub-component-checkbox-default']) {
    return toComponent(() => slots['sub-component-checkbox-default']?.());
  }
  return toComponent(props.subComponents?.checkbox?.slots?.default);
};

const toEntry = (item: TransferItem, side: TransferSide): TransferEntry => {
  const checked = isChecked(side, item.key);
  const disabled = isSideItemDisabled(side, item);
  return {
    item,
    side,
    checked,
    disabled,
    content: itemContent(item, side, checked, disabled),
  };
};
const sourceEntries = computed(() => visibleItems('source').map((item) => toEntry(item, 'source')));
const targetEntries = computed(() => visibleItems('target').map((item) => toEntry(item, 'target')));
const entriesFor = (side: TransferSide): TransferEntry[] =>
  side === 'source' ? sourceEntries.value : targetEntries.value;

const selectAllState = (side: TransferSide): SelectAllState => {
  const selectable = entriesFor(side).filter((entry) => !entry.disabled);
  const selected = selectable.filter((entry) => entry.checked).length;
  return {
    all: selectable.length > 0 && selected === selectable.length,
    some: selected > 0 && selected < selectable.length,
    disabled: locked.value || selectable.length === 0 || (side === 'target' && props.oneWay),
  };
};
const sourceSelectAll = computed(() => selectAllState('source'));
const targetSelectAll = computed(() => selectAllState('target'));
const sourceCount = computed(
  () => `${activeChecked('source').length} / ${sourceItems.value.length}`,
);
const targetCount = computed(
  () => `${activeChecked('target').length} / ${targetItems.value.length}`,
);

const toggleItem = (side: TransferSide, key: TransferKey): void => {
  if (locked.value || (side === 'target' && props.oneWay)) return;
  const current = activeChecked(side);
  const next = current.includes(key) ? current.filter((item) => item !== key) : [...current, key];
  setChecked(side, next);
};
const toggleAll = (side: TransferSide): void => {
  if (locked.value || (side === 'target' && props.oneWay)) return;
  const selectable = entriesFor(side)
    .filter((entry) => !entry.disabled)
    .map((entry) => entry.item.key);
  const current = activeChecked(side);
  const allSelected = selectable.length > 0 && selectable.every((key) => current.includes(key));
  const next = allSelected
    ? current.filter((key) => !selectable.includes(key))
    : [...new Set([...current, ...selectable])];
  setChecked(side, next);
};

const otherSide = (side: TransferSide): TransferSide => (side === 'source' ? 'target' : 'source');
const moveItems = (from: TransferSide, keys: TransferKey[]): void => {
  if (locked.value || (from === 'target' && props.oneWay)) return;
  const movableKeys = new Set(itemsFor(from).map((item) => item.key));
  const movable = keys.filter((key) => movableKeys.has(key));
  if (!movable.length) return;
  const moved = new Set(movable);
  const current = values.value;
  const next =
    from === 'source'
      ? [...current.filter((key) => !moved.has(key)), ...movable]
      : current.filter((key) => !moved.has(key));
  setValue(next);
  emit('move', next, from, movable);
  const remaining = checkedState[from].filter((key) => !moved.has(key));
  checkedState[from] = remaining;
  checkedState[otherSide(from)] = checkedState[otherSide(from)].filter((key) => !moved.has(key));
  emit('selectChange', from, remaining);
};
const moveSelected = (from: TransferSide): void => {
  moveItems(from, activeChecked(from));
};
const moveAll = (from: TransferSide): void => {
  const keys = entriesFor(from)
    .filter((entry) => !entry.disabled)
    .map((entry) => entry.item.key);
  moveItems(from, keys);
};

const addItem = (item: TransferItem): void => moveItems('source', [item.key]);
const removeItem = (item: TransferItem): void => moveItems('target', [item.key]);
const addLabel = (item: TransferItem): string => `${locale.value.common.increase} ${item.label}`;
const removeLabel = (item: TransferItem): string => `${locale.value.common.remove} ${item.label}`;
const confirm = (): void => emit('confirm', values.value);

const onSearch = (side: TransferSide, query: string): void => {
  queries[side] = query;
  emit('search', side, query);
};

const sideTitle = (side: TransferSide): string =>
  (side === 'source' ? props.titles[0] : props.titles[1]) ?? '';
const moveLabel = (side: TransferSide, glyph: string): string => {
  const title = sideTitle(side);
  return title ? `${title} ${glyph}` : glyph;
};

const inputPropsFor = (side: TransferSide): InputProps => {
  const own: Partial<InputProps> = {
    modelValue: queries[side],
    type: 'search',
    size: resolvedSize.value,
    placeholder: props.searchPlaceholder,
    disabled: props.disabled,
    ariaLabel: props.searchPlaceholder,
  };
  return mergeSubProps(props.subComponents?.input?.props ?? {}, own) as InputProps;
};
const inputEventsFor = (side: TransferSide) =>
  mergeSubEvents(props.subComponents?.input?.events, {
    'update:modelValue': (value: string) => onSearch(side, value),
  });
const checkboxPropsFor = (entry: TransferEntry): CheckboxProps => {
  const own: Partial<CheckboxProps> = {
    modelValue: entry.checked,
    disabled: entry.disabled,
    readonly: props.readOnly,
    size: resolvedSize.value,
  };
  return mergeSubProps(props.subComponents?.checkbox?.props ?? {}, own) as CheckboxProps;
};
const checkboxEventsFor = (side: TransferSide, key: TransferKey) =>
  mergeSubEvents(props.subComponents?.checkbox?.events, {
    'update:modelValue': () => toggleItem(side, key),
  });
const buttonPropsFor = (disabled: boolean): ButtonProps =>
  mergeSubProps(props.subComponents?.button?.props ?? {}, {
    size: resolvedSize.value,
    variant: 'secondary',
    type: 'button',
    disabled,
  }) as ButtonProps;
const buttonEventsFor = (action: () => void) =>
  mergeSubEvents(props.subComponents?.button?.events, { click: action });
const iconPropsFor = (name: 'search' | 'check'): IconProps =>
  mergeSubProps(props.subComponents?.icon?.props ?? {}, { name, size: 'sm' }) as IconProps;

const inputPrefixConfig = computed(() => toComponent(props.subComponents?.input?.slots?.prefix));
const inputSuffixConfig = computed(() => toComponent(props.subComponents?.input?.slots?.suffix));
const buttonIconConfig = computed(() => toComponent(props.subComponents?.button?.slots?.icon));

const renderIcon = (name: 'search' | 'check'): Component => {
  const templateSlot = slots['sub-component-icon-default'];
  const configured = props.subComponents?.icon?.slots?.default;
  const content = templateSlot
    ? { default: () => templateSlot() }
    : configured
      ? { default: () => configured() }
      : undefined;
  return { render: () => h(UIcon, iconPropsFor(name), content) };
};
const hasMovable = (entries: TransferEntry[]): boolean => entries.some((entry) => !entry.disabled);

const listHeightStyle = computed<CSSProperties>(
  () =>
    ({
      '--uilo-transfer-list-height':
        typeof props.listHeight === 'number'
          ? `calc(${props.listHeight} * var(--uilo-unit))`
          : props.listHeight,
    }) as CSSProperties,
);

const resolvedEmptyText = computed(() => props.emptyText || locale.value.common.empty);

const focus = (): void => {
  rootEl.value?.querySelector<HTMLElement>('input, button, [tabindex="0"]')?.focus();
};
const clear = (): void => {
  if (locked.value) return;
  setValue([]);
  checkedState.source = [];
  checkedState.target = [];
};

defineExpose({
  get root(): HTMLElement | null {
    return rootEl.value;
  },
  get subComponents() {
    return { input: sourceSearchRef.value, targetInput: targetSearchRef.value };
  },
  focus,
  clear,
});
</script>

<template>
  <div
    ref="rootEl"
    class="u-transfer"
    :class="[
      `u-transfer--${resolvedSize}`,
      {
        'is-disabled': disabled,
        'is-readonly': readOnly,
        'is-error': status === 'error',
        'is-warning': status === 'warning',
        'u-transfer--mobile': isMobile,
        'is-one-way': oneWay,
      },
    ]"
    :style="listHeightStyle"
    :aria-invalid="status === 'error' ? 'true' : undefined"
  >
    <div v-if="!isMobile" class="u-transfer__layout">
      <section class="u-transfer__panel u-transfer__panel--source">
        <header class="u-transfer__header">
          <span v-if="titles[0]" :id="sourceTitleId" class="u-transfer__title">
            {{ titles[0] }}
          </span>
          <span class="u-transfer__count" aria-live="polite">{{ sourceCount }}</span>
          <button
            v-if="selectAllVisible"
            type="button"
            class="u-transfer__select-all"
            role="checkbox"
            :aria-checked="sourceSelectAll.some ? 'mixed' : sourceSelectAll.all ? 'true' : 'false'"
            :aria-label="titles[0] || undefined"
            :disabled="sourceSelectAll.disabled"
            @click="toggleAll('source')"
          >
            <span class="u-transfer__select-all-box" aria-hidden="true">
              <component :is="renderIcon('check')" v-if="sourceSelectAll.all" />
              <span v-else-if="sourceSelectAll.some" class="u-transfer__select-all-dash" />
            </span>
          </button>
        </header>

        <div v-if="searchable" class="u-transfer__search">
          <UInput
            ref="sourceSearchRef"
            v-bind="inputPropsFor('source')"
            v-on="inputEventsFor('source')"
          >
            <template #prefix>
              <slot v-if="$slots['sub-component-input-prefix']" name="sub-component-input-prefix" />
              <component :is="inputPrefixConfig" v-else-if="inputPrefixConfig" />
              <component :is="renderIcon('search')" v-else />
            </template>
            <template v-if="$slots['sub-component-input-suffix'] || inputSuffixConfig" #suffix>
              <slot v-if="$slots['sub-component-input-suffix']" name="sub-component-input-suffix" />
              <component :is="inputSuffixConfig" v-else-if="inputSuffixConfig" />
            </template>
          </UInput>
        </div>

        <div
          class="u-transfer__body"
          role="list"
          :aria-labelledby="titles[0] ? sourceTitleId : undefined"
        >
          <div v-if="sourceEntries.length === 0" class="u-transfer__empty" role="status">
            <slot name="empty" :side="'source'" :query="queries.source">
              {{ resolvedEmptyText }}
            </slot>
          </div>
          <div
            v-for="entry in sourceEntries"
            :key="entry.item.key"
            class="u-transfer__option"
            :class="{ 'is-disabled': entry.disabled }"
            role="listitem"
          >
            <UCheckbox
              v-bind="checkboxPropsFor(entry)"
              class="u-transfer__item"
              v-on="checkboxEventsFor('source', entry.item.key)"
            >
              <component :is="entry.content" v-if="entry.content" />
              <span v-else class="u-transfer__item-text">
                <span class="u-transfer__item-label">
                  <template
                    v-for="(segment, segmentIndex) in segmentsFor('source', entry.item.label)"
                    :key="segmentIndex"
                  >
                    <mark v-if="segment.match" class="u-transfer__highlight">{{
                      segment.text
                    }}</mark>
                    <template v-else>{{ segment.text }}</template>
                  </template>
                </span>
                <span v-if="entry.item.description" class="u-transfer__item-description">
                  <template
                    v-for="(segment, segmentIndex) in segmentsFor('source', entry.item.description)"
                    :key="segmentIndex"
                  >
                    <mark v-if="segment.match" class="u-transfer__highlight">{{
                      segment.text
                    }}</mark>
                    <template v-else>{{ segment.text }}</template>
                  </template>
                </span>
              </span>
            </UCheckbox>
          </div>
        </div>

        <div v-if="$slots.footer" class="u-transfer__footer">
          <slot name="footer" side="source" :total="itemsFor('source').length" />
        </div>
      </section>

      <div class="u-transfer__actions" role="group">
        <UButton
          v-bind="buttonPropsFor(locked || !hasMovable(sourceEntries))"
          class="u-transfer__move"
          :aria-label="moveLabel('target', MOVE_GLYPHS.allRight)"
          v-on="buttonEventsFor(() => moveAll('source'))"
        >
          <template #icon>
            <slot v-if="$slots['sub-component-button-icon']" name="sub-component-button-icon" />
            <component :is="buttonIconConfig" v-else-if="buttonIconConfig" />
            <span v-else class="u-transfer__glyph">{{ MOVE_GLYPHS.allRight }}</span>
          </template>
        </UButton>
        <UButton
          v-bind="buttonPropsFor(locked || activeChecked('source').length === 0)"
          class="u-transfer__move"
          :aria-label="moveLabel('target', MOVE_GLYPHS.right)"
          v-on="buttonEventsFor(() => moveSelected('source'))"
        >
          <template #icon>
            <slot v-if="$slots['sub-component-button-icon']" name="sub-component-button-icon" />
            <component :is="buttonIconConfig" v-else-if="buttonIconConfig" />
            <span v-else class="u-transfer__glyph">{{ MOVE_GLYPHS.right }}</span>
          </template>
        </UButton>
        <template v-if="!oneWay">
          <UButton
            v-bind="buttonPropsFor(locked || activeChecked('target').length === 0)"
            class="u-transfer__move"
            :aria-label="moveLabel('source', MOVE_GLYPHS.left)"
            v-on="buttonEventsFor(() => moveSelected('target'))"
          >
            <template #icon>
              <slot v-if="$slots['sub-component-button-icon']" name="sub-component-button-icon" />
              <component :is="buttonIconConfig" v-else-if="buttonIconConfig" />
              <span v-else class="u-transfer__glyph">{{ MOVE_GLYPHS.left }}</span>
            </template>
          </UButton>
          <UButton
            v-bind="buttonPropsFor(locked || !hasMovable(targetEntries))"
            class="u-transfer__move"
            :aria-label="moveLabel('source', MOVE_GLYPHS.allLeft)"
            v-on="buttonEventsFor(() => moveAll('target'))"
          >
            <template #icon>
              <slot v-if="$slots['sub-component-button-icon']" name="sub-component-button-icon" />
              <component :is="buttonIconConfig" v-else-if="buttonIconConfig" />
              <span v-else class="u-transfer__glyph">{{ MOVE_GLYPHS.allLeft }}</span>
            </template>
          </UButton>
        </template>
      </div>

      <section class="u-transfer__panel u-transfer__panel--target">
        <header class="u-transfer__header">
          <span v-if="titles[1]" :id="targetTitleId" class="u-transfer__title">
            {{ titles[1] }}
          </span>
          <span class="u-transfer__count" aria-live="polite">{{ targetCount }}</span>
          <button
            v-if="selectAllVisible"
            type="button"
            class="u-transfer__select-all"
            role="checkbox"
            :aria-checked="targetSelectAll.some ? 'mixed' : targetSelectAll.all ? 'true' : 'false'"
            :aria-label="titles[1] || undefined"
            :disabled="targetSelectAll.disabled"
            @click="toggleAll('target')"
          >
            <span class="u-transfer__select-all-box" aria-hidden="true">
              <component :is="renderIcon('check')" v-if="targetSelectAll.all" />
              <span v-else-if="targetSelectAll.some" class="u-transfer__select-all-dash" />
            </span>
          </button>
        </header>

        <div v-if="searchable" class="u-transfer__search">
          <UInput
            ref="targetSearchRef"
            v-bind="inputPropsFor('target')"
            v-on="inputEventsFor('target')"
          >
            <template #prefix>
              <slot v-if="$slots['sub-component-input-prefix']" name="sub-component-input-prefix" />
              <component :is="inputPrefixConfig" v-else-if="inputPrefixConfig" />
              <component :is="renderIcon('search')" v-else />
            </template>
            <template v-if="$slots['sub-component-input-suffix'] || inputSuffixConfig" #suffix>
              <slot v-if="$slots['sub-component-input-suffix']" name="sub-component-input-suffix" />
              <component :is="inputSuffixConfig" v-else-if="inputSuffixConfig" />
            </template>
          </UInput>
        </div>

        <div
          class="u-transfer__body"
          role="list"
          :aria-labelledby="titles[1] ? targetTitleId : undefined"
        >
          <div v-if="targetEntries.length === 0" class="u-transfer__empty" role="status">
            <slot name="empty" :side="'target'" :query="queries.target">
              {{ resolvedEmptyText }}
            </slot>
          </div>
          <div
            v-for="entry in targetEntries"
            :key="entry.item.key"
            class="u-transfer__option"
            :class="{ 'is-disabled': entry.disabled }"
            role="listitem"
          >
            <UCheckbox
              v-bind="checkboxPropsFor(entry)"
              class="u-transfer__item"
              v-on="checkboxEventsFor('target', entry.item.key)"
            >
              <component :is="entry.content" v-if="entry.content" />
              <span v-else class="u-transfer__item-text">
                <span class="u-transfer__item-label">
                  <template
                    v-for="(segment, segmentIndex) in segmentsFor('target', entry.item.label)"
                    :key="segmentIndex"
                  >
                    <mark v-if="segment.match" class="u-transfer__highlight">{{
                      segment.text
                    }}</mark>
                    <template v-else>{{ segment.text }}</template>
                  </template>
                </span>
                <span v-if="entry.item.description" class="u-transfer__item-description">
                  <template
                    v-for="(segment, segmentIndex) in segmentsFor('target', entry.item.description)"
                    :key="segmentIndex"
                  >
                    <mark v-if="segment.match" class="u-transfer__highlight">{{
                      segment.text
                    }}</mark>
                    <template v-else>{{ segment.text }}</template>
                  </template>
                </span>
              </span>
            </UCheckbox>
          </div>
        </div>

        <div v-if="$slots.footer" class="u-transfer__footer">
          <slot name="footer" side="target" :total="itemsFor('target').length" />
        </div>
      </section>
    </div>

    <div v-else class="u-transfer__mobile">
      <section class="u-transfer__block u-transfer__block--source">
        <header class="u-transfer__header">
          <span v-if="titles[0]" :id="sourceTitleId" class="u-transfer__title">
            {{ titles[0] }}
          </span>
          <span class="u-transfer__count" aria-live="polite">{{ sourceCount }}</span>
          <button
            v-if="selectAllVisible"
            type="button"
            class="u-transfer__select-all"
            role="checkbox"
            :aria-checked="sourceSelectAll.some ? 'mixed' : sourceSelectAll.all ? 'true' : 'false'"
            :aria-label="titles[0] || undefined"
            :disabled="sourceSelectAll.disabled"
            @click="toggleAll('source')"
          >
            <span class="u-transfer__select-all-box" aria-hidden="true">
              <component :is="renderIcon('check')" v-if="sourceSelectAll.all" />
              <span v-else-if="sourceSelectAll.some" class="u-transfer__select-all-dash" />
            </span>
          </button>
        </header>

        <div v-if="searchable" class="u-transfer__search">
          <UInput
            ref="sourceSearchRef"
            v-bind="inputPropsFor('source')"
            v-on="inputEventsFor('source')"
          >
            <template #prefix>
              <slot v-if="$slots['sub-component-input-prefix']" name="sub-component-input-prefix" />
              <component :is="inputPrefixConfig" v-else-if="inputPrefixConfig" />
              <component :is="renderIcon('search')" v-else />
            </template>
            <template v-if="$slots['sub-component-input-suffix'] || inputSuffixConfig" #suffix>
              <slot v-if="$slots['sub-component-input-suffix']" name="sub-component-input-suffix" />
              <component :is="inputSuffixConfig" v-else-if="inputSuffixConfig" />
            </template>
          </UInput>
        </div>

        <div
          class="u-transfer__mobile-list"
          role="list"
          :aria-labelledby="titles[0] ? sourceTitleId : undefined"
        >
          <div v-if="sourceEntries.length === 0" class="u-transfer__empty" role="status">
            <slot name="empty" :side="'source'" :query="queries.source">
              {{ resolvedEmptyText }}
            </slot>
          </div>
          <div
            v-for="entry in sourceEntries"
            :key="entry.item.key"
            class="u-transfer__mobile-item"
            :class="{ 'is-disabled': entry.disabled }"
            role="listitem"
          >
            <component :is="entry.content" v-if="entry.content" />
            <span v-else class="u-transfer__item-text">
              <span class="u-transfer__item-label">
                <template
                  v-for="(segment, segmentIndex) in segmentsFor('source', entry.item.label)"
                  :key="segmentIndex"
                >
                  <mark v-if="segment.match" class="u-transfer__highlight">{{ segment.text }}</mark>
                  <template v-else>{{ segment.text }}</template>
                </template>
              </span>
              <span v-if="entry.item.description" class="u-transfer__item-description">
                {{ entry.item.description }}
              </span>
            </span>
            <button
              type="button"
              class="u-transfer__item-action"
              :aria-label="addLabel(entry.item)"
              :disabled="entry.disabled"
              @click="addItem(entry.item)"
            >
              <UIcon name="plus" size="sm" />
            </button>
          </div>
        </div>

        <div v-if="$slots.footer" class="u-transfer__footer">
          <slot name="footer" side="source" :total="itemsFor('source').length" />
        </div>
      </section>

      <section class="u-transfer__block u-transfer__block--target">
        <header class="u-transfer__header">
          <span v-if="titles[1]" :id="targetTitleId" class="u-transfer__title">
            {{ titles[1] }}
          </span>
          <span class="u-transfer__count" aria-live="polite">{{ targetCount }}</span>
          <button
            v-if="selectAllVisible"
            type="button"
            class="u-transfer__select-all"
            role="checkbox"
            :aria-checked="targetSelectAll.some ? 'mixed' : targetSelectAll.all ? 'true' : 'false'"
            :aria-label="titles[1] || undefined"
            :disabled="targetSelectAll.disabled"
            @click="toggleAll('target')"
          >
            <span class="u-transfer__select-all-box" aria-hidden="true">
              <component :is="renderIcon('check')" v-if="targetSelectAll.all" />
              <span v-else-if="targetSelectAll.some" class="u-transfer__select-all-dash" />
            </span>
          </button>
        </header>

        <div v-if="searchable" class="u-transfer__search">
          <UInput
            ref="targetSearchRef"
            v-bind="inputPropsFor('target')"
            v-on="inputEventsFor('target')"
          >
            <template #prefix>
              <slot v-if="$slots['sub-component-input-prefix']" name="sub-component-input-prefix" />
              <component :is="inputPrefixConfig" v-else-if="inputPrefixConfig" />
              <component :is="renderIcon('search')" v-else />
            </template>
            <template v-if="$slots['sub-component-input-suffix'] || inputSuffixConfig" #suffix>
              <slot v-if="$slots['sub-component-input-suffix']" name="sub-component-input-suffix" />
              <component :is="inputSuffixConfig" v-else-if="inputSuffixConfig" />
            </template>
          </UInput>
        </div>

        <div
          class="u-transfer__mobile-list"
          role="list"
          :aria-labelledby="titles[1] ? targetTitleId : undefined"
        >
          <div v-if="targetEntries.length === 0" class="u-transfer__empty" role="status">
            <slot name="empty" :side="'target'" :query="queries.target">
              {{ resolvedEmptyText }}
            </slot>
          </div>
          <div
            v-for="entry in targetEntries"
            :key="entry.item.key"
            class="u-transfer__mobile-item"
            :class="{ 'is-disabled': entry.disabled }"
            role="listitem"
          >
            <component :is="entry.content" v-if="entry.content" />
            <span v-else class="u-transfer__item-text">
              <span class="u-transfer__item-label">
                <template
                  v-for="(segment, segmentIndex) in segmentsFor('target', entry.item.label)"
                  :key="segmentIndex"
                >
                  <mark v-if="segment.match" class="u-transfer__highlight">{{ segment.text }}</mark>
                  <template v-else>{{ segment.text }}</template>
                </template>
              </span>
              <span v-if="entry.item.description" class="u-transfer__item-description">
                {{ entry.item.description }}
              </span>
            </span>
            <button
              type="button"
              class="u-transfer__item-action"
              :aria-label="removeLabel(entry.item)"
              :disabled="entry.disabled"
              @click="removeItem(entry.item)"
            >
              <UIcon name="minus" size="sm" />
            </button>
          </div>
        </div>

        <div v-if="$slots.footer" class="u-transfer__footer">
          <slot name="footer" side="target" :total="itemsFor('target').length" />
        </div>
      </section>

      <div v-if="mobileBar" class="u-transfer__mobile-bar">
        <UButton
          v-if="clearable"
          variant="secondary"
          class="u-transfer__mobile-button"
          :disabled="locked"
          @click="clear"
        >
          {{ locale.common.clear }}
        </UButton>
        <UButton
          v-if="confirmable"
          variant="primary"
          class="u-transfer__mobile-button"
          :disabled="locked"
          @click="confirm"
        >
          {{ locale.common.confirm }}
        </UButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.u-transfer {
  --uilo-transfer-list-height: calc(240 * var(--uilo-unit));
  --uilo-transfer-border: var(--uilo-color-border-default);

  width: 100%;
  min-width: 0;
  container-type: inline-size;
  container-name: u-transfer;
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-body);
}

.u-transfer__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: stretch;
  gap: var(--uilo-space-3);
  min-width: 0;
}

.u-transfer__panel {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: var(--uilo-border-width-hairline) solid var(--uilo-transfer-border);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.u-transfer__header {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  min-width: 0;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border-bottom: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  background: var(--uilo-color-bg-subtle);
}

.u-transfer__title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  color: var(--uilo-color-text-secondary);
  font-weight: var(--uilo-font-weight-medium);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-transfer__count {
  flex: none;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.u-transfer__select-all {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-action-primary-fg);
  cursor: pointer;
}

.u-transfer__select-all-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-xs);
  background: var(--uilo-color-bg-surface);
}

.u-transfer__select-all[aria-checked='true'] .u-transfer__select-all-box,
.u-transfer__select-all[aria-checked='mixed'] .u-transfer__select-all-box {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-action-primary);
}

.u-transfer__select-all-dash {
  width: var(--uilo-size-8);
  height: var(--uilo-size-1-5);
  background: var(--uilo-color-action-primary-fg);
}

.u-transfer__select-all:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.u-transfer__search {
  padding: var(--uilo-space-2) var(--uilo-space-2) 0;
}

.u-transfer__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--uilo-space-1);
  height: var(--uilo-transfer-list-height);
  min-height: 0;
  padding: var(--uilo-space-1);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.u-transfer__option {
  min-width: 0;
  border-radius: var(--uilo-radius-sm);
}

.u-transfer__item {
  box-sizing: border-box;
  width: 100%;
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border-radius: var(--uilo-radius-sm);
}

.u-transfer__item-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: var(--uilo-space-1);
}

.u-transfer__item-label {
  color: var(--uilo-color-text-primary);
  overflow-wrap: anywhere;
}

.u-transfer__item-description {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  overflow-wrap: anywhere;
}

.u-transfer__highlight {
  padding: 0;
  border-radius: var(--uilo-radius-xs);
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-subtle-fg);
}

.u-transfer__option.is-disabled .u-transfer__item-label {
  color: var(--uilo-color-text-muted);
}

.u-transfer__empty {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: var(--uilo-space-6) var(--uilo-space-3);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-13);
  text-align: center;
}

.u-transfer__footer {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border-top: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.u-transfer__actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--uilo-space-2);
}

.u-transfer__move {
  width: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  min-width: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  padding: 0;
}

.u-transfer__glyph {
  font-size: var(--uilo-font-size-16);
  line-height: var(--uilo-line-height-none);
}

.u-transfer__panel--source .u-transfer__option:focus-within,
.u-transfer__panel--target .u-transfer__option:focus-within {
  background: var(--uilo-color-bg-subtle);
}

.u-transfer--sm {
  font-size: var(--uilo-font-size-12);
}

.u-transfer--lg {
  font-size: var(--uilo-font-size-14);
}

.u-transfer.is-disabled {
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
}

.u-transfer.is-readonly {
  cursor: default;
}

.u-transfer.is-error {
  --uilo-transfer-border: var(--uilo-color-state-danger);
}

.u-transfer.is-warning {
  --uilo-transfer-border: var(--uilo-color-state-warning);
}

.u-transfer__mobile {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
  min-width: 0;
}

.u-transfer__block {
  min-width: 0;
  overflow: hidden;
  border: var(--uilo-border-width-hairline) solid var(--uilo-transfer-border);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.u-transfer__mobile-list {
  display: flex;
  flex-direction: column;
  max-height: 40dvh;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.u-transfer__mobile-item {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  min-width: 0;
  min-height: var(--uilo-size-44);
  padding: var(--uilo-space-1) var(--uilo-space-2) var(--uilo-space-1) var(--uilo-space-3);
  border-top: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
}

.u-transfer__mobile-item:first-child {
  border-top: 0;
}

.u-transfer__mobile-item .u-transfer__item-text {
  flex: 1;
  min-width: 0;
}

.u-transfer__mobile-item .u-transfer__item-label {
  font-size: var(--uilo-font-size-16);
}

.u-transfer__mobile-item.is-disabled .u-transfer__item-label {
  color: var(--uilo-color-text-muted);
}

.u-transfer__item-action {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-44);
  height: var(--uilo-size-44);
  margin-left: auto;
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-action-primary);
  cursor: pointer;
}

.u-transfer__item-action:disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-transfer__mobile-bar {
  position: sticky;
  bottom: 0;
  z-index: 1;
  display: flex;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-3);
  padding-bottom: max(var(--uilo-space-3), var(--uilo-safe-area-bottom));
  background: var(--uilo-color-bg-surface);
  border-top: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-transfer__mobile-button {
  flex: 1;
  min-height: var(--uilo-size-44);
}

@media (hover: hover) and (pointer: fine) {
  .u-transfer__item-action:hover:not(:disabled) {
    background: var(--uilo-color-bg-subtle);
  }
}

@media (hover: hover) and (pointer: fine) {
  .u-transfer__select-all:hover .u-transfer__select-all-box {
    border-color: var(--uilo-color-border-strong);
  }

  .u-transfer__option:hover {
    background: var(--uilo-color-bg-subtle);
  }
}

@container u-transfer (width < 640px) {
  .u-transfer__layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .u-transfer__actions {
    flex-direction: row;
    padding: var(--uilo-space-1) 0;
  }

  .u-transfer__body {
    height: min(var(--uilo-transfer-list-height), 40dvh);
  }
}
</style>
