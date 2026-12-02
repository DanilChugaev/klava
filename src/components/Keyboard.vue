<template>
  <div class="keyboard">
    <div v-for="{ row, keys } in rows" :key="row" class="keyboard__line">
      <Key
        v-for="key in keys"
        :key="key.code"
        class="keyboard__key"
        :style="{ gridColumn: `span ${key.width * 4}` }"
        :pressed="pressedCodes.has(key.code)"
        :target="key.code === targetCode"
        :feedback="feedback?.code === key.code ? feedback : undefined"
        :home="key.isHome"
        :tactile="key.code === 'KeyF' || key.code === 'KeyJ'"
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
}>();

const rows = KEYBOARD_ROWS.map(row => ({
  row,
  keys: KEYBOARD_KEYS.filter(key => key.row === row),
}));
</script>

<style scoped lang="postcss">
.keyboard {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  overflow-x: auto;

  &__line {
    display: grid;
    grid-template-columns: repeat(60, minmax(0, 1fr));
    min-width: 640px;
  }

  &__key {
    margin-inline: 3px;
  }
}
</style>
