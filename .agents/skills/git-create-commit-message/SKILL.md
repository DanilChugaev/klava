---
name: git-create-commit-message
author: https://github.com/DanilChugaev
description: Генерирует multi-line команду git commit по выводу git diff и списку новых (untracked) файлов. После git diff обязательно проверяет untracked-файлы. Сообщение только на английском, структура Conventional Commits, глаголы в прошедшем времени. Используются реальные переносы строк внутри двойных кавычек. Итоговый вывод — только один bash-блок.
---

# Git Create Commit Message

## Назначение
Скилл анализирует изменения в Git, включая новые (untracked) файлы, и генерирует готовую команду коммита.

Инструкции скилла написаны на русском, но итоговое сообщение коммита должно быть только на английском.

## Обязательная первая команда
Первой командой агент обязан выполнить ровно:

```bash
git diff
```

Запрещено первой командой выполнять любые другие варианты:

```text
git diff --staged
git diff --cached
git diff HEAD
git diff HEAD~1
git diff --name-only
git status
git log
git show
```

Сначала всегда:

```bash
git diff
```

После этого обязательно проверь наличие новых (untracked) файлов — см. раздел «Обязательная проверка untracked-файлов».

И только потом анализ изменений.

## Разрешённый fallback
Если вывод `git diff` полностью пуст, разрешается один раз выполнить:

```bash
git diff --cached
```

Это нужно только для случая, когда изменения уже находятся в staged-области.

После `git diff --cached` агент обязан проверить наличие новых (untracked) файлов.

Если и `git diff`, и `git diff --cached`, и список untracked-файлов пусты, выведи:

```bash
echo "No changes to commit."
```

Если fallback для staged-изменений не нужен, этот блок можно удалить.

## Обязательная проверка untracked-файлов
`git diff` показывает только изменения отслеживаемых файлов. Новые (untracked) файлы в нём не видны, а команда `git add .` всё равно добавит их в коммит. Поэтому после `git diff` (и после `git diff --cached`, если этот fallback запускался) агент обязан один раз выполнить:

```bash
git ls-files --others --exclude-standard
```

Правила:

1. Запускай эту команду только после `git diff`.
2. Если список не пуст, обязательно отрази новые файлы в сообщении коммита.
3. Если `git diff` и `git diff --cached` пусты, а untracked-файлы есть, сгенерируй сообщение только по untracked-файлам.
4. Для сообщения про только untracked-файлы выбирай `type` по характеру файлов: код — `feat`, тесты — `test`, документация — `docs`, конфиги — `build` или `chore`.
5. Не выдумывай содержимое untracked-файлов: опирайся только на их имена и расположение.
6. Если untracked-файлов много, группируй детали по каталогам, а не по отдельным файлам.

## Формат commit message
Используй структуру, близкую к Conventional Commits.

Структура сообщения:

```text
<type>: <past tense summary>

- <detail>
- <detail>
```

Пример сообщения:

```text
feat: added user auth

- added login form
- added session storage
```

## Правила заголовка
1. Язык заголовка: только английский.
2. Формат:

   ```text
   <type>: <past tense summary>
   ```

3. Длина заголовка: строго не более 50 символов.
4. Используй глаголы в прошедшем времени:

   ```text
   added
   fixed
   updated
   removed
   refactored
   optimized
   configured
   implemented
   resolved
   migrated
   cleaned
   simplified
   improved
   moved
   renamed
   restored
   ```

5. Не используй imperative mood:

   ```text
   add
   fix
   update
   remove
   ```

   В этом скилле используется прошедшее время.

6. Не ставь точку в конце заголовка.

## Правила тела

1. Каждая строка тела (каждая деталь `- <detail>`) — не более 50 символов.
2. Если деталь не помещается в 50 символов — сократи её или разбей на две строки.
7. Не используй русские слова.
8. Не добавляй scope, если это не критично.

## Разрешённые type
Используй только один из этих типов:

```text
feat
fix
docs
style
refactor
perf
test
build
ci
chore
revert
```

Краткое значение:

- `feat`: новая функциональность.
- `fix`: исправление ошибки.
- `docs`: документация, README, инструкции.
- `style`: форматирование, пробелы, точки с запятой, без изменения логики.
- `refactor`: изменение кода без изменения внешнего поведения.
- `perf`: улучшение производительности.
- `test`: добавление или правка тестов.
- `build`: сборка, зависимости, lock-файлы, конфигурация сборки.
- `ci`: CI/CD конфигурация.
- `chore`: технические изменения, не попадающие в другие категории.
- `revert`: откат изменений.

