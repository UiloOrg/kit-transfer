import { createApp, type Component } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import EventsDemo from '../../examples/EventsDemo.vue';
import OneWayDemo from '../../examples/OneWayDemo.vue';
import SearchDemo from '../../examples/SearchDemo.vue';
import SelectAllDemo from '../../examples/SelectAllDemo.vue';
import SizesDemo from '../../examples/SizesDemo.vue';
import SlotsDemo from '../../examples/SlotsDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';
import SubComponentsDemo from '../../examples/SubComponentsDemo.vue';
import TargetOrderDemo from '../../examples/TargetOrderDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

const demos: Record<string, Component> = {
  basic: BasicDemo,
  sizes: SizesDemo,
  search: SearchDemo,
  'select-all': SelectAllDemo,
  'one-way': OneWayDemo,
  'target-order': TargetOrderDemo,
  states: StatesDemo,
  slots: SlotsDemo,
  'sub-components': SubComponentsDemo,
  events: EventsDemo,
  coverage: CoverageDemo,
};

const demo = new URLSearchParams(window.location.search).get('demo') ?? 'basic';
const component = demos[demo] ?? BasicDemo;

createApp(component).mount('#app');
