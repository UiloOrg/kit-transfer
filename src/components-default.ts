import type {
  Emits as UTransferEmits,
  Props as UTransferProps,
  Slots as UTransferSlots,
} from './UTransfer.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UTransfer?: UiloComponentDefault<UTransferProps, UTransferEmits, UTransferSlots>;
  }
}
