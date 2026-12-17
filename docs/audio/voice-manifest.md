# Сценарий озвучки MVP

Документ фиксирует текст, смысл и идентификаторы локальных аудиозаписей Klava.
Записи должны быть короткими, спокойными и адресованными ребёнку 5–6 лет. В репликах не объясняется, каким пальцем ребёнок фактически нажал клавишу: игра только показывает рекомендуемый палец.

## Общие правила

- Одна запись содержит одну законченную реплику или одно целое слово/слог.
- Слоги и слова не собираются из названий отдельных букв.
- После пользовательского действия можно запускать голос; до первого действия браузер не должен пытаться воспроизводить звук.
- Новая реплика останавливает устаревшую. Быстрые ошибки и удержание клавиши не должны многократно повторять один и тот же звук.
- Кнопка повтора воспроизводит актуальную реплику текущего состояния.
- `ъ` произносится как «твёрдый знак», `ь` — как «мягкий знак».
- `ё` записывается отдельно и произносится как «ё», даже если уровень пока отключён в коде.

## Статические реплики

| ID                      | Событие                 | Готовность | Точный текст                                                                                                                                                          | Файл                                            |
|-------------------------|-------------------------|------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------|
| `intro`                 | знакомство              | done       | «У каждого пальчика есть свой домик. На клавишах А и О есть выступы. Найди их указательными пальцами. Остальные пальчики положи на соседние клавиши, как на картинке» | `public/audio/static/intro.wav`                 |
| `press-letter`          | буква                   | done       | «Нажми на букву.»                                                                                                                                                     | `public/audio/static/press-letter.wav`          |
| `press-backspace`       | буква                   | -          | «Нажми подсвеченную клавишу со стрелкой влево.»                                                                                                                       | `public/audio/static/press-backspace.wav`       |
| `press-enter`           | буква                   | -          | «Нажми на клавишу Enter.»                                                                                                                                             | `public/audio/static/press-enter.wav`           |
| `type-syllable`         | слог                    | -          | «Напечатай слог.»                                                                                                                                                     | `public/audio/static/syllable-prompt.wav`       |
| `type-word`             | слово                   | -          | «Напечатай слово.»                                                                                                                                                    | `public/audio/static/word-prompt.wav`           |
| `return-home`           | возврат                 | done       | «Верни пальчик в домик.»                                                                                                                                              | `public/audio/static/return-home.wav`           |
| `try-again`             | ошибка буквы            | done       | «Попробуй ещё раз. Нужная клавиша подсвечена зеленым цветом.»                                                                                                         | `public/audio/static/try-again.wav`             |
| `backspace-intro`       | знакомство с удалением  | -          | «Когда буква не та, её можно стереть.»                                                                                                                                | `public/audio/static/fix-letter.wav`            |
| `fixed-letter`          | исправлено              | -          | «Получилось! Продолжай.»                                                                                                                                              | `public/audio/static/fixed-letter.wav`          |
| `level-complete`        | прохождение уровня      | done       | «Уровень пройден! Отличено!»                                                                                                                                          | `public/audio/static/level-complete.wav`        |
| `repeat-level-complete` | повторное прохождение   | -          | «Отлично! Ты снова прошёл уровень.»                                                                                                                                   | `public/audio/static/repeat-level-complete.wav` |

## Переменные реплики

### Буквы

Для каждой буквы используется последовательность `press-letter` + запись названия буквы. В курс должны входить: `а б в г д е ё ж з и й к л м н о п р с т у ф х ц ч ш щ ъ ы ь э ю я`.

Имена файлов: `letter-a.wav`, `letter-b.wav`, `letter-v.wav`, `letter-g.wav`, `letter-d.wav`, `letter-e.wav`, `letter-yo.wav`, `letter-zh.wav`, `letter-z.wav`, `letter-i.wav`, `letter-y.wav`, `letter-k.wav`, `letter-l.wav`, `letter-m.wav`, `letter-n.wav`, `letter-o.wav`, `letter-p.wav`, `letter-r.wav`, `letter-s.wav`, `letter-t.wav`, `letter-u.wav`, `letter-f.wav`, `letter-kh.wav`, `letter-ts.wav`, `letter-ch.wav`, `letter-sh.wav`, `letter-shch.wav`, `letter-hard-sign.wav`, `letter-yeru.wav`, `letter-soft-sign.wav`, `letter-e-reversed.wav`, `letter-yu.wav`, `letter-ya.wav`.

