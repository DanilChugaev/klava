<template>
  <h1 style="margin-bottom: auto">Klava - тренажер клавиатуры</h1>

  <Keyboard :pressed-codes="pressedCodes" />

  <PressedKeys :keys />
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue';
import { useEventListener, useMagicKeys } from '@vueuse/core';
// import { STORAGE_LEVEL_KEY } from './constants';
import PressedKeys from './components/PressedKeys.vue';
import Keyboard from './components/Keyboard.vue';

const { current } = useMagicKeys({ onEventFired: updatePressedCodes });

const pressedCodes = reactive(new Set<string>());

const keys = computed(() => Array.from(current));

useEventListener(window, 'blur', () => pressedCodes.clear());

function updatePressedCodes(event: KeyboardEvent): void {
  if (!event.code) return;

  if (event.type === 'keydown') {
    pressedCodes.add(event.code);
  } else if (event.type === 'keyup') {
    pressedCodes.delete(event.code);
  }
}

// const currentLevel = useStorage<number>(STORAGE_LEVEL_KEY, 0);
</script>

<style lang="postcss"></style>
