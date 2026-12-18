import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { h } from 'vue';

import { UTransfer, type TransferExpose, type TransferItem, type TransferItemScope } from '../src';

afterEach(() => {
  document.documentElement.removeAttribute('data-uilo-touch');
});

const dataSource: TransferItem[] = [
  { key: 'a', label: 'Alpha', description: 'First' },
  { key: 'b', label: 'Beta', description: 'Second' },
  { key: 'c', label: 'Gamma', description: 'Third', disabled: true },
];

const baseProps = {
  dataSource,
  titles: ['Source', 'Target'] as [string, string],
};

const sourcePanel = '.u-transfer__panel--source';
const targetPanel = '.u-transfer__panel--target';

describe('UTransfer', () => {
  it('按受控值拆分源列表与目标列表', () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: ['b'] },
    });
    expect(wrapper.find(`${sourcePanel} .u-transfer__title`).text()).toBe('Source');
    expect(wrapper.find(`${targetPanel} .u-transfer__title`).text()).toBe('Target');
    expect(wrapper.findAll(`${sourcePanel} .u-transfer__option`)).toHaveLength(2);
    expect(wrapper.findAll(`${targetPanel} .u-transfer__option`)).toHaveLength(1);
    expect(wrapper.find(`${sourcePanel} .u-transfer__count`).text()).toBe('0 / 2');
    expect(wrapper.find(`${targetPanel} .u-transfer__count`).text()).toBe('0 / 1');
  });

  it('勾选后向右移动并派发值与事件', async () => {
    const wrapper = mount(UTransfer, {
      props: baseProps,
    });
    await wrapper.find(`${sourcePanel} input[type="checkbox"]`).setValue(true);
    expect(wrapper.emitted('selectChange')?.at(-1)).toEqual(['source', ['a']]);

    await wrapper.findAll('.u-transfer__move')[1]!.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['a']]);
    expect(wrapper.emitted('change')?.at(-1)).toEqual([['a']]);
    expect(wrapper.find(`${sourcePanel}`).text()).not.toContain('Alpha');
    expect(wrapper.find(`${targetPanel}`).text()).toContain('Alpha');
  });

  it('全部移动忽略禁用项', async () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: [] },
    });
    await wrapper.findAll('.u-transfer__move')[0]!.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['a', 'b']]);
  });

  it('目标项可移回源列表', async () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: ['a', 'b'] },
    });
    await wrapper.find(`${targetPanel} input[type="checkbox"]`).setValue(true);
    await wrapper.findAll('.u-transfer__move')[2]!.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['b']]);
  });

  it('搜索过滤列表并派发 search', async () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: [], searchable: true, searchPlaceholder: 'Search' },
    });
    const input = wrapper.find(`${sourcePanel} input[type="search"]`);
    expect(input.attributes('placeholder')).toBe('Search');
    await input.setValue('Alpha');
    expect(wrapper.findAll(`${sourcePanel} .u-transfer__option`)).toHaveLength(1);
    expect(wrapper.emitted('search')?.at(-1)).toEqual(['source', 'Alpha']);
  });

  it('filterable 为 false 时只派发搜索事件', async () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: [], searchable: true, filterable: false },
    });
    await wrapper.find(`${sourcePanel} input[type="search"]`).setValue('Alpha');
    expect(wrapper.findAll(`${sourcePanel} .u-transfer__option`)).toHaveLength(3);
    expect(wrapper.emitted('search')?.at(-1)).toEqual(['source', 'Alpha']);
  });

  it('全选与半选状态', async () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: [], showSelectAll: true },
    });
    const selectAll = wrapper.find(`${sourcePanel} .u-transfer__select-all`);
    expect(selectAll.attributes('aria-checked')).toBe('false');

    await wrapper.find(`${sourcePanel} input[type="checkbox"]`).setValue(true);
    expect(selectAll.attributes('aria-checked')).toBe('mixed');

    await selectAll.trigger('click');
    expect(selectAll.attributes('aria-checked')).toBe('true');
    expect(wrapper.find(`${sourcePanel} .u-transfer__count`).text()).toBe('2 / 3');

    await selectAll.trigger('click');
    expect(selectAll.attributes('aria-checked')).toBe('false');
    expect(wrapper.find(`${sourcePanel} .u-transfer__count`).text()).toBe('0 / 3');
  });

  it('禁用与只读阻止移动', async () => {
    const disabled = mount(UTransfer, {
      props: { ...baseProps, modelValue: ['a'], disabled: true, searchable: true },
    });
    expect(
      disabled.find(`${sourcePanel} input[type="checkbox"]`).attributes('disabled'),
    ).toBeDefined();
    expect(disabled.findAll('.u-transfer__move')[0]!.attributes('disabled')).toBeDefined();
    expect(
      disabled.find(`${sourcePanel} input[type="search"]`).attributes('disabled'),
    ).toBeDefined();

    const readOnly = mount(UTransfer, {
      props: { ...baseProps, modelValue: [], readOnly: true },
    });
    const checkbox = readOnly.find(`${sourcePanel} input[type="checkbox"]`);
    await checkbox.setValue(true);
    expect(readOnly.emitted('update:modelValue')).toBeUndefined();
    expect(readOnly.findAll('.u-transfer__move')[0]!.attributes('disabled')).toBeDefined();
  });

  it('渲染空态与条目插槽', () => {
    const wrapper = mount(UTransfer, {
      props: { dataSource: [], modelValue: [], titles: ['Source', 'Target'], emptyText: 'Empty' },
      slots: {
        empty: () => h('span', { class: 'custom-empty' }, 'Custom empty'),
      },
    });
    expect(wrapper.findAll('.custom-empty')).toHaveLength(2);
    expect(wrapper.find(`${sourcePanel}`).text()).toContain('Custom empty');
  });

  it('条目插槽获得条目与勾选状态', async () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: [] },
      slots: {
        item: (scope: TransferItemScope) =>
          h('span', { class: 'custom-item' }, `${scope.item.label}:${scope.checked}`),
      },
    });
    expect(wrapper.findAll('.custom-item')[0]!.text()).toBe('Alpha:false');
    await wrapper.find(`${sourcePanel} input[type="checkbox"]`).setValue(true);
    expect(wrapper.findAll('.custom-item')[0]!.text()).toBe('Alpha:true');
  });

  it('内部组件配置与插槽生效', () => {
    const wrapper = mount(UTransfer, {
      props: {
        ...baseProps,
        modelValue: [],
        searchable: true,
        searchPlaceholder: 'Search',
        subComponents: {
          checkbox: { props: { name: 'members' } },
          input: { props: { autocomplete: 'off' } },
          button: { props: { round: true } },
          icon: { props: { strokeWidth: 2.5 } },
        },
      },
      slots: {
        'sub-component-input-prefix': () => h('span', { class: 'custom-prefix' }, 'P'),
        'sub-component-button-icon': () => h('span', { class: 'custom-icon' }, '*'),
      },
    });
    expect(wrapper.find(`${sourcePanel} input[type="checkbox"]`).attributes('name')).toBe(
      'members',
    );
    expect(wrapper.find(`${sourcePanel} input[type="search"]`).attributes('autocomplete')).toBe(
      'off',
    );
    expect(wrapper.find('.u-transfer__actions .u-transfer__move').classes()).toContain('is-round');
    expect(wrapper.findAll('.custom-prefix')).toHaveLength(2);
    expect(wrapper.findAll('.custom-icon')).toHaveLength(4);
    expect(wrapper.findAll('.u-transfer__actions .custom-icon')).toHaveLength(4);
  });

  it('内部搜索框事件与自身搜索同时触发', async () => {
    const onFocus = vi.fn();
    const wrapper = mount(UTransfer, {
      props: {
        ...baseProps,
        modelValue: [],
        searchable: true,
        subComponents: { input: { events: { focus: onFocus } } },
      },
    });
    await wrapper.find(`${sourcePanel} input[type="search"]`).trigger('focus');
    expect(onFocus).toHaveBeenCalledTimes(1);
  });

  it('暴露根节点、搜索实例与清空方法', async () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: ['a'], searchable: true },
      attachTo: document.body,
    });
    const vm = wrapper.vm as unknown as TransferExpose;
    expect(vm.root).not.toBeNull();
    expect(vm.subComponents.input).not.toBeNull();

    vm.clear();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[]]);
    wrapper.unmount();
  });

  it('搜索命中时渲染高亮片段', async () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: [], searchable: true },
    });
    await wrapper.find(`${sourcePanel} input[type="search"]`).setValue('lph');
    const marks = wrapper.findAll(`${sourcePanel} .u-transfer__highlight`);
    expect(marks).toHaveLength(1);
    expect(marks[0]!.text()).toBe('lph');
  });

  it('selectAll 为 false 时不渲染全选控件', () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: [], showSelectAll: true, selectAll: false },
    });
    expect(wrapper.find('.u-transfer__select-all').exists()).toBe(false);
  });

  it('oneWay 隐藏移回按钮并禁用目标勾选', async () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: ['a'], oneWay: true },
    });
    expect(wrapper.findAll('.u-transfer__move')).toHaveLength(2);
    const targetCheckbox = wrapper.find(`${targetPanel} input[type="checkbox"]`);
    expect(targetCheckbox.attributes('disabled')).toBeDefined();
    await targetCheckbox.setValue(true);
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('targetOrder 支持 original、push 与 unshift', () => {
    const labels = (order: 'original' | 'push' | 'unshift'): string[] => {
      const wrapper = mount(UTransfer, {
        props: { ...baseProps, modelValue: ['b', 'a'], targetOrder: order },
      });
      const result = wrapper
        .findAll(`${targetPanel} .u-transfer__item-label`)
        .map((node) => node.text());
      wrapper.unmount();
      return result;
    };
    expect(labels('original')).toEqual(['Alpha', 'Beta']);
    expect(labels('push')).toEqual(['Beta', 'Alpha']);
    expect(labels('unshift')).toEqual(['Alpha', 'Beta']);
  });

  it('移动端渲染逐项添加/移除按钮与底部操作条', async () => {
    document.documentElement.setAttribute('data-uilo-touch', '');
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, confirmable: true },
      attachTo: document.body,
    });
    expect(wrapper.find('.u-transfer__mobile').exists()).toBe(true);
    expect(wrapper.find('.u-transfer__actions').exists()).toBe(false);
    expect(wrapper.findAll('.u-transfer__block--source .u-transfer__item-action')).toHaveLength(3);

    await wrapper.find('.u-transfer__block--source .u-transfer__item-action').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['a']]);
    expect(wrapper.findAll('.u-transfer__block--target .u-transfer__item-action')).toHaveLength(1);

    await wrapper.find('.u-transfer__block--target .u-transfer__item-action').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[]]);

    await wrapper.find('.u-transfer__mobile-button').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[]]);
    await wrapper.findAll('.u-transfer__mobile-button')[1]!.trigger('click');
    expect(wrapper.emitted('confirm')?.at(-1)).toEqual([[]]);
    wrapper.unmount();
  });

  it('filterMethod 自定义匹配并收到侧别', async () => {
    const calls: [string, string, string][] = [];
    const wrapper = mount(UTransfer, {
      props: {
        ...baseProps,
        modelValue: [],
        searchable: true,
        filterMethod: (query: string, item: TransferItem, side: string) => {
          calls.push([query, item.key as string, side]);
          return item.key === 'b';
        },
      },
    });
    await wrapper.find(`${sourcePanel} input[type="search"]`).setValue('x');
    expect(wrapper.findAll(`${sourcePanel} .u-transfer__option`)).toHaveLength(1);
    expect(wrapper.find(`${sourcePanel}`).text()).toContain('Beta');
    expect(calls).toContainEqual(['x', 'b', 'source']);
  });

  it('status 渲染错误与警告状态', () => {
    const error = mount(UTransfer, {
      props: { ...baseProps, modelValue: [], status: 'error' },
    });
    expect(error.classes()).toContain('is-error');
    expect(error.attributes('aria-invalid')).toBe('true');
    error.unmount();

    const warning = mount(UTransfer, {
      props: { ...baseProps, modelValue: [], status: 'warning' },
    });
    expect(warning.classes()).toContain('is-warning');
    expect(warning.attributes('aria-invalid')).toBeUndefined();
    warning.unmount();
  });

  it('footer 插槽获得侧别与总数', () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: ['b'] },
      slots: {
        footer: (scope: { side: string; total: number }) =>
          h('span', { class: 'custom-footer' }, `${scope.side}:${scope.total}`),
      },
    });
    const footers = wrapper.findAll('.custom-footer').map((node) => node.text());
    expect(footers).toEqual(['source:2', 'target:1']);
  });

  it('移动条目时派发 move 事件', async () => {
    const wrapper = mount(UTransfer, {
      props: baseProps,
    });
    await wrapper.find(`${sourcePanel} input[type="checkbox"]`).setValue(true);
    await wrapper.findAll('.u-transfer__move')[1]!.trigger('click');
    expect(wrapper.emitted('move')?.at(-1)).toEqual([['a'], 'source', ['a']]);
  });

  it('透传内部复选框默认插槽', () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: [] },
      slots: {
        'sub-component-checkbox-default': () => h('span', { class: 'custom-checkbox' }, 'custom'),
      },
    });
    expect(wrapper.findAll(`${sourcePanel} .custom-checkbox`)).toHaveLength(3);
  });

  it('内部图标默认插槽支持模板与配置两种方式', () => {
    const fromTemplate = mount(UTransfer, {
      props: { ...baseProps, modelValue: [], searchable: true },
      slots: {
        'sub-component-icon-default': () => h('span', { class: 'icon-template' }, 'T'),
      },
    });
    expect(fromTemplate.findAll('.icon-template')).toHaveLength(2);

    const fromConfig = mount(UTransfer, {
      props: {
        ...baseProps,
        modelValue: [],
        searchable: true,
        subComponents: {
          icon: {
            slots: { default: () => h('span', { class: 'icon-configured' }, 'C') },
          },
        },
      },
    });
    expect(fromConfig.findAll('.icon-configured')).toHaveLength(2);
  });

  it('focus 聚焦首个可聚焦元素', () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: [], searchable: true },
      attachTo: document.body,
    });
    const vm = wrapper.vm as unknown as TransferExpose;
    const first = wrapper.find('input, button, [tabindex="0"]').element as HTMLElement;
    vm.focus();
    expect(document.activeElement).toBe(first);
    wrapper.unmount();
  });

  it('空数据默认渲染语言包空态文案', () => {
    const wrapper = mount(UTransfer, {
      props: { dataSource: [], modelValue: [], titles: ['Source', 'Target'], emptyText: 'Empty' },
    });
    expect(wrapper.find(`${sourcePanel} .u-transfer__empty`).text()).toBe('Empty');
  });

  it('搜索命中源列表说明时高亮片段', async () => {
    const wrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: [], searchable: true },
    });
    await wrapper.find(`${sourcePanel} input[type="search"]`).setValue('First');
    const marks = wrapper.findAll(`${sourcePanel} .u-transfer__highlight`);
    expect(marks.map((mark) => mark.text())).toEqual(['First']);
  });

  it('目标列表搜索命中主文案与说明时高亮', async () => {
    const labelWrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: ['a'], searchable: true },
    });
    await labelWrapper.find(`${targetPanel} input[type="search"]`).setValue('Alpha');
    expect(labelWrapper.find(`${targetPanel} .u-transfer__highlight`).text()).toBe('Alpha');
    labelWrapper.unmount();

    const descWrapper = mount(UTransfer, {
      props: { ...baseProps, modelValue: ['a'], searchable: true },
    });
    await descWrapper.find(`${targetPanel} input[type="search"]`).setValue('First');
    expect(descWrapper.find(`${targetPanel} .u-transfer__highlight`).text()).toBe('First');
    descWrapper.unmount();
  });

  it('移动端空数据渲染默认空态文案', () => {
    document.documentElement.setAttribute('data-uilo-touch', '');
    const wrapper = mount(UTransfer, {
      props: { dataSource: [], modelValue: [], titles: ['Source', 'Target'], emptyText: 'Empty' },
      attachTo: document.body,
    });
    expect(wrapper.find('.u-transfer__mobile').exists()).toBe(true);
    expect(wrapper.find('.u-transfer__block--source .u-transfer__empty').text()).toBe('Empty');
    wrapper.unmount();
  });
});
