<template>
  <h1 style="margin-bottom: auto">Klava - тренажер клавиатуры</h1>

  <section :aria-label="FIRST_LEVEL.title">
    <h2>{{ FIRST_LEVEL.title }}</h2>

    <p v-if="currentExercise && exerciseIndex !== null" aria-live="polite">
      Задание {{ exerciseIndex + 1 }} из {{ FIRST_LEVEL.exercises.length }}:
      <strong>{{ currentExercise.target.toUpperCase() }}</strong>
    </p>

    <button
      v-else-if="exerciseIndex === null"
      type="button"
      @click="startLevel"
    >
      Начать
    </button>

    <template v-else>
      <p role="status">Уровень пройден!</p>
      <button type="button" @click="startLevel">Повторить</button>
    </template>
  </section>

  <Keyboard :pressed-codes="pressedCodes" />

  <PressedKeys :keys />
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { useEventListener, useMagicKeys } from '@vueuse/core';
import PressedKeys from './components/PressedKeys.vue';
import Keyboard from './components/Keyboard.vue';
import { FIRST_LEVEL } from './levels';

const { current } = useMagicKeys({ onEventFired: handleKeyboardEvent });

const pressedCodes = reactive(new Set<string>());

const exerciseIndex = ref<number | null>(null);

const keys = computed(() => Array.from(current));
const currentExercise = computed(() =>
    exerciseIndex.value === null
        ? undefined
        : FIRST_LEVEL.exercises[exerciseIndex.value],
);

useEventListener(window, 'blur', () => pressedCodes.clear());

function startLevel(): void {
  exerciseIndex.value = 0;
}

function handleKeyboardEvent(event: KeyboardEvent): void {
  updatePressedCodes(event);

  const exercise = currentExercise.value;
  const index = exerciseIndex.value;

  if (!exercise || index === null || event.type !== 'keydown') return;
  if (event.repeat || event.isComposing || event.defaultPrevented) return;
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  if (!/^\S$/u.test(event.key)) return;

  if (event.key.toLowerCase() === exercise.target) {
    exerciseIndex.value = index + 1;
  }
}

function updatePressedCodes(event: KeyboardEvent): void {
  if (!event.code) return;

  if (event.type === 'keydown') {
    pressedCodes.add(event.code);
  } else if (event.type === 'keyup') {
    pressedCodes.delete(event.code);
  }
}
</script>

<style lang="postcss"></style>