Текст названия для `ъ` и `ь` не должен быть буквальным символом - твердый знак и мягкий знак. Для `й` используется «и краткое», для `ё` — «ё».

| ID                  | Готовность  | Точный текст   | Файл                                         |
|---------------------|-------------|----------------|----------------------------------------------|
| `letter-a`          | done        | «а»            | `public/audio/letters/letter-a.wav`          |
| `letter-b`          | -           | «б»            | `public/audio/letters/letter-b.wav`          |
| `letter-v`          | -           | «в»            | `public/audio/letters/letter-v.wav`          |
| `letter-g`          | -           | «г»            | `public/audio/letters/letter-g.wav`          |
| `letter-d`          | -           | «д»            | `public/audio/letters/letter-d.wav`          |
| `letter-e`          | -           | «е»            | `public/audio/letters/letter-e.wav`          |
| `letter-yo`         | -           | «ё»            | `public/audio/letters/letter-yo.wav`         |
| `letter-zh`         | -           | «ж»            | `public/audio/letters/letter-zh.wav`         |
| `letter-z`          | -           | «з»            | `public/audio/letters/letter-z.wav`          |
| `letter-i`          | done        | «и»            | `public/audio/letters/letter-i.wav`          |
| `letter-y`          | -           | «и краткое»    | `public/audio/letters/letter-y.wav`          |
| `letter-k`          | -           | «к»            | `public/audio/letters/letter-k.wav`          |
| `letter-l`          | -           | «л»            | `public/audio/letters/letter-l.wav`          |
| `letter-m`          | -           | «м»            | `public/audio/letters/letter-m.wav`          |
| `letter-n`          | -           | «н»            | `public/audio/letters/letter-n.wav`          |
| `letter-o`          | done        | «о»            | `public/audio/letters/letter-o.wav`          |
| `letter-p`          | -           | «п»            | `public/audio/letters/letter-p.wav`          |
| `letter-r`          | -           | «р»            | `public/audio/letters/letter-r.wav`          |
| `letter-s`          | -           | «с»            | `public/audio/letters/letter-s.wav`          |
| `letter-t`          | -           | «т»            | `public/audio/letters/letter-t.wav`          |
| `letter-u`          | -           | «у»            | `public/audio/letters/letter-u.wav`          |
| `letter-f`          | -           | «ф»            | `public/audio/letters/letter-f.wav`          |
| `letter-kh`         | -           | «х»            | `public/audio/letters/letter-kh.wav`         |
| `letter-ts`         | -           | «ц»            | `public/audio/letters/letter-ts.wav`         |
| `letter-ch`         | -           | «ч»            | `public/audio/letters/letter-ch.wav`         |
| `letter-sh`         | -           | «ш»            | `public/audio/letters/letter-sh.wav`         |
| `letter-shch`       | -           | «щ»            | `public/audio/letters/letter-shch.wav`       |
| `letter-hard-sign`  | -           | «твёрдый знак» | `public/audio/letters/letter-hard-sign.wav`  |
| `letter-yeru`       | -           | «ы»            | `public/audio/letters/letter-yeru.wav`       |
| `letter-soft-sign`  | -           | «мягкий знак»  | `public/audio/letters/letter-soft-sign.wav`  |
| `letter-e-reversed` | -           | «э»            | `public/audio/letters/letter-e-reversed.wav` |
| `letter-yu`         | -           | «ю»            | `public/audio/letters/letter-yu.wav`         |
| `letter-ya`         | -           | «я»            | `public/audio/letters/letter-ya.wav`         |

### Слоги

