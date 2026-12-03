# Именование

- Vue-компоненты и файлы компонентов — PascalCase: `Keyboard.vue`, `TypingHands.vue`.
- Функции и переменные — camelCase; константы фиксированных значений — UPPER_SNAKE_CASE, как `KEYBOARD_KEYS`.
- Типы и интерфейсы — PascalCase: `Finger`, `KeyFeedback`.
- Composable называй `useXxx`; имя должно отражать назначение.
- Имена модулей выбирай понятными и согласованными с соседними: например, `keyboard.ts`, `levels.ts`, `types.ts`.
- CSS-классы называй по назначению; в компонентах используй принятый BEM-подобный стиль: `keyboard__line`, `game__cell--current`.
- Не вводи обязательные префиксы компонентов или токенов без отдельной потребности.

См. `file-structure.md` и `styling.md`.
