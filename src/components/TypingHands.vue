<template>
  <div class="hands">
    <svg
      class="hands__drawing"
      viewBox="0 0 330 108"
      aria-hidden="true"
      focusable="false"
    >
      <g v-for="hand in hands" :key="hand.side" :transform="hand.transform">
        <path
          class="hands__outline"
          d="M 41,103 C 29,100 22,90 18,77 L 8,40 Q 6,32 12,30 Q 19,28 22,36
           L 30,59 L 27,20 Q 27,11 34,11 Q 41,11 42,20 L 46,49 L 47,12
           Q 47,3 55,3 Q 63,3 63,12 L 63,49 L 68,19 Q 70,11 77,12
           Q 85,13 84,22 L 81,64 L 98,51 Q 106,45 111,51 Q 116,56 109,64
           L 88,91 Q 80,103 66,104 Z"
        />
        <path
          v-for="finger in fingerShapes"
          :key="finger.name"
          :d="finger.path"
          class="hands__finger"
          :class="{
            'hands__finger--active': isFingerHighlighted(
              `${hand.side}${finger.name}`,
            ),
          }"
        />
      </g>
    </svg>

    <div v-if="showHomePosition" class="hands__homes">
      <div
        v-for="hand in handsWithHomes"
        :key="hand.side"
        class="hands__home-group"
        role="group"
        :aria-label="hand.label"
      >
        <template v-for="key in hand.homeKeys" :key="key.code">
          <strong
            v-if="key.fingers?.[0] === `${hand.side}Index`"
            class="hands__anchor"
            >{{ key.label }}</strong
          >

          <span v-else>{{ key.label }}</span>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { KEYBOARD_KEYS } from '../keyboard';
import type { Finger } from '../types';

const props = defineProps<{
  activeFinger?: Finger;
  showHomePosition?: boolean;
}>();

const hands = [
  { side: 'left', transform: 'translate(25 0)', label: 'Домики левой руки' },
  {
    side: 'right',
    transform: 'translate(305 0) scale(-1 1)',
    label: 'Домики правой руки',
  },
] as const;

const handsWithHomes = hands.map(hand => ({
  ...hand,
  homeKeys: KEYBOARD_KEYS.filter(
    key => key.isHome && key.fingers?.[0]?.startsWith(hand.side),
  ),
}));

const fingerShapes = [
  {
    name: 'Pinky',
    path: 'M 8,40 Q 6,32 12,30 Q 19,28 22,36 L 30,59 Q 23,65 14,63 Z',
  },
  {
    name: 'Ring',
    path: 'M 27,20 Q 27,11 34,11 Q 41,11 42,20 L 46,49 Q 39,56 30,59 Z',
  },
  {
    name: 'Middle',
    path: 'M 47,12 Q 47,3 55,3 Q 63,3 63,12 L 63,49 Q 55,56 46,49 Z',
  },
  {
    name: 'Index',
    path: 'M 68,19 Q 70,11 77,12 Q 85,13 84,22 L 81,64 Q 69,61 63,49 Z',
  },
  {
    name: 'Thumb',
    path: 'M 81,64 L 98,51 Q 106,45 111,51 Q 116,56 109,64 L 95,82 Q 84,79 81,64 Z',
  },
] as const;

function isFingerHighlighted(finger: Finger): boolean {
  if (props.showHomePosition) {
    return finger === 'leftIndex' || finger === 'rightIndex';
  }

  return finger === props.activeFinger;
}
</script>

<style scoped lang="postcss">
.hands {
  width: 100%;

  &__drawing {
    display: block;
    width: 100%;
  }

  &__homes {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: 4px;
  }

  &__home-group {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    margin: 0;
    font-size: clamp(16px, min(1.4vw, 2.7vh), 26px);
  }

  &__anchor {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  &__outline {
    fill: #f8e8d5;
    stroke: var(--color-text);
    stroke-width: 2.25;
    stroke-linejoin: round;
  }

  &__finger {
    fill: transparent;

    &--active {
      fill: var(--color-finger);
      stroke: var(--color-text);
      stroke-width: 2.25;
      stroke-linejoin: round;
    }
  }
}
</style>
