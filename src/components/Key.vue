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
  min-width: 0;
  height: var(--key-height);
  padding: 4px;
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius);
  overflow-wrap: anywhere;
  font-size: var(--key-font-size);
  line-height: 1.05;

  &--home {
    border: 2px solid var(--color-text);
  }

  &--target {
    background-color: #e2f5cf;
    outline: 2px solid #50743e;
    outline-offset: -2px;
  }

  &--home.key--target {
    outline-offset: 0;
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
    right: clamp(1px, 0.22vw, 4px);
    font-size: clamp(9px, 1.1vw, 18px);
    font-weight: 700;
    line-height: 1;
    animation: key-feedback-pop 160ms ease-out;

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  }

  &--tactile::after {
    position: absolute;
    bottom: clamp(3px, 1vh, 10px);
    width: clamp(6px, 0.8vw, 14px);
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
