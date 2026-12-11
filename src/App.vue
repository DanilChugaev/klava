<template>
  <main class="game">
    <div class="game__header">
      <label class="game__level-picker">
        <select :value="levelIndex" @change="handleLevelSelection">
          <option
            v-for="(level, index) in TYPING_COURSE.levels"
            :key="level.id"
            :value="index"
            :disabled="index >= availableLevelCount"
          >
            {{ level.title }}{{ completedLevelIds.has(level.id) ? ' ✓' : '' }}
          </option>
        </select>
      </label>

      <p class="game__stars" aria-live="polite">
        <span aria-hidden="true">★</span>
        <span>{{ stars }}</span>
        <span class="game__stars-label">звёзд</span>
      </p>
    </div>

    <h1 class="game__title">{{ currentLevel.title }}</h1>

    <div
      v-if="currentExercise && exerciseIndex !== null"
      class="game__prompt"
      aria-live="polite"
    >
      <p class="game__counter">
        {{ exerciseIndex + 1 }} / {{ currentLevel.exercises.length }}
      </p>

      <strong v-if="isCorrectionTypingExercise" class="game__target">
        <span
          v-for="(character, index) in currentExercise?.target"
          :key="`${character}-${index}`"
          :class="{
            'game__target-character--current': index === typedCharacters.length,
          }"
        >
          {{ character.toUpperCase() }}
        </span>
      </strong>
      <strong v-else class="game__target">{{ targetLabel }}</strong>

      <p v-if="needsCorrection || incorrectCharacter" role="status">
        Сотри неверную букву. Нажми клавишу со стрелкой влево.
      </p>
    </div>

    <div v-else-if="showIntro" class="game__prompt game__intro">
      <p>Найди бугорки на А и О. Положи на них указательные пальцы.</p>
      <p>Остальные пальчики положи рядом, как на картинке.</p>

      <button
        class="game__voice-button"
        type="button"
        aria-label="Послушать подсказку о домиках"
        @click="repeatVoice"
      >
        🔊 Послушать
      </button>

      <button class="game__button" type="button" @click="startLevel">
        Начать
      </button>
    </div>

    <div v-else-if="hasLevelCompletion" class="game__prompt">
      <p class="game__completion" role="status">
        {{ completionMessage }}
      </p>

      <p v-if="lastCompletionWasFirst" class="game__reward" aria-live="polite">
        ★ Новая звезда!
      </p>

      <button
        class="game__voice-button"
        type="button"
        aria-label="Послушать поздравление"
        @click="repeatVoice"
      >
        🔊 Послушать
      </button>

      <button class="game__button" type="button" @click="startNextLevel">
        {{ hasNextLevel ? 'Следующий уровень' : 'Повторить уровень' }}
      </button>
    </div>

    <div v-else class="game__prompt game__ready">
      <p role="status">Уровень готов. Начни, когда будешь готов.</p>

      <button class="game__button" type="button" @click="startLevel">
        Начать уровень
      </button>
    </div>

    <ol
      v-if="exerciseIndex !== null"
      class="game__input"
      aria-label="Введённые буквы"
    >
      <template v-if="isCorrectionTypingExercise">
        <li
          v-for="(character, index) in currentExercise?.target"
          :key="`${character}-${index}`"
          class="game__cell"
          :class="{
            'game__cell--current': index === typedCharacters.length,
            'game__cell--incorrect':
              index === typedCharacters.length && incorrectCharacter,
          }"
          :aria-current="index === typedCharacters.length ? 'step' : undefined"
          :aria-label="
            index === typedCharacters.length && incorrectCharacter
              ? `Неверная буква ${incorrectCharacter}. Сотри её.`
              : undefined
          "
        >
          {{
            index < typedCharacters.length
              ? typedCharacters[index].toUpperCase()
              : index === typedCharacters.length && incorrectCharacter
                ? incorrectCharacter.toUpperCase()
                : ''
          }}
          <span
            v-if="index === typedCharacters.length && incorrectCharacter"
            aria-hidden="true"
          >
            ×
          </span>
        </li>
      </template>
      <template v-else>
        <li
          v-for="(_, index) in currentLevel.exercises"
          :key="index"
          class="game__cell"
          :class="{
            'game__cell--current': index === exerciseIndex,
            'game__cell--incorrect': index === exerciseIndex && needsCorrection,
          }"
          :aria-current="index === exerciseIndex ? 'step' : undefined"
          :aria-label="
            index === exerciseIndex && needsCorrection
              ? `Неверная буква ${currentExercise?.initialValue}. Сотри её.`
              : undefined
          "
        >
          {{
            (index === exerciseIndex && needsCorrection
              ? currentExercise?.initialValue
              : acceptedCharacters[index]
            )?.toUpperCase()
          }}

          <span
            v-if="index === exerciseIndex && needsCorrection"
            aria-hidden="true"
          >
            ×
          </span>
        </li>
      </template>
    </ol>

    <Keyboard
      :pressed-codes="pressedCodes"
      :target-code="targetKey?.code"
      :feedback="keyFeedback"
      :show-home-position="showHomePosition"
    />

    <div class="game__hands">
      <TypingHands
        :active-finger="activeFinger"
        :show-home-position="showHomePosition"
      />

      <p v-if="activeFinger" class="game__hint">
        {{ fingerLabels[activeFinger] }}
      </p>

      <p v-if="showReturnHint" class="game__hint" role="status">
        Верни пальчик в домик
      </p>

      <button
        v-if="exerciseIndex !== null"
        class="game__voice-button"
        type="button"
        aria-label="Повторить голосовую подсказку"
        @click="repeatVoice"
      >
        🔊 Повторить подсказку
      </button>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, onUnmounted, reactive, ref } from 'vue';
