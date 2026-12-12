export const VOICE_FILES = {
  intro: 'intro.wav',
  pressLetter: 'press-letter.wav',
  letterA: 'letter-a.wav',
  letterB: 'letter-b.wav',
  letterV: 'letter-v.wav',
  letterG: 'letter-g.wav',
  letterD: 'letter-d.wav',
  letterE: 'letter-e.wav',
  letterYo: 'letter-yo.wav',
  letterZh: 'letter-zh.wav',
  letterZ: 'letter-z.wav',
  letterI: 'letter-i.wav',
  letterY: 'letter-y.wav',
  letterK: 'letter-k.wav',
  letterL: 'letter-l.wav',
  letterM: 'letter-m.wav',
  letterN: 'letter-n.wav',
  letterO: 'letter-o.wav',
  letterP: 'letter-p.wav',
  letterR: 'letter-r.wav',
  letterS: 'letter-s.wav',
  letterT: 'letter-t.wav',
  letterU: 'letter-u.wav',
  letterF: 'letter-f.wav',
  letterKh: 'letter-kh.wav',
  letterTs: 'letter-ts.wav',
  letterCh: 'letter-ch.wav',
  letterSh: 'letter-sh.wav',
  letterShch: 'letter-shch.wav',
  letterHardSign: 'letter-hard-sign.wav',
  letterYeru: 'letter-yeru.wav',
  letterSoftSign: 'letter-soft-sign.wav',
  letterEReversed: 'letter-e-reversed.wav',
  letterYu: 'letter-yu.wav',
  letterYa: 'letter-ya.wav',
  enter: 'enter.wav',
  backspaceIntro: 'backspace-intro.wav',
  returnHome: 'return-home.wav',
  tryAgain: 'try-again.wav',
  syllablePrompt: 'syllable-prompt.wav',
  wordPrompt: 'word-prompt.wav',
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

const LETTER_VOICE_CLIPS: Readonly<Record<string, VoiceClip>> = {
  а: 'letterA',
  б: 'letterB',
  в: 'letterV',
  г: 'letterG',
  д: 'letterD',
  е: 'letterE',
  ё: 'letterYo',
  ж: 'letterZh',
  з: 'letterZ',
  и: 'letterI',
  й: 'letterY',
  к: 'letterK',
  л: 'letterL',
  м: 'letterM',
  н: 'letterN',
  о: 'letterO',
  п: 'letterP',
  р: 'letterR',
  с: 'letterS',
  т: 'letterT',
  у: 'letterU',
  ф: 'letterF',
  х: 'letterKh',
  ц: 'letterTs',
  ч: 'letterCh',
  ш: 'letterSh',
  щ: 'letterShch',
  ъ: 'letterHardSign',
  ы: 'letterYeru',
  ь: 'letterSoftSign',
  э: 'letterEReversed',
  ю: 'letterYu',
  я: 'letterYa',
};

export function getLetterVoiceId(letter: string): VoiceClip | undefined {
  return LETTER_VOICE_CLIPS[letter.toLowerCase()];
}

export function getSyllableVoiceId(syllable: string): string {
  return `syllable-${syllable.toLowerCase()}`;
}

export function getWordVoiceId(word: string): string {
  return `word-${word.toLowerCase()}`;
}

export function getTargetVoice(target: string): VoiceSequence | undefined {
  if (target === 'Enter') return ['pressLetter', 'enter'];

  const letter = getLetterVoiceId(target);

  return letter ? ['pressLetter', letter] : undefined;
}

export function getVoiceUrl(clip: VoiceClip): string {
  return `${import.meta.env.BASE_URL}audio/${VOICE_FILES[clip]}`;
}
