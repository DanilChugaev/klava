export type KeyboardRow = 'number' | 'top' | 'home' | 'bottom' | 'modifier';

export type Finger =
  | 'leftPinky'
  | 'leftRing'
  | 'leftMiddle'
  | 'leftIndex'
  | 'leftThumb'
  | 'rightThumb'
  | 'rightIndex'
  | 'rightMiddle'
  | 'rightRing'
  | 'rightPinky';

export interface KeyboardKey {
  readonly code: string;
  readonly label: string;
  readonly symbols: { readonly ru: string; readonly en: string } | null;
  readonly row: KeyboardRow;
  readonly width: number;
  readonly fingers?: readonly Finger[];
  readonly isHome?: true;
}

export type ExerciseInputRule = 'reject-incorrect';

export interface TypingExercise {
  readonly target: string;
  readonly inputRule: ExerciseInputRule;
}

export interface TypingLevel {
  readonly id: string;
  readonly title: string;
  readonly exercises: readonly TypingExercise[];
}
