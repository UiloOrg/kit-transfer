import { expect, test, type Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

const prepare = async (page: Page, demo = ''): Promise<void> => {
  await page.goto(demo ? `/?demo=${demo}` : '/');
  await page.locator('.u-transfer').first().waitFor();
};

const boxes = async (page: Page) =>
  page.evaluate(() => {
    const rect = (selector: string) => {
      const element = document.querySelector<HTMLElement>(selector);
      if (!element) return null;
      const box = element.getBoundingClientRect();
      return { x: box.x, y: box.y, width: box.width, height: box.height };
    };
    return {
      source: rect('.u-transfer__panel--source'),
      actions: rect('.u-transfer__actions'),
      target: rect('.u-transfer__panel--target'),
    };
  });

test('桌面 · 三列布局与穿梭交互', async ({ page }, testInfo) => {
  await prepare(page);
  const layout = await boxes(page);
  expect(layout.source).not.toBeNull();
  expect(layout.actions).not.toBeNull();
  expect(layout.target).not.toBeNull();
  expect(layout.source!.x).toBeLessThan(layout.actions!.x);
  expect(layout.actions!.x).toBeLessThan(layout.target!.x);
  expect(Math.abs(layout.source!.y - layout.target!.y)).toBeLessThanOrEqual(1);
  await captureStep(page, testInfo, '01-entry', {
    selector: '.u-transfer__panel--source',
    kind: 'focus',
  });

  await page.locator('.u-transfer__panel--source .u-transfer__item').first().click();
  await expect(page.locator('.u-transfer__select-all').first()).toHaveAttribute(
    'aria-checked',
    'mixed',
  );
  await captureStep(page, testInfo, '02-selected', {
    selector: '.u-transfer__actions .u-transfer__move',
    kind: 'before',
  });

  await page.locator('.u-transfer__actions .u-transfer__move').nth(1).click();
  await expect(page.locator('.u-transfer__panel--target')).toContainText('前端工程师');
  await expect(page.locator('.u-transfer__panel--source')).not.toContainText('前端工程师');
  await captureStep(page, testInfo, '03-moved', {
    selector: '.u-transfer__panel--target',
    kind: 'after',
  });
});

test('桌面 · 容器变窄时纵向堆叠', async ({ page }, testInfo) => {
  await prepare(page, 'sizes');
  await page.setViewportSize({ width: 600, height: 900 });
  await page.locator('.u-transfer').first().waitFor();
  const layout = await boxes(page);
  expect(layout.source!.y).toBeLessThan(layout.actions!.y);
  expect(layout.actions!.y).toBeLessThan(layout.target!.y);
  const overflow = await page.evaluate(
    () => document.scrollingElement!.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
  await captureStep(page, testInfo, '04-stacked', {
    selector: '.u-transfer',
    kind: 'focus',
  });
});

test('桌面 · 搜索命中高亮、单向与关闭全选', async ({ page }, testInfo) => {
  await prepare(page, 'search');
  const search = page.locator('.u-transfer input[type="search"]').first();
  await search.fill('产');
  await expect(page.locator('.u-transfer__highlight').first()).toHaveText('产');
  await expect(page.locator('.u-transfer__highlight')).toHaveCount(1);
  await captureStep(page, testInfo, '05-highlight', {
    selector: '.u-transfer__panel--source',
    kind: 'focus',
  });

  await prepare(page, 'one-way');
  const oneWay = page.locator('.u-transfer.is-one-way').first();
  await expect(oneWay).toBeVisible();
  await expect(oneWay.locator('.u-transfer__panel--target input[type="checkbox"]')).toHaveCount(1);
  await expect(
    oneWay.locator('.u-transfer__panel--target input[type="checkbox"]').first(),
  ).toBeDisabled();
  await expect(oneWay.locator('.u-transfer__move')).toHaveCount(2);
  await captureStep(page, testInfo, '06-oneway-select-all', {
    selector: '.u-transfer.is-one-way',
    kind: 'focus',
  });

  await prepare(page, 'select-all');
  const noSelectAll = page.locator('.u-transfer').filter({ hasText: '关闭全选' });
  await expect(noSelectAll.locator('.u-transfer__select-all')).toHaveCount(0);
});
