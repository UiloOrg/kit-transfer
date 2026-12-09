import { expect, test, type Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

const prepare = async (page: Page): Promise<void> => {
  await page.addInitScript(() => {
    const apply = () => document.documentElement?.setAttribute('data-uilo-touch', '');
    apply();
    document.addEventListener('DOMContentLoaded', apply);
  });
  await page.goto('/?demo=events');
  await page.locator('.u-transfer').first().waitFor();
};

test('移动端 · 源/已选两块纵向布局且无横向溢出', async ({ page }, testInfo) => {
  await prepare(page);
  const metrics = await page.evaluate(() => {
    const rect = (selector: string) => {
      const element = document.querySelector<HTMLElement>(selector);
      if (!element) return null;
      const box = element.getBoundingClientRect();
      return { x: box.x, y: box.y, width: box.width, height: box.height };
    };
    const root = document.querySelector<HTMLElement>('.u-transfer');
    return {
      source: rect('.u-transfer__block--source'),
      target: rect('.u-transfer__block--target'),
      bar: rect('.u-transfer__mobile-bar'),
      overflow: (document.scrollingElement?.scrollWidth ?? 0) - window.innerWidth,
      rootOverflow: root ? root.scrollWidth - root.clientWidth : 0,
    };
  });
  expect(metrics.source).not.toBeNull();
  expect(metrics.target).not.toBeNull();
  expect(metrics.bar).not.toBeNull();
  expect(metrics.source!.y).toBeLessThan(metrics.target!.y);
  expect(metrics.target!.y).toBeLessThan(metrics.bar!.y);
  expect(metrics.overflow).toBeLessThanOrEqual(1);
  expect(metrics.rootOverflow).toBeLessThanOrEqual(1);
  await captureStep(page, testInfo, '01-layout', { selector: '.u-transfer', kind: 'focus' });
});

test('移动端 · 44px 触控目标与 16px 输入字号', async ({ page }, testInfo) => {
  await prepare(page);
  const metrics = await page.evaluate(() => {
    const sizes = (selector: string) =>
      [...document.querySelectorAll<HTMLElement>(selector)].map((element) => {
        const box = element.getBoundingClientRect();
        return { width: box.width, height: box.height };
      });
    const input = document.querySelector<HTMLInputElement>('.u-transfer input[type="search"]');
    return {
      actions: sizes('.u-transfer__item-action'),
      selectAll: sizes('.u-transfer__select-all'),
      barButtons: sizes('.u-transfer__mobile-button'),
      fontSize: input ? Number.parseFloat(getComputedStyle(input).fontSize) : 0,
    };
  });
  expect(metrics.actions.length).toBeGreaterThanOrEqual(3);
  for (const size of [...metrics.actions, ...metrics.selectAll, ...metrics.barButtons]) {
    expect(size.width).toBeGreaterThanOrEqual(43.5);
    expect(size.height).toBeGreaterThanOrEqual(43.5);
  }
  expect(metrics.fontSize).toBeGreaterThanOrEqual(15.5);
  await captureStep(page, testInfo, '02-touch', {
    selector: '.u-transfer__mobile-item',
    kind: 'focus',
  });
});

test('移动端 · 逐项添加/移除与底部操作条', async ({ page }, testInfo) => {
  await prepare(page);
  const source = page.locator('.u-transfer__block--source');
  const target = page.locator('.u-transfer__block--target');
  await expect(source.locator('.u-transfer__mobile-item')).toHaveCount(3);
  await captureStep(page, testInfo, '03-before-add', {
    selector: '.u-transfer__block--source',
    kind: 'before',
  });

  await source.locator('.u-transfer__item-action').first().click();
  await expect(target).toContainText('上海');
  await expect(source.locator('.u-transfer__mobile-item')).toHaveCount(2);
  await captureStep(page, testInfo, '04-added', {
    selector: '.u-transfer__block--target',
    kind: 'after',
  });

  await target
    .locator('.u-transfer__mobile-item')
    .filter({ hasText: '上海' })
    .locator('.u-transfer__item-action')
    .click();
  await expect(target).not.toContainText('上海');
  await expect(source.locator('.u-transfer__mobile-item')).toHaveCount(3);

  await page.locator('.u-transfer__mobile-button').last().click();
  await expect(page.locator('.confirm-hint')).toContainText('确认：');
  await captureStep(page, testInfo, '05-confirm', {
    selector: '.u-transfer__mobile-bar',
    kind: 'focus',
  });
});