import { useEventListener, useMagicKeys } from '@vueuse/core';
import Keyboard from './components/Keyboard.vue';
import TypingHands from './components/TypingHands.vue';
import { getRussianSymbol, KEYBOARD_KEYS } from './keyboard';
import { getLevelByIndex, TYPING_COURSE } from './levels';
import { KEY_FEEDBACK_DURATION_MS } from './constants';
import { loadProgress, saveProgress } from './progress';
import {
  getTargetVoice,
  BACKSPACE_INTRO_VOICE,
  INTRO_VOICE,
  FIRST_LEVEL_COMPLETE_VOICE,
  REPEAT_LEVEL_COMPLETE_VOICE,
  TRY_AGAIN_VOICE,
  type VoiceSequence,
} from './audio';
import { useVoice } from './composables/useVoice.ts';
import type { Finger, KeyFeedback } from './types';

const fingerLabels: Record<Finger, string> = {
  leftPinky: 'Левый мизинец',
  leftRing: 'Левый безымянный',
  leftMiddle: 'Левый средний',
  leftIndex: 'Левый указательный',
  leftThumb: 'Левый большой',
  rightThumb: 'Правый большой',
  rightIndex: 'Правый указательный',
  rightMiddle: 'Правый средний',
  rightRing: 'Правый безымянный',
  rightPinky: 'Правый мизинец',
};
const pressedCodes = reactive(new Set<string>());
const storedProgress = loadProgress(TYPING_COURSE.levels);
const completedLevelIds = reactive(storedProgress.completedLevelIds);
const showFirstIntroduction = ref(completedLevelIds.size === 0);
const lastCompletedLevelIndex = computed(() =>
  TYPING_COURSE.levels.reduce(
    (lastIndex, level, index) =>
      completedLevelIds.has(level.id) ? index : lastIndex,
    -1,
  ),
);
const availableLevelCount = computed(() =>
  Math.min(lastCompletedLevelIndex.value + 2, TYPING_COURSE.levels.length),
);
const firstIncompleteLevelIndex = TYPING_COURSE.levels.findIndex(
  level => !completedLevelIds.has(level.id),
);
const initialLevelIndex =
  firstIncompleteLevelIndex === -1
    ? TYPING_COURSE.levels.length - 1
    : firstIncompleteLevelIndex;
