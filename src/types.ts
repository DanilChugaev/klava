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

export interface KeyFeedback {
  readonly code: string;
  readonly outcome: 'correct' | 'incorrect';
  readonly attempt: number;
}

export type ExerciseInputRule = 'reject-incorrect' | 'correct-incorrect';

export interface TypingExercise {
  readonly target: string;
  readonly inputRule: ExerciseInputRule;
  readonly targetCode?: string;
  readonly initialValue?: string;
  readonly correctionTarget?: string;
}

export interface TypingLevel {
  readonly id: string;
  readonly title: string;
  readonly exercises: readonly TypingExercise[];
}

export interface TypingCourse {
  readonly levels: readonly TypingLevel[];
}

export interface StoredProgress {
  readonly version: 1;
  readonly completedLevelIds: readonly string[];
}