## Правила тела коммита
1. Тело должно быть отделено от заголовка одной пустой строкой.
2. Тело должно быть не длиннее 50 символов.
3. Каждая строка тела должна начинаться с:

   ```text
   - 
   ```

4. Каждая строка тела должна быть на английском.
5. Не выдумывай детали, которых нет в diff или в списке untracked-файлов.
6. Если деталей недостаточно, используй одну короткую и правдивую строку.
7. Глаголы в теле тоже желательно использовать в прошедшем времени.

## Формат итоговой команды
Используй реальные переносы строк внутри двойных кавычек.

Шаблон:

```bash
git add . && git commit -m "<type>: <past tense summary>

- <detail>
- <detail>"
```

Требования:

1. Сообщение начинается на той же строке, где находится `git commit -m "`.
2. После заголовка должна быть одна пустая строка.
3. Затем идут bullet-детали.
4. Закрывающая двойная кавычка ставится сразу после последней строки сообщения.
5. Не используй `\n`.
6. Не используй heredoc.
7. Не добавляй пояснения вне bash-блока.

## Примеры
Пример для новой функциональности:

```bash
git add . && git commit -m "feat: added user auth

- added login form
- added session storage
- moved feature to new folder"
```

Пример для исправления:

```bash
git add . && git commit -m "fix: resolved type mismatch

- updated schema validation
- removed unused imports"
```

Пример для документации:

```bash
git add . && git commit -m "docs: updated setup guide

- added local run steps"
```

Пример для рефакторинга:

```bash
git add . && git commit -m "refactor: simplified api client

- removed duplicate requests"
```

Пример для зависимостей:

```bash
git add . && git commit -m "build: updated dependencies

- updated lock file"
```

Пример для тестов:

```bash
git add . && git commit -m "test: added login tests

- covered auth edge cases"
```

Пример для только новых файлов (diff и staged пусты):

```bash
git add . && git commit -m "feat: added onboarding

- added onboarding screens
- added onboarding config"
```

## Экранирование и спецсимволы
1. Избегай двойных кавычек внутри сообщения коммита.
2. Избегай символов `$`, `` ` ``, `\`, если они не нужны.
3. Если двойная кавычка неизбежна, экранируй её как `\"`.
4. Если можно переформулировать сообщение без специальных символов — переформулируй.

Пример без желательных кавычек:

```bash
git add . && git commit -m "fix: resolved profile bug

- updated profile mapping"
```

## Пустой diff
Выводи «No changes to commit» только когда `git diff`, `git diff --cached` и `git ls-files --others --exclude-standard` все пусты:

```bash
echo "No changes to commit."
```

## Конфликты
Если в diff видны conflict markers, например:

```text
<<<<<<<
=======
>>>>>>>
```

выведи:

```bash
echo "Resolve merge conflicts before commit."
```

## Большой diff
Если diff очень большой:

1. Не запускай дополнительные git-команды, кроме обязательной `git ls-files --others --exclude-standard`, если она ещё не выполнялась.

## Алгоритм работы
1. Выполни:

   ```bash
   git diff
   ```

2. Если вывод полностью пуст, выполни:

   ```bash
   git diff --cached
   ```

3. Обязательный шаг: выполни:

   ```bash
   git ls-files --others --exclude-standard
   ```

   Это нужно, чтобы не пропустить новые (untracked) файлы, которые попадут в коммит через `git add .`.

4. Если `git diff`, `git diff --cached` и список untracked-файлов все пусты, верни:

   ```bash
   echo "No changes to commit."
   ```

5. Если `git diff` и `git diff --cached` пусты, но есть untracked-файлы, сформируй сообщение только по ним.
6. Если изменения есть, определи одно главное изменение.
7. Выбери один подходящий `type`.
8. Сформируй короткий английский заголовок с глаголом в прошедшем времени.
9. Собери сообщение с реальными переносами строк:
    - заголовок;
    - пустая строка;
    - все важные детали, включая добавленные untracked-файлы или каталоги;
10. Оберни сообщение в двойные кавычки.
11. Выведи итог только одним bash-блоком.

## Запрещено
Запрещено первой командой выполнять:

```bash
git diff --cached
git diff --staged
git diff HEAD
git status
git log
git ls-files --others --exclude-standard
```

Запрещено выводить объяснения до или после bash-блока.

Запрещено генерировать сообщение коммита на русском.

Запрещено использовать imperative mood в заголовке.

Запрещено выдумывать изменения, которых нет в diff, в staged-области или в списке untracked-файлов.

Запрещено использовать heredoc.

Запрещено использовать `\n` внутри сообщения, если задача — использовать реальные переносы строк.