const levelIndex = ref(initialLevelIndex);
const exerciseIndex = ref<number | null>(null);
const acceptedCharacters = ref<string[]>([]);
const typedCharacters = ref<string[]>([]);
const incorrectCharacter = ref<string>();
const keyFeedback = ref<KeyFeedback>();
const lastAcceptedKeyIsHome = ref<boolean>();
const lastCompletionWasFirst = ref(false);
const hasLevelCompletion = ref(false);
const needsCorrection = ref(false);

const voice = useVoice();

let feedbackAttempt = 0;
let feedbackTimer: number | undefined;

const currentLevel = computed(
  () => getLevelByIndex(levelIndex.value) ?? TYPING_COURSE.levels[0],
);
const hasNextLevel = computed(
  () => levelIndex.value + 1 < availableLevelCount.value,
);
const stars = computed(() => completedLevelIds.size);

let canWriteProgress = storedProgress.canWrite;
const completionMessage = computed(() =>
  lastCompletionWasFirst.value
    ? 'Уровень пройден! Ты получаешь звезду.'
    : 'Отлично! Ты снова прошёл уровень.',
);
const currentExercise = computed(() =>
  exerciseIndex.value === null
    ? undefined
    : currentLevel.value.exercises[exerciseIndex.value],
);
const isCorrectionTypingExercise = computed(
  () => currentExercise.value?.inputRule === 'correct-incorrect',
);
const currentTargetCharacter = computed(() =>
  isCorrectionTypingExercise.value
    ? currentExercise.value?.target[typedCharacters.value.length]
    : undefined,
);
const targetKey = computed(() => {
  const exercise = currentExercise.value;
  if (!exercise) return undefined;

  if (exercise.correctionTarget && !needsCorrection.value) {
    return KEYBOARD_KEYS.find(
      key => key.symbols?.ru === exercise.correctionTarget,
    );
  }

  if (incorrectCharacter.value) {
    return KEYBOARD_KEYS.find(key => key.code === 'Backspace');
  }

  if (isCorrectionTypingExercise.value) {
    return KEYBOARD_KEYS.find(
      key => key.symbols?.ru === currentTargetCharacter.value,
    );
  }

  return exercise.targetCode
    ? KEYBOARD_KEYS.find(key => key.code === exercise.targetCode)
    : KEYBOARD_KEYS.find(key => key.symbols?.ru === exercise.target);
});
const targetLabel = computed(() =>
  currentExercise.value?.correctionTarget && !needsCorrection.value
    ? currentExercise.value.correctionTarget.toUpperCase()
    : currentExercise.value?.targetCode
      ? currentExercise.value.target
      : currentExercise.value?.target.toUpperCase(),
);
const activeFinger = computed(() => targetKey.value?.fingers?.[0]);
const showHomePosition = computed(() => showIntro.value);
const showIntro = computed(
  () =>
    exerciseIndex.value === null &&
    acceptedCharacters.value.length === 0 &&
    showFirstIntroduction.value &&
    !hasLevelCompletion.value,
);
const showReturnHint = computed(() => lastAcceptedKeyIsHome.value === false);
const currentVoice = computed<VoiceSequence | undefined>(() => {
  if (showIntro.value) return INTRO_VOICE;

  if (needsCorrection.value || incorrectCharacter.value)
    return BACKSPACE_INTRO_VOICE;

  if (isCorrectionTypingExercise.value) return undefined;

  if (currentExercise.value)
    return getTargetVoice(
      currentTargetCharacter.value ??
        currentExercise.value.correctionTarget ??
        currentExercise.value.target,
    );

  if (!hasLevelCompletion.value) return undefined;

  return lastCompletionWasFirst.value
    ? FIRST_LEVEL_COMPLETE_VOICE
    : REPEAT_LEVEL_COMPLETE_VOICE;
});

