```
Як типізувати пропси в styled-components?
```

У **React + TypeScript + styled-components** типізація пропсів робиться
**просто**, але є кілька **правильних патернів**, які варто знати. Нижче —
**чітка шпаргалка від бази до best practices**.

---

## 1️⃣ БАЗОВА типізація пропсів

```ts
import styled from "styled-components";

interface ButtonProps {
  primary?: boolean;
}

export const Button = styled.button<ButtonProps>`
  background: ${({ primary }) => (primary ? "blue" : "gray")};
`;
```

```tsx
<Button primary />
```

✔ TypeScript підкаже `primary` ✔ працює з автодоповненням

---

## 2️⃣ ❗ Використовуй **transient props** (`$`)

Щоб пропси **не потрапляли в DOM**:

```ts
interface ButtonProps {
  $primary?: boolean;
}

export const Button = styled.button<ButtonProps>`
  background: ${({ $primary }) => ($primary ? "blue" : "gray")};
`;
```

```tsx
<Button $primary />
```

🔥 **best practice**

---

## 3️⃣ Union-типи (варіанти / модифікатори)

```ts
interface TitleProps {
  $size?: "sm" | "md" | "lg";
}

export const Title = styled.h1<TitleProps>`
  font-size: ${({ $size }) =>
    $size === "lg" ? "32px" : $size === "sm" ? "16px" : "24px"};
`;
```

```tsx
<Title $size='lg' />
```

✔ автодоповнення ✔ неможливі неправильні значення

---

## 4️⃣ Props + HTML-атрибути

```ts
interface InputProps {
  $hasError?: boolean;
}

export const Input = styled.input<InputProps>`
  border-color: ${({ $hasError }) => ($hasError ? "red" : "gray")};
`;
```

```tsx
<Input type='text' $hasError />
```

✔ `type`, `value`, `onChange` — працюють автоматично

---

## 5️⃣ Типізація `children`

```ts
import { PropsWithChildren } from "react";

type CardProps = PropsWithChildren<{
  $variant?: "primary" | "secondary";
}>;

export const Card = styled.div<CardProps>`
  background: ${({ $variant }) =>
    $variant === "primary" ? "#fff" : "#f5f5f5"};
`;
```

---

## 6️⃣ Типізація `theme` (ДУЖЕ ВАЖЛИВО)

### 1. Створи тему

```ts
// theme.ts
export const theme = {
  colors: {
    primary: "#000",
    secondary: "#666",
  },
};
```

### 2. Типізуй тему

```ts
// styled.d.ts
import "styled-components";
import { theme } from "./theme";

type Theme = typeof theme;

declare module "styled-components" {
  export interface DefaultTheme extends Theme {}
}
```

### 3. Використання

```ts
export const Text = styled.p`
  color: ${({ theme }) => theme.colors.primary};
`;
```

---

## 7️⃣ Поліморфні компоненти (`as`)

```ts
export const Text = styled.p`
  font-size: 16px;
`;
```

```tsx
<Text as='span' />
```

✔ типізація працює автоматично

---

## 8️⃣ ❌ Погані патерни

```ts
styled.div<any>`...` ❌
```

```ts
interface Props {
  variant?: string;
} ❌
```

```ts
styled.div<{ size: string }>` ❌
```

---

## 🏆 РЕКОМЕНДОВАНИЙ ШАБЛОН

```ts
interface Props {
  $variant?: "primary" | "secondary";
  $size?: "sm" | "md" | "lg";
}

export const Component = styled.div<Props>`
  /* styles */
`;
```

---

## 🧠 ПІДСУМОК

| Питання          | Рішення             |
| ---------------- | ------------------- |
| Типізувати props | `styled.div<Props>` |
| Не пускати в DOM | `$props`            |
| Варіанти         | union types         |
| Theme            | `DefaultTheme`      |
| DevTools         | `displayName`       |

---

## 🚀 Якщо хочеш — можу:

- зробити **variant helper (як у Stitches)**
- показати **compound components**
- налаштувати **ESLint правила**
- показати **міграцію з CSS Modules**
- показати **типобезпечний дизайн-сет**

Просто скажи 👍
