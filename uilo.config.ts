import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'component',
      name: 'UTransfer',
      slug: 'transfer',
      siteId: 'kit',
      sitePath: 'components/transfer',
      category: { 'zh-CN': '表单', 'en-US': 'Form' },
      since: '0.1.0',
      examplesOrder: [
        'BasicDemo',
        'SizesDemo',
        'SearchDemo',
        'SelectAllDemo',
        'OneWayDemo',
        'TargetOrderDemo',
        'StatesDemo',
        'SlotsDemo',
        'SubComponentsDemo',
        'EventsDemo',
      ],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