useMagicKeys({ onEventFired: handleKeyboardEvent });
useEventListener(window, 'blur', () => {
  pressedCodes.clear();
  clearKeyFeedback();
});
onUnmounted(clearKeyFeedback);

function startLevel(): void {
  showFirstIntroduction.value = false;
  clearKeyFeedback();
  acceptedCharacters.value = [];
  typedCharacters.value = [];
  incorrectCharacter.value = undefined;
  lastAcceptedKeyIsHome.value = undefined;
  exerciseIndex.value = 0;
  needsCorrection.value = Boolean(currentExercise.value?.initialValue);
  lastCompletionWasFirst.value = false;
  hasLevelCompletion.value = false;
  playCurrentTarget();
}

function startNextLevel(): void {
  if (!hasNextLevel.value) {
    startLevel();
    return;
  }

  levelIndex.value += 1;
  startLevel();
}

function selectLevel(index: number): void {
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= availableLevelCount.value
  ) {
    return;
  }

  voice.stop();
  clearKeyFeedback();
  levelIndex.value = index;
  acceptedCharacters.value = [];
  typedCharacters.value = [];
  incorrectCharacter.value = undefined;
  exerciseIndex.value = null;
  needsCorrection.value = false;
  lastAcceptedKeyIsHome.value = undefined;
  lastCompletionWasFirst.value = false;
  hasLevelCompletion.value = false;
}

function handleLevelSelection(event: Event): void {
  const select = event.currentTarget;

  if (!(select instanceof HTMLSelectElement)) return;

  selectLevel(Number(select.value));
}

function handleKeyboardEvent(event: KeyboardEvent): void {
  updatePressedCodes(event);

  if (
    event.type === 'keydown' &&
    event.code === 'Enter' &&
    !event.repeat &&
    !event.isComposing &&
    !event.defaultPrevented &&
    !event.ctrlKey &&
    !event.altKey &&
    !event.metaKey
  ) {
    if (hasLevelCompletion.value) {
      startNextLevel();
      return;
    }

    if (exerciseIndex.value === null) {
      startLevel();
      return;
    }
  }

  const exercise = currentExercise.value;
  const index = exerciseIndex.value;

  if (!exercise || index === null || event.type !== 'keydown') return;
  if (event.repeat || event.isComposing || event.defaultPrevented) return;
  if (event.ctrlKey || event.altKey || event.metaKey) return;

  if (exercise.correctionTarget && needsCorrection.value) {
    if (event.code !== 'Backspace') return;

    event.preventDefault();
    needsCorrection.value = false;

    showKeyFeedback(event.code, 'correct');
    playCurrentTarget();

    return;
  }

  if (isCorrectionTypingExercise.value) {
    if (incorrectCharacter.value) {
      if (event.code !== 'Backspace') return;

      event.preventDefault();
      incorrectCharacter.value = undefined;
      showKeyFeedback(event.code, 'correct');
      playCurrentTarget();
      return;
    }

    if (event.code === 'Backspace') {
      event.preventDefault();
      return;
    }

    const character = getRussianSymbol(event.code);
    const expectedCharacter = currentTargetCharacter.value;
    if (!character || !/^[а-яё]$/.test(character) || !expectedCharacter) return;

    if (character === expectedCharacter) {
      typedCharacters.value.push(character);
      showKeyFeedback(event.code, 'correct');

      if (typedCharacters.value.length === exercise.target.length) {
        advanceExercise();
      } else {
        playCurrentTarget();
      }
    } else {
      incorrectCharacter.value = character;
      showKeyFeedback(event.code, 'incorrect');
      voice.play(BACKSPACE_INTRO_VOICE);
    }

    return;
  }

  const key = KEYBOARD_KEYS.find(candidate => candidate.code === event.code);
  const character = getRussianSymbol(event.code);
  const isCorrect = exercise.correctionTarget
    ? character === exercise.correctionTarget
    : exercise.targetCode
      ? event.code === exercise.targetCode
      : character === exercise.target;

  if ((!exercise.targetCode || exercise.correctionTarget) && !character) return;

  showKeyFeedback(event.code, isCorrect ? 'correct' : 'incorrect');

  if (isCorrect) {
    lastAcceptedKeyIsHome.value =
      exercise.targetCode && !exercise.correctionTarget
        ? undefined
        : key?.isHome === true;
    advanceExercise();
  } else {
    voice.play(TRY_AGAIN_VOICE);
  }
}

