```
Я маю на увазі, щоб при css для компонента PageTitle

.title { margin-top: 0; text-align: center; text-transform: uppercase; }

в результаті я отримав html в браузері як наприклад

<div class="PageTitle">
    <h1 class="PageTitle__title">Назва сторінки</h1>
</div>

Тобто структурно класи мають формуватися у вигляді {назва компонента}\_\_{назва
класу}
```

Тепер зрозуміло 👍 Ти хочеш **автоматично** отримувати BEM-класи **на основі
назви компонента**, навіть якщо в CSS написано просто `.title`.

### ❗ Важливий факт (одразу чесно)

👉 **CSS Modules у Vite не вміють самі перетворювати `.title` →
`PageTitle__title`** 👉 Але це **МОЖНА зробити через конфігурацію
`generateScopedName`**

І це **єдиний правильний шлях**, без костилів у JSX.

---

## ✅ РІШЕННЯ: `generateScopedName` у Vite

### 🎯 Мета

```css
/* PageTitle.module.css */
.title {
}
```

⬇️

```html
<h1 class="PageTitle__title">...</h1>
```

---

## 1️⃣ Налаштування `vite.config.ts`

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  css: {
    modules: {
      generateScopedName: (name, filename) => {
        // filename → /src/components/PageTitle/PageTitle.module.css
        const componentName = path
          .basename(filename)
          .replace(".module.css", "");

        return `${componentName}__${name}`;
      },
    },
  },
});
```

---

## 2️⃣ CSS (як ти хочеш)

```css
/* PageTitle.module.css */
.title {
  margin-top: 0;
  text-align: center;
  text-transform: uppercase;
}
```

---

## 3️⃣ React-компонент (без змін)

```tsx
import css from "./PageTitle.module.css";

const PageTitle = () => {
  return (
    <div>
      <h1 className={css.title}>Назва сторінки</h1>
    </div>
  );
};

export default PageTitle;
```

---

## 4️⃣ РЕЗУЛЬТАТ У HTML 🔥

```html
<div>
  <h1 class="PageTitle__title">Назва сторінки</h1>
</div>
```

✔ автоматично ✔ без BEM-шуму в CSS ✔ чистий JSX ✔ стабільні імена класів ✔
ідеально для дизайн-системи

---

## 🟡 Якщо хочеш ще `block` (PageTitle)

CSS Modules **НЕ створюють block автоматично**, але є **чистий патерн**:

```css
/* PageTitle.module.css */
.root {
}
.title {
}
```

```tsx
<div className={css.root}>
  <h1 className={css.title}>...</h1>
</div>
```

⬇️ HTML

```html
<div class="PageTitle__root">
  <h1 class="PageTitle__title">...</h1>
</div>
```

---

## ⚠️ ВАЖЛИВІ НЮАНСИ

### ❌ Не буде хешів

```css
/* НЕ БУДЕ */
PageTitle__title__3fd2a
```

➡ Якщо потрібні **унікальні хеші**, можна додати:

```ts
return `${componentName}__${name}__[hash:base64:5]`;
```

(але тоді BEM читається гірше)

---

## 🏆 Best practice для команди

```text
PageTitle/
 ├─ PageTitle.tsx
 └─ PageTitle.module.css
```

```css
.root {
}
.title {
}
.subtitle {
}
```

➡ автоматично:

```html
PageTitle__root PageTitle__title PageTitle__subtitle
```

---

## 🔥 Висновок

✅ **Те, що ти хочеш — абсолютно реально** ✅ **Це правильна архітектура для
Vite + React** ✅ **Це часто використовують у дизайн-системах**

---

Якщо хочеш — можу:

- додати **TypeScript типізацію CSS Modules**
- зробити **eslint-rule**
- показати варіант для **SCSS**
- додати **namespaces для сторінок**
- показати, як це роблять у **Angular / Vue**

Просто скажи 👌
