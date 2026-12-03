<template>
  <div class="keyboard">
    <div v-for="{ row, keys } in rows" :key="row" class="keyboard__line">
      <Key
        v-for="key in keys"
        :key="key.code"
        class="keyboard__key"
        :style="{ gridColumn: `span ${key.width * 4}` }"
        :pressed="pressedCodes.has(key.code)"
        :target="
          showHomePosition ? isTactileKey(key.code) : key.code === targetCode
        "
        :feedback="feedback?.code === key.code ? feedback : undefined"
        :home="key.isHome"
        :tactile="isTactileKey(key.code)"
      >
        {{ key.label }}
      </Key>
    </div>
  </div>
</template>

<script setup lang="ts">
import { KEYBOARD_KEYS, KEYBOARD_ROWS } from '../keyboard';
import type { KeyFeedback } from '../types';
import Key from './Key.vue';

defineProps<{
  pressedCodes: ReadonlySet<string>;
  targetCode?: string;
  feedback?: KeyFeedback;
  showHomePosition?: boolean;
}>();

const rows = KEYBOARD_ROWS.map(row => ({
  row,
  keys: KEYBOARD_KEYS.filter(key => key.row === row),
}));

function isTactileKey(code: string): boolean {
  return code === 'KeyF' || code === 'KeyJ';
}
</script>

<style scoped lang="postcss">
.keyboard {
  display: flex;
  flex-direction: column;
  gap: var(--key-gap);
  width: 100%;

  &__line {
    display: grid;
    grid-template-columns: repeat(60, minmax(0, 1fr));
  }

  &__key {
    margin-inline: calc(var(--key-gap) / 2);
  }
}
</style>