function advanceExercise(): void {
  const index = exerciseIndex.value;
  if (index === null) return;

  if (isCorrectionTypingExercise.value) {
    acceptedCharacters.value.push(typedCharacters.value.join(''));
  } else {
    acceptedCharacters.value.push(
      currentExercise.value?.correctionTarget ??
        currentExercise.value?.target ??
        '',
    );
  }

  if (index + 1 >= currentLevel.value.exercises.length) {
    exerciseIndex.value = index + 1;
    completeCurrentLevel();
    return;
  }

  exerciseIndex.value = index + 1;
  typedCharacters.value = [];
  incorrectCharacter.value = undefined;
  needsCorrection.value = Boolean(currentExercise.value?.initialValue);
  if (needsCorrection.value || isCorrectionTypingExercise.value) {
    playCurrentTarget();
  } else {
    playProgressVoice();
  }
}

function playProgressVoice(): void {
  if (exerciseIndex.value === currentLevel.value.exercises.length) {
    completeCurrentLevel();
    return;
  }

  const targetVoice = getTargetVoice(currentExercise.value?.target ?? '');
  const voiceSequence: VoiceSequence | undefined = showReturnHint.value
    ? ['returnHome', ...(targetVoice ?? [])]
    : targetVoice;

  if (voiceSequence) voice.play(voiceSequence);
}

function completeCurrentLevel(): void {
  const levelId = currentLevel.value.id;
  const isFirstCompletion = !completedLevelIds.has(levelId);

  if (isFirstCompletion) completedLevelIds.add(levelId);

  lastCompletionWasFirst.value = isFirstCompletion;
  hasLevelCompletion.value = true;

  if (
    isFirstCompletion &&
    canWriteProgress &&
    !saveProgress(completedLevelIds, TYPING_COURSE.levels)
  ) {
    canWriteProgress = false;
  }
  voice.play(
    isFirstCompletion
      ? FIRST_LEVEL_COMPLETE_VOICE
      : REPEAT_LEVEL_COMPLETE_VOICE,
  );
}

function playCurrentTarget(): void {
  if (incorrectCharacter.value) {
    voice.play(BACKSPACE_INTRO_VOICE);
    return;
  }

  if (isCorrectionTypingExercise.value) {
    voice.stop();
    return;
  }

  const targetVoice = needsCorrection.value
    ? BACKSPACE_INTRO_VOICE
    : getTargetVoice(
        currentTargetCharacter.value ??
          currentExercise.value?.correctionTarget ??
          currentExercise.value?.target ??
          '',
      );

  if (targetVoice) voice.play(targetVoice);
  else voice.stop();
}

function repeatVoice(): void {
  if (currentVoice.value) voice.play(currentVoice.value);
}

function showKeyFeedback(code: string, outcome: KeyFeedback['outcome']): void {
  clearKeyFeedback();

  if (!KEYBOARD_KEYS.some(key => key.code === code)) return;

  keyFeedback.value = { code, outcome, attempt: ++feedbackAttempt };
  feedbackTimer = window.setTimeout(clearKeyFeedback, KEY_FEEDBACK_DURATION_MS);
}

