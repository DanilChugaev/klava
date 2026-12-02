<template>
  <div
    :class="[
      'key',
      {
        'key--pressed': pressed,
        'key--target': target,
        'key--home': home,
        'key--tactile': tactile,
        'key--correct': feedback?.outcome === 'correct',
        'key--incorrect': feedback?.outcome === 'incorrect',
      },
    ]"
  >
    <slot />

    <span
      v-if="feedback"
      :key="feedback.attempt"
      class="key__feedback"
      aria-hidden="true"
    >
      {{ feedback.outcome === 'correct' ? '✓' : '×' }}
    </span>
  </div>
</template>

<script setup lang="ts">
import type { KeyFeedback } from '../types';

defineProps<{
  pressed?: boolean;
  target?: boolean;
  home?: boolean;
  tactile?: boolean;
  feedback?: Pick<KeyFeedback, 'outcome' | 'attempt'>;
}>();
</script>

<style scoped lang="postcss">
.key {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  height: 52px;
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius);
  font-size: 20px;

  &--home {
    border: 2px solid var(--color-text);
  }

  &--target {
    background-color: #e2f5cf;
    outline: 2px solid #50743e;
    outline-offset: 1px;
  }

  &--pressed {
    background-color: #e9e6dd;
  }

  &--correct {
    background-color: var(--color-correct);
  }

  &--incorrect {
    background-color: var(--color-wrong);
  }

  &__feedback {
    position: absolute;
    top: 2px;
    right: 4px;
    font-size: 14px;
    font-weight: 700;
    line-height: 1;
    animation: key-feedback-pop 160ms ease-out;

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  }

  &--tactile::after {
    position: absolute;
    bottom: 8px;
    width: 10px;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    content: '';
  }
}

@keyframes key-feedback-pop {
  from {
    transform: scale(0.65);
  }
  to {
    transform: scale(1);
  }
}
</style>
