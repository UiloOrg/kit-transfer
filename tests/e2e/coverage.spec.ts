import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('穿梭框覆盖 · 搜索匹配、全选与全部移动', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=search');
  const searchSections = page.locator('.demo-item');
  const defaultTransfer = searchSections.nth(0).locator('.u-transfer');
  const defaultInput = defaultTransfer.locator('input[type="search"]').first();
  const defaultSource = defaultTransfer.locator('.u-transfer__panel--source');
  await defaultInput.fill('规划');
  await expect(defaultSource.locator('.u-transfer__option')).toHaveCount(1);
  await expect(defaultSource).toContainText('产品');
  await expect(searchSections.nth(0).locator('.hint')).toContainText('源：规划');
  await defaultInput.fill('产');
  await expect(defaultSource.locator('.u-transfer__option')).toHaveCount(1);
  await expect(defaultSource.locator('.u-transfer__highlight')).toHaveText('产');

  const customTransfer = searchSections.nth(1).locator('.u-transfer');
  const customSource = customTransfer.locator('.u-transfer__panel--source');
  await customTransfer.locator('input[type="search"]').first().fill('体验');
  await expect(customSource.locator('.u-transfer__option')).toHaveCount(1);
  await expect(customSource).toContainText('设计');

  const eventTransfer = searchSections.nth(2).locator('.u-transfer');
  const eventSource = eventTransfer.locator('.u-transfer__panel--source');
  await eventTransfer.locator('input[type="search"]').first().fill('增长');
  await expect(eventSource.locator('.u-transfer__option')).toHaveCount(3);

  await page.goto('/?demo=select-all');
  const selectAllTransfer = page.locator('.u-transfer').first();
  const sourcePanel = selectAllTransfer.locator('.u-transfer__panel--source');
  const targetPanel = selectAllTransfer.locator('.u-transfer__panel--target');
  const sourceSelectAll = sourcePanel.locator('.u-transfer__select-all');
  await expect(sourceSelectAll).toHaveAttribute('aria-checked', 'false');
  await sourceSelectAll.click();
  await expect(sourceSelectAll).toHaveAttribute('aria-checked', 'true');
  await expect(sourcePanel.locator('.u-transfer__count')).toHaveText('3 / 3');
  await expect(sourcePanel.locator('input[type="checkbox"]').first()).toBeChecked();
  await sourceSelectAll.click();
  await expect(sourceSelectAll).toHaveAttribute('aria-checked', 'false');
  await expect(sourcePanel.locator('.u-transfer__count')).toHaveText('0 / 3');
  const targetSelectAll = targetPanel.locator('.u-transfer__select-all');
  await targetSelectAll.click();
  await expect(targetSelectAll).toHaveAttribute('aria-checked', 'true');
  await expect(targetPanel.locator('.u-transfer__count')).toHaveText('1 / 1');
  await targetSelectAll.click();
  await expect(targetSelectAll).toHaveAttribute('aria-checked', 'false');
  await expect(targetPanel.locator('.u-transfer__count')).toHaveText('0 / 1');
  await captureStep(page, testInfo, '06-select-all', {
    selector: '.u-transfer',
    kind: 'focus',
  });

  await page.goto('/?demo=basic');
  const transfer = page.locator('.u-transfer').first();
  const basicSource = transfer.locator('.u-transfer__panel--source');
  const basicTarget = transfer.locator('.u-transfer__panel--target');
  const actions = transfer.locator('.u-transfer__actions .u-transfer__move');
  await actions.nth(0).click();
  await expect(basicSource.locator('.u-transfer__empty')).toContainText('暂无成员');
  await expect(basicTarget.locator('.u-transfer__option')).toHaveCount(4);
  await actions.nth(3).click();
  await expect(basicTarget.locator('.u-transfer__empty')).toContainText('暂无成员');
  await expect(basicSource.locator('.u-transfer__option')).toHaveCount(4);
  await basicSource.locator('.u-transfer__item').first().click();
  await actions.nth(1).click();
  await expect(basicTarget).toContainText('设计师');
  await basicTarget.locator('.u-transfer__item').first().click();
  await actions.nth(2).click();
  await expect(basicTarget.locator('.u-transfer__option')).toHaveCount(0);
  await expect(basicSource).toContainText('设计师');
  await captureStep(page, testInfo, '07-move-all', {
    selector: '.u-transfer__actions',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});

test('穿梭框覆盖 · 全选与搜索事件', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=basic');
  const transfer = page.locator('.u-transfer').first();
  const source = transfer.locator('.u-transfer__panel--source');
  const selectAll = source.locator('.u-transfer__select-all');
  await expect(selectAll).toHaveAttribute('aria-checked', 'false');
  await selectAll.click();
  await expect(selectAll).toHaveAttribute('aria-checked', 'true');
  await expect(source.locator('.u-transfer__count')).toHaveText('3 / 3');
  await selectAll.click();
  await expect(selectAll).toHaveAttribute('aria-checked', 'false');
  await expect(source.locator('.u-transfer__count')).toHaveText('0 / 3');

  const search = transfer.locator('input[type="search"]').first();
  await search.fill('前端');
  await expect(search).toHaveValue('前端');
  await expect(source.locator('.u-transfer__option')).toHaveCount(1);
  await expect(source).toContainText('前端工程师');
  await captureStep(page, testInfo, '09-select-search', {
    selector: '.u-transfer__panel--source',
    kind: 'focus',
  });

  expect(errors).toEqual([]);
});

test('穿梭框覆盖 · 暴露实例、清空与图标插槽', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=coverage');
  await expect(page.locator('#transfer-slot .template-icon').first()).toBeVisible();
  await expect(page.locator('#transfer-configured .configured-icon').first()).toBeVisible();
  await page.locator('#transfer-read').click();
  await expect(page.locator('#transfer-exposed')).toContainText('u-transfer');
  await expect(page.locator('#transfer-exposed')).toContainText('|input|target-input');
  await page.locator('#transfer-focus').click();
  await expect(page.locator('#transfer-main input[type="search"]').first()).toBeFocused();

  const main = page.locator('#transfer-main');
  const mainSource = main.locator('.u-transfer__panel--source');
  await mainSource.locator('.u-transfer__item').first().click();
  await expect(mainSource.locator('.u-transfer__count')).toHaveText('1 / 2');
  await page.locator('#transfer-clear').click();
  await expect(page.locator('#transfer-main-value')).toHaveText('empty');
  await expect(mainSource.locator('.u-transfer__count')).toHaveText('0 / 3');
  await page.locator('#transfer-clear-locked').click();
  await expect(page.locator('#transfer-locked-value')).toHaveText('b');
  await captureStep(page, testInfo, '08-expose', {
    selector: '#transfer-main',
    kind: 'focus',
  });

  expect(errors).toEqual([]);
});