function clearKeyFeedback(): void {
  if (feedbackTimer !== undefined) {
    window.clearTimeout(feedbackTimer);

    feedbackTimer = undefined;
  }

  keyFeedback.value = undefined;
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

<style scoped lang="postcss">
.game {
  --key-height: clamp(34px, min(4.8vw, 7.2vh), 76px);
  --key-gap: clamp(2px, 0.45vw, 8px);
  --key-font-size: clamp(11px, 1.56vw, 28px);
  --hands-width: clamp(230px, min(24vw, 44vh), 480px);

  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  gap: clamp(8px, 1.4vh, 20px);
  width: min(100%, clamp(760px, 55vw, 1240px));
  min-width: 0;
  padding: clamp(8px, 1.8vh, 24px) clamp(6px, 1vw, 20px);

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }

  &__stars {
    display: flex;
    align-items: baseline;
    gap: 5px;
    justify-self: end;
    margin: 0;
    color: var(--color-text);
    font-size: clamp(18px, 1.5vw, 28px);
    font-weight: 700;
  }

  &__stars-label {
    font-size: 0.7em;
    font-weight: 500;
  }

  &__level-picker {
    display: flex;
    align-items: center;
    justify-self: start;
    gap: 8px;
    font-size: 14px;

    select {
      max-width: min(48vw, 260px);
      padding: 5px 8px;
      border: 1px solid var(--color-border);
      border-radius: 8px;
      background: #fffdf8;
      color: var(--color-text);
      font: inherit;

      &:focus-visible {
        outline: 2px solid var(--color-text);
        outline-offset: 2px;
      }
    }
  }

  &__title {
    margin: 0;
    font-size: clamp(22px, min(2vw, 3.8vh), 38px);
  }

  &__prompt {
    display: grid;
    justify-items: center;
    gap: 2px;

    p {
      margin: 0;
    }
  }

  &__completion,
  &__reward {
    margin: 0;
  }

  &__reward {
    color: #9a6a00;
    font-weight: 700;
  }

  &__counter {
    font-variant-numeric: tabular-nums;
  }

  &__intro {
    gap: 6px;
    max-width: 44ch;
    font-size: clamp(16px, min(1.4vw, 2.6vh), 25px);
  }

  &__target {
    font-size: clamp(44px, min(5.3vw, 9.5vh), 104px);
    line-height: 1.05;
  }

  &__target-character--current {
    text-decoration: underline;
    text-decoration-thickness: 3px;
    text-underline-offset: 5px;
  }

  &__button {
    padding: 8px 24px;
    border: 1px solid var(--color-text);
    border-radius: 12px;
    background: #e2f5cf;
    color: var(--color-text);
    font: inherit;
    font-size: 20px;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid var(--color-text);
      outline-offset: 3px;
    }
  }

  &__voice-button {
    padding: 4px 12px;
    border: 1px solid var(--color-border);
    border-radius: 8px;
    background: #fffdf8;
    color: var(--color-text);
    font: inherit;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid var(--color-text);
      outline-offset: 3px;
    }
  }

  &__input {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: balance;
    gap: clamp(3px, 0.45vw, 8px);
    margin: 0;
    padding: 6px;
    border: 1px solid var(--color-border);
    border-radius: 12px;
    background: #fffdf8;
    list-style: none;
  }

  &__cell {
    display: grid;
    place-items: center;
    min-height: clamp(32px, min(3.3vw, 5.8vh), 66px);
    min-width: clamp(32px, min(3.3vw, 5.8vh), 66px);
    padding: 4px;
    border: 1px solid var(--color-border);
    border-radius: 6px;
    font-size: clamp(20px, min(2vw, 3.7vh), 40px);
    font-weight: 600;

    &--current {
      outline: 2px solid var(--color-text);
      outline-offset: -2px;
    }

    &--incorrect {
      color: #9a2020;
      border: 2px solid #9a2020;
      background-color: #ffe5e5;
    }
  }

  &__hands {
    display: grid;
    justify-items: center;
    gap: 4px;
    width: min(100%, var(--hands-width));
  }

  &__hint {
    margin: 0;
  }

  @media (max-height: 760px) {
    --key-height: clamp(30px, min(4.8vw, 7vh), 52px);
    --hands-width: clamp(180px, min(24vw, 40vh), 300px);

    gap: 8px;
    padding-block: 8px;
  }
}
</style>