Каждый слог получает последовательность `type-syllable` + один целый файл `syllable-<латинская транслитерация>.wav`. Имена файлов не должны содержать русские буквы; произносимый слог зафиксирован в колонке «Точный текст». В текущем курсе 71 значение: `ма`, `па`, `со`, `лу`, `ра`, `ки`, `ми`, `му`, `ме`, `мя`, `пи`, `пу`, `пе`, `пя`, `си`, `су`, `се`, `ся`, `ли`, `ле`, `ля`, `ри`, `ру`, `ре`, `ря`, `ку`, `ке`, `тя`, `ни`, `ну`, `не`, `ня`, `ви`, `ву`, `ве`, `вя`, `би`, `бу`, `бе`, `бя`, `ди`, `ду`, `де`, `дя`, `ги`, `гу`, `ге`, `зи`, `зу`, `зе`, `жи`, `жу`, `же`, `хи`, `ху`, `хе`, `фи`, `фу`, `фе`, `ши`, `шу`, `ше`, `чи`, `чу`, `че`, `щи`, `щу`, `ще`, `ци`, `цу`, `це`.

| ID               | Готовность | Точный текст | Файл                                        |
|------------------|------------|--------------|---------------------------------------------|
| `syllable-ma`    | -          | «ма»         | `public/audio/syllables/syllable-ma.wav`    |
| `syllable-pa`    | -          | «па»         | `public/audio/syllables/syllable-pa.wav`    |
| `syllable-so`    | -          | «со»         | `public/audio/syllables/syllable-so.wav`    |
| `syllable-lu`    | -          | «лу»         | `public/audio/syllables/syllable-lu.wav`    |
| `syllable-ra`    | -          | «ра»         | `public/audio/syllables/syllable-ra.wav`    |
| `syllable-ki`    | -          | «ки»         | `public/audio/syllables/syllable-ki.wav`    |
| `syllable-mi`    | -          | «ми»         | `public/audio/syllables/syllable-mi.wav`    |
| `syllable-mu`    | -          | «му»         | `public/audio/syllables/syllable-mu.wav`    |
| `syllable-me`    | -          | «ме»         | `public/audio/syllables/syllable-me.wav`    |
| `syllable-mya`   | -          | «мя»         | `public/audio/syllables/syllable-mya.wav`   |
| `syllable-pi`    | -          | «пи»         | `public/audio/syllables/syllable-pi.wav`    |
| `syllable-pu`    | -          | «пу»         | `public/audio/syllables/syllable-pu.wav`    |
| `syllable-pe`    | -          | «пе»         | `public/audio/syllables/syllable-pe.wav`    |
| `syllable-pya`   | -          | «пя»         | `public/audio/syllables/syllable-pya.wav`   |
| `syllable-si`    | -          | «си»         | `public/audio/syllables/syllable-si.wav`    |
| `syllable-su`    | -          | «су»         | `public/audio/syllables/syllable-su.wav`    |
| `syllable-se`    | -          | «се»         | `public/audio/syllables/syllable-se.wav`    |
| `syllable-sya`   | -          | «ся»         | `public/audio/syllables/syllable-sya.wav`   |
| `syllable-li`    | -          | «ли»         | `public/audio/syllables/syllable-li.wav`    |
| `syllable-le`    | -          | «ле»         | `public/audio/syllables/syllable-le.wav`    |
| `syllable-lya`   | -          | «ля»         | `public/audio/syllables/syllable-lya.wav`   |
| `syllable-ri`    | -          | «ри»         | `public/audio/syllables/syllable-ri.wav`    |
| `syllable-ru`    | -          | «ру»         | `public/audio/syllables/syllable-ru.wav`    |
| `syllable-re`    | -          | «ре»         | `public/audio/syllables/syllable-re.wav`    |
| `syllable-rya`   | -          | «ря»         | `public/audio/syllables/syllable-rya.wav`   |
| `syllable-ku`    | -          | «ку»         | `public/audio/syllables/syllable-ku.wav`    |
| `syllable-ke`    | -          | «ке»         | `public/audio/syllables/syllable-ke.wav`    |
| `syllable-tya`   | -          | «тя»         | `public/audio/syllables/syllable-tya.wav`   |
| `syllable-ni`    | -          | «ни»         | `public/audio/syllables/syllable-ni.wav`    |
| `syllable-nu`    | -          | «ну»         | `public/audio/syllables/syllable-nu.wav`    |
| `syllable-ne`    | -          | «не»         | `public/audio/syllables/syllable-ne.wav`    |
| `syllable-nya`   | -          | «ня»         | `public/audio/syllables/syllable-nya.wav`   |
| `syllable-vi`    | -          | «ви»         | `public/audio/syllables/syllable-vi.wav`    |
| `syllable-vu`    | -          | «ву»         | `public/audio/syllables/syllable-vu.wav`    |
| `syllable-ve`    | -          | «ве»         | `public/audio/syllables/syllable-ve.wav`    |
| `syllable-vya`   | -          | «вя»         | `public/audio/syllables/syllable-vya.wav`   |
| `syllable-bi`    | -          | «би»         | `public/audio/syllables/syllable-bi.wav`    |
| `syllable-bu`    | -          | «бу»         | `public/audio/syllables/syllable-bu.wav`    |
| `syllable-be`    | -          | «бе»         | `public/audio/syllables/syllable-be.wav`    |
| `syllable-bya`   | -          | «бя»         | `public/audio/syllables/syllable-bya.wav`   |
| `syllable-di`    | -          | «ди»         | `public/audio/syllables/syllable-di.wav`    |
| `syllable-du`    | -          | «ду»         | `public/audio/syllables/syllable-du.wav`    |
| `syllable-de`    | -          | «де»         | `public/audio/syllables/syllable-de.wav`    |
| `syllable-dya`   | -          | «дя»         | `public/audio/syllables/syllable-dya.wav`   |
| `syllable-gi`    | -          | «ги»         | `public/audio/syllables/syllable-gi.wav`    |
| `syllable-gu`    | -          | «гу»         | `public/audio/syllables/syllable-gu.wav`    |
| `syllable-ge`    | -          | «ге»         | `public/audio/syllables/syllable-ge.wav`    |
| `syllable-zi`    | -          | «зи»         | `public/audio/syllables/syllable-zi.wav`    |
| `syllable-zu`    | -          | «зу»         | `public/audio/syllables/syllable-zu.wav`    |
| `syllable-ze`    | -          | «зе»         | `public/audio/syllables/syllable-ze.wav`    |
| `syllable-zhi`   | -          | «жи»         | `public/audio/syllables/syllable-zhi.wav`   |
| `syllable-zhu`   | -          | «жу»         | `public/audio/syllables/syllable-zhu.wav`   |
| `syllable-zhe`   | -          | «же»         | `public/audio/syllables/syllable-zhe.wav`   |
| `syllable-khi`   | -          | «хи»         | `public/audio/syllables/syllable-khi.wav`   |
| `syllable-khu`   | -          | «ху»         | `public/audio/syllables/syllable-khu.wav`   |
| `syllable-khe`   | -          | «хе»         | `public/audio/syllables/syllable-khe.wav`   |
| `syllable-fi`    | -          | «фи»         | `public/audio/syllables/syllable-fi.wav`    |
| `syllable-fu`    | -          | «фу»         | `public/audio/syllables/syllable-fu.wav`    |
| `syllable-fe`    | -          | «фе»         | `public/audio/syllables/syllable-fe.wav`    |
| `syllable-shi`   | -          | «ши»         | `public/audio/syllables/syllable-shi.wav`   |
| `syllable-shu`   | -          | «шу»         | `public/audio/syllables/syllable-shu.wav`   |
| `syllable-she`   | -          | «ше»         | `public/audio/syllables/syllable-she.wav`   |
| `syllable-chi`   | -          | «чи»         | `public/audio/syllables/syllable-chi.wav`   |
| `syllable-chu`   | -          | «чу»         | `public/audio/syllables/syllable-chu.wav`   |
| `syllable-che`   | -          | «че»         | `public/audio/syllables/syllable-che.wav`   |
| `syllable-shchi` | -          | «щи»         | `public/audio/syllables/syllable-shchi.wav` |
| `syllable-shchu` | -          | «щу»         | `public/audio/syllables/syllable-shchu.wav` |
| `syllable-shche` | -          | «ще»         | `public/audio/syllables/syllable-shche.wav` |
| `syllable-tsi`   | -          | «ци»         | `public/audio/syllables/syllable-tsi.wav`   |
| `syllable-tsu`   | -          | «цу»         | `public/audio/syllables/syllable-tsu.wav`   |
| `syllable-tse`   | -          | «це»         | `public/audio/syllables/syllable-tse.wav`   |


