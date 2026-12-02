<template>
  <div
    :class="[
      'key',
      {
        'key--pressed': pressed,
        'key--target': target,
        'key--home': home,
        'key--tactile': tactile,
      },
    ]"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  pressed?: boolean;
  target?: boolean;
  home?: boolean;
  tactile?: boolean;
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
    background-color: var(--color-correct);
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
</style>
