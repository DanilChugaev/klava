import type { TypingCourse, TypingExercise, TypingLevel } from './types';

const letter = (target: string): TypingExercise => ({
  target,
  inputRule: 'reject-incorrect',
});

const syllable = (target: string): TypingExercise => ({
  target,
  inputRule: 'correct-incorrect',
});

const word = (target: string): TypingExercise => ({
  target,
  inputRule: 'correct-incorrect',
});

export const FIRST_LEVEL: TypingLevel = {
  id: 'ru-home-a-o',
  title: 'А и О',
  exercises: [
    { target: 'а', inputRule: 'reject-incorrect' },
    { target: 'а', inputRule: 'reject-incorrect' },
    { target: 'о', inputRule: 'reject-incorrect' },
    { target: 'о', inputRule: 'reject-incorrect' },
    { target: 'а', inputRule: 'reject-incorrect' },
    { target: 'о', inputRule: 'reject-incorrect' },
    { target: 'а', inputRule: 'reject-incorrect' },
    { target: 'о', inputRule: 'reject-incorrect' },
  ],
};

export const ENTER_LEVEL: TypingLevel = {
  id: 'enter',
  title: 'Клавиша Enter',
  exercises: [
    { target: 'Enter', targetCode: 'Enter', inputRule: 'reject-incorrect' },
  ],
};

