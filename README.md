# Muse

Приложение для iPhone на Expo, React Native и TypeScript.

## Запуск

В корне проекта выполни `npx @expo/agent-cli dev --ios`, чтобы открыть приложение в симуляторе iPhone.

## Структура

- `src/app/_layout.tsx` — корневая навигация Expo Router.
- `src/app/(tabs)/_layout.tsx` — нижняя панель iPhone с нативными вкладками.
- `src/app/(tabs)/index.tsx` — стартовая вкладка «Календарь» по маршруту `/`.
- Остальные вкладки открываются по маршрутам `/ideas`, `/projects`, `/archive` и `/builder`.
- `src/modules/auth/pages/welcome-page.tsx` — приветственный экран по маршруту `/welcome`.
- `src/modules/auth/pages/sign-in-page.tsx` — экран входа по маршруту `/sign-in`.
- `src/modules/auth/pages/sign-up-page.tsx` — экран регистрации по маршруту `/sign-up`.
- `src/modules/auth/pages/verify-email-page.tsx` — экран подтверждения почты по маршруту `/verify-email`.
- `src/modules/auth/components/auth-form-layout.tsx` — общая разметка экранов авторизации.
- `src/modules/auth/components/welcome-preview.tsx` — декоративные карточки приветственного экрана.
- `src/constants/theme.ts` — палитра `Colors`, градиенты `Gradients`, скругления `Radii` и типографика `Typography`.
- `src/shared/ui` — общие компоненты интерфейса.

## Текст

```tsx
import { AppText } from '@/shared/ui';

export function CalendarHeader() {
  return (
    <>
      <AppText variant="screenTitle">Календарь</AppText>
      <AppText>Добавить в календарь</AppText>
      <AppText variant="caption" color="error">Не удалось сохранить</AppText>
    </>
  );
}
```

Варианты текста — `largeTitle`, `screenTitle`, `sectionTitle`, `cardTitle`, `button`, `body` (по умолчанию), `input`, `secondary` и `caption`.
Свойство `color` принимает имя из `Colors`. Компонент поддерживает свойства React Native `Text`, включая `style`, `numberOfLines` и `selectable`.

## Кнопка

```tsx
import { Button } from '@/shared/ui';

export function SaveButton({ saving, onSave }: { saving: boolean; onSave: () => void }) {
  return (
    <Button variant={saving ? 'loading' : 'default'} onPress={onSave}>
      {saving ? 'Сохранение' : 'Сохранить'}
    </Button>
  );
}
```

По умолчанию кнопка использует `default`. При нажатии и фокусе она автоматически меняет вид.
Для предпросмотра можно явно передать `variant="pressed"` или `variant="focused"`.
Вариант `selected` добавляет галочку, `error` задаёт красный фон, `black` — чёрный, `white` — белый.
В `startIcon` можно передать иконку слева от текста.
Свойство `disabled` и варианты `disabled` и `loading` блокируют нажатия. Текст задаётся между тегами кнопки.

## Поля ввода

```tsx
import { useState } from 'react';
import { Input } from '@/shared/ui';

export function TaskFields() {
  const [query, setQuery] = useState('');

  return (
    <>
      <Input label="Название задачи" placeholder="Название" />
      <Input variant="description" label="Описание" placeholder="Добавьте описание" />
      <Input
        variant="search"
        label="Поиск"
        placeholder="Поиск в Muse"
        value={query}
        onChangeText={setQuery}
      />
    </>
  );
}
```

Вариант по умолчанию — `text`. Свойство `label` необязательно.
По умолчанию подпись расположена над полем. С `labelPosition="inside"` она остаётся внутри поля над введённым текстом.
Вариант `password` скрывает ввод и добавляет кнопку показа пароля. Для обычного поля можно передать иконку справа через `endIcon`.

```tsx
<Input variant="password" label="Пароль" labelPosition="inside" autoComplete="current-password" />
```

Можно передать начальное значение через `defaultValue` или управлять текстом через `value` и `onChangeText`.
Крестик в поиске очищает текст и вызывает `onChangeText('')`.
Свойство `error` принимает текст ошибки под полем. `disabled` и `loading` блокируют ввод, а `loading` также показывает индикатор.
Для стилей обёртки используй `containerStyle`, для самого `TextInput` — `style`.
