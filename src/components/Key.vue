<template>
  <div
    :class="[
      'key',
      {
        'key--pressed': pressed,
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
  height: 60px;
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius);
  font-size: 20px;

  &--pressed {
    background-color: var(--color-correct);
  }

  &--home {
    border: 2px solid var(--color-text);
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