export const TYPING_COURSE: TypingCourse = {
  levels: [
    ENTER_LEVEL,
    FIRST_LEVEL,
    {
      id: 'ru-home-v-l',
      title: 'В и Л',
      exercises: [
        letter('в'),
        letter('в'),
        letter('л'),
        letter('л'),
        letter('в'),
        letter('л'),
      ],
    },
    {
      id: 'ru-home-y-d',
      title: 'Ы и Д',
      exercises: [
        letter('ы'),
        letter('ы'),
        letter('д'),
        letter('д'),
        letter('ы'),
        letter('д'),
      ],
    },
    {
      id: 'ru-home-f-zh',
      title: 'Ф и Ж',
      exercises: [
        letter('ф'),
        letter('ф'),
        letter('ж'),
        letter('ж'),
        letter('ф'),
        letter('ж'),
      ],
    },
    {
      id: 'ru-home-repeat',
      title: 'Домики',
      exercises: ['а', 'о', 'ы', 'в', 'л', 'д', 'ж', 'ф', 'п', 'р', 'э'].map(
        letter,
      ),
    },
    {
      id: 'ru-top-left',
      title: 'Верхний ряд: левая рука',
      exercises: ['й', 'ц', 'у', 'к', 'е', 'й', 'ц', 'у', 'к', 'е'].map(letter),
    },
    {
      id: 'ru-top-right',
      title: 'Верхний ряд: правая рука',
      exercises: [
        'н',
        'г',
        'ш',
        'щ',
        'з',
        'х',
        'ъ',
        'н',
        'г',
        'ш',
        'щ',
        'з',
        'х',
        'ъ',
      ].map(letter),
    },
    {
      id: 'ru-bottom-left',
      title: 'Нижний ряд: левая рука',
      exercises: ['я', 'ч', 'с', 'м', 'и', 'я', 'ч', 'с', 'м', 'и'].map(letter),
    },
    {
      id: 'ru-bottom-right',
      title: 'Нижний ряд: правая рука',
      exercises: ['т', 'ь', 'б', 'ю', 'т', 'ь', 'б', 'ю'].map(letter),
    },
    // {
    //   id: 'ru-yo',
    //   title: 'Буква Ё',
    //   exercises: ['ё', 'ё', 'ё', 'ё'].map(letter),
    // },
    {
      id: 'ru-mixed-review',
      title: 'Повторяем все буквы',
      exercises: [
        'а',
        'й',
        'м',
        'о',
        'ц',
        'ь',
        'ы',
        'у',
        'б',
        'в',
        'к',
        'ю',
        'л',
        'е',
        'я',
        'д',
        'н',
        'ч',
        'ж',
        'г',
        'с',
        'ф',
        'ш',
        'и',
        'п',
        'щ',
        'т',
        'р',
        'з',
        'э',
        // 'ё',
        'х',
        'ъ',
      ].map(letter),
    },
    {
      id: 'ru-backspace',
      title: 'Клавиша Backspace',
      exercises: [
        {
          target: 'Backspace',
          targetCode: 'Backspace',
          inputRule: 'reject-incorrect',
          initialValue: 'о',
          correctionTarget: 'а',
        },
      ],
    },
    {
      id: 'ru-syllables-1',
      title: 'Слоги 1',
      exercises: ['ма', 'па', 'со'].map(syllable),
    },
    {
      id: 'ru-syllables-2',
      title: 'Слоги 2',
      exercises: ['лу', 'ра', 'ки'].map(syllable),
    },
    {
      id: 'ru-syllables-3',
      title: 'Слоги 3',
      exercises: ['ми', 'му', 'ме', 'мя'].map(syllable),
    },
    {
      id: 'ru-syllables-4',
      title: 'Слоги 4',
      exercises: ['пи', 'пу', 'пе', 'пя'].map(syllable),
    },
    {
      id: 'ru-syllables-5',
      title: 'Слоги 5',
      exercises: ['си', 'су', 'се', 'ся'].map(syllable),
    },
    {
      id: 'ru-syllables-6',
      title: 'Слоги 6',
      exercises: ['ли', 'ле', 'ля', 'ри'].map(syllable),
    },
    {
      id: 'ru-syllables-7',
      title: 'Слоги 7',
      exercises: ['ру', 'ре', 'ря', 'ку'].map(syllable),
    },
    {
      id: 'ru-syllables-8',
      title: 'Слоги 8',
      exercises: ['ке', 'тя', 'ни', 'ну'].map(syllable),
    },
    {
      id: 'ru-syllables-9',
      title: 'Слоги 9',
      exercises: ['не', 'ня', 'ви', 'ву'].map(syllable),
    },
    {
      id: 'ru-syllables-10',
      title: 'Слоги 10',
      exercises: ['ве', 'вя', 'би', 'бу'].map(syllable),
    },
    {
      id: 'ru-syllables-11',
      title: 'Слоги 11',
      exercises: ['бе', 'бя', 'ди', 'ду'].map(syllable),
    },
    {
      id: 'ru-syllables-12',
      title: 'Слоги 12',
      exercises: ['де', 'дя', 'ги', 'гу'].map(syllable),
    },
    {
      id: 'ru-syllables-13',
      title: 'Слоги 13',
      exercises: ['ге', 'зи', 'зу', 'зе'].map(syllable),
    },
    {
      id: 'ru-syllables-14',
      title: 'Слоги 14',
      exercises: ['жи', 'жу', 'же', 'хи'].map(syllable),
    },
    {
      id: 'ru-syllables-15',
      title: 'Слоги 15',
      exercises: ['ху', 'хе', 'фи', 'фу'].map(syllable),
    },
    {
      id: 'ru-syllables-16',
      title: 'Слоги 16',
      exercises: ['фе', 'ши', 'шу', 'ше'].map(syllable),
    },
    {
      id: 'ru-syllables-17',
      title: 'Слоги 17',
      exercises: ['чи', 'чу', 'че', 'щи'].map(syllable),
    },
    {
      id: 'ru-syllables-18',
      title: 'Слоги 18',
      exercises: ['щу', 'ще', 'ци', 'цу'].map(syllable),
    },
    {
      id: 'ru-syllables-19',
      title: 'Слоги 19',
      exercises: ['це'].map(syllable),
    },
    {
      id: 'ru-words-1',
      title: 'Слова 1',
      exercises: ['кот', 'дом', 'сок'].map(word),
    },
    {
      id: 'ru-words-2',
      title: 'Слова 2',
      exercises: ['сыр', 'мак', 'жук'].map(word),
    },
    {
      id: 'ru-words-3',
      title: 'Слова 3',
      exercises: ['мяч', 'чай', 'шар'].map(word),
    },
    {
      id: 'ru-words-4',
      title: 'Слова 4',
      exercises: ['кит', 'мама', 'папа'].map(word),
    },
    {
      id: 'ru-words-5',
      title: 'Слова 5',
      exercises: ['окно', 'вода', 'луна'].map(word),
    },
    {
      id: 'ru-words-6',
      title: 'Слова 6',
      exercises: ['рыба', 'лиса', 'коза'].map(word),
    },
    {
      id: 'ru-words-7',
      title: 'Слова 7',
      exercises: ['сова', 'жаба', 'стол'].map(word),
    },
    {
      id: 'ru-words-8',
      title: 'Слова 8',
      exercises: ['заяц', 'мишка', 'кукла'].map(word),
    },
    {
      id: 'ru-words-9',
      title: 'Слова 9',
      exercises: ['шапка', 'лодка', 'трава'].map(word),
    },
    {
      id: 'ru-words-10',
      title: 'Слова 10',
      exercises: ['крыша', 'песня', 'озеро'].map(word),
    },
  ],
};

export function getLevelByIndex(index: number): TypingLevel | undefined {
  return TYPING_COURSE.levels[index];
}