### Слова

Каждое слово получает последовательность `type-word` + один целый файл `word-<перевод на английский>.wav`. Имена файлов не должны содержать русские буквы; произносимое слово зафиксировано в колонке «Точный текст». Список слов: `кот`, `дом`, `сок`, `сыр`, `мак`, `жук`, `мяч`, `чай`, `шар`, `кит`, `мама`, `папа`, `окно`, `вода`, `луна`, `рыба`, `лиса`, `коза`, `сова`, `жаба`, `стол`, `заяц`, `мишка`, `кукла`, `шапка`, `лодка`, `трава`, `крыша`, `песня`, `озеро`.

| ID             | Готовность | Точный текст | Файл                                  |
|----------------|------------|--------------|---------------------------------------|
| `word-cat`     | -          | «кот»        | `public/audio/words/word-cat.wav`     |
| `word-house`   | -          | «дом»        | `public/audio/words/word-house.wav`   |
| `word-juice`   | -          | «сок»        | `public/audio/words/word-juice.wav`   |
| `word-cheese`  | -          | «сыр»        | `public/audio/words/word-cheese.wav`  |
| `word-poppy`   | -          | «мак»        | `public/audio/words/word-poppy.wav`   |
| `word-beetle`  | -          | «жук»        | `public/audio/words/word-beetle.wav`  |
| `word-ball`    | -          | «мяч»        | `public/audio/words/word-ball.wav`    |
| `word-tea`     | -          | «чай»        | `public/audio/words/word-tea.wav`     |
| `word-balloon` | -          | «шар»        | `public/audio/words/word-balloon.wav` |
| `word-whale`   | -          | «кит»        | `public/audio/words/word-whale.wav`   |
| `word-mom`     | -          | «мама»       | `public/audio/words/word-mom.wav`     |
| `word-dad`     | -          | «папа»       | `public/audio/words/word-dad.wav`     |
| `word-window`  | -          | «окно»       | `public/audio/words/word-window.wav`  |
| `word-water`   | -          | «вода»       | `public/audio/words/word-water.wav`   |
| `word-moon`    | -          | «луна»       | `public/audio/words/word-moon.wav`    |
| `word-fish`    | -          | «рыба»       | `public/audio/words/word-fish.wav`    |
| `word-fox`     | -          | «лиса»       | `public/audio/words/word-fox.wav`     |
| `word-goat`    | -          | «коза»       | `public/audio/words/word-goat.wav`    |
| `word-owl`     | -          | «сова»       | `public/audio/words/word-owl.wav`     |
| `word-toad`    | -          | «жаба»       | `public/audio/words/word-toad.wav`    |
| `word-table`   | -          | «стол»       | `public/audio/words/word-table.wav`   |
| `word-hare`    | -          | «заяц»       | `public/audio/words/word-hare.wav`    |
| `word-bear`    | -          | «мишка»      | `public/audio/words/word-bear.wav`    |
| `word-doll`    | -          | «кукла»      | `public/audio/words/word-doll.wav`    |
| `word-hat`     | -          | «шапка»      | `public/audio/words/word-hat.wav`     |
| `word-boat`    | -          | «лодка»      | `public/audio/words/word-boat.wav`    |
| `word-grass`   | -          | «трава»      | `public/audio/words/word-grass.wav`   |
| `word-roof`    | -          | «крыша»      | `public/audio/words/word-roof.wav`    |
| `word-song`    | -          | «песня»      | `public/audio/words/word-song.wav`    |
| `word-lake`    | -          | «озеро»      | `public/audio/words/word-lake.wav`    |