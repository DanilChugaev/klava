export const VOICE_FILES = {
  intro: 'intro.wav',
  pressLetter: 'press-letter.wav',
  letterA: 'letter-a.wav',
  letterO: 'letter-o.wav',
  enter: 'enter.wav',
  backspaceIntro: 'backspace-intro.wav',
  returnHome: 'return-home.wav',
  tryAgain: 'try-again.wav',
  levelComplete: 'level-complete.wav',
} as const;

export type VoiceClip = keyof typeof VOICE_FILES;
export type VoiceSequence = readonly VoiceClip[];

export const INTRO_VOICE: VoiceSequence = ['intro'];
export const TRY_AGAIN_VOICE: VoiceSequence = ['tryAgain'];
export const BACKSPACE_INTRO_VOICE: VoiceSequence = ['backspaceIntro'];
export const LEVEL_COMPLETE_VOICE: VoiceSequence = ['levelComplete'];
export const FIRST_LEVEL_COMPLETE_VOICE: VoiceSequence = LEVEL_COMPLETE_VOICE;
export const REPEAT_LEVEL_COMPLETE_VOICE: VoiceSequence = LEVEL_COMPLETE_VOICE;

export function getTargetVoice(target: string): VoiceSequence | undefined {
  if (target === 'Enter') return ['pressLetter', 'enter'];

  const letter: VoiceClip | undefined =
    target === 'а' ? 'letterA' : target === 'о' ? 'letterO' : undefined;

  return letter ? ['pressLetter', letter] : undefined;
}

export function getVoiceUrl(clip: VoiceClip): string {
  return `${import.meta.env.BASE_URL}audio/${VOICE_FILES[clip]}`;
}
