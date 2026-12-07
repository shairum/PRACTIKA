# LINEA — лендинг на React

Реализация макета «LINEA — место, где идеи становятся реальностью» на React + TypeScript + Vite.

![Главная страница](screenshot-home.png)

## Быстрый старт

Требования: **Node.js 20.19+** и npm. Проект проверен на Node.js 24.21.0 / npm 11.19.0 (Windows).

```powershell
# 1. Установить зависимости
npm install

# 2. Запустить dev-сервер
npm run dev
# → http://localhost:5173
```

Продакшен-сборка и локальный просмотр:

```powershell
npm run build
npm run preview
# → http://localhost:4173
```

Дополнительно:

```powershell
npm run typecheck    # проверка TypeScript
npm run screenshots  # скриншоты и проверка навигации (нужен запущенный preview)
```

## Навигация

Переключение разделов работает через навигационную панель. Для статического хостинга без настройки
rewrite-правил используется `HashRouter`, поэтому прямые ссылки тоже открываются:

| Раздел | URL |
| --- | --- |
| Главная | `/#/` |
| Архитектура | `/#/architecture` |
| Объекты | `/#/objects` |
| Процесс | `/#/process` |
| Новости | `/#/news` |
| Контакты | `/#/contacts` |

## Архитектура

```
src/
├── main.tsx                         # точка входа: StrictMode + HashRouter
├── App.tsx                          # маршруты разделов
├── styles/
│   ├── tokens.css                   # цвета, тени, радиусы, шрифт
│   └── global.css                   # reset, базовая типографика, утилиты
├── data/
│   └── sections.ts                  # единый источник навигации и текстов заглушек
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx            # каркас страницы, скролл при смене маршрута
│   │   └── Header.tsx               # десктопная навигация, CTA, мобильное меню
│   ├── ui/
│   │   └── Button.tsx               # кнопка/ссылка: primary/secondary, md/sm
│   └── illustrations/
│       └── CirclesComposition.tsx   # композиция из трёх кругов
├── pages/
│   ├── HomePage.tsx                 # главная страница по макету
│   └── PlaceholderPage.tsx          # разделы-заглушки
└── vite-env.d.ts
public/
├── favicon.svg
└── robots.txt
metrics/                             # отчёты Lighthouse (JSON)
scripts/
└── screenshots.mjs                  # Playwright: скриншоты + проверка всех 6 маршрутов
```

Принципы:

- **Дизайн-токены** вынесены в `tokens.css`, поэтому цвета и тени не дублируются.
- **Стили изолированы** через CSS Modules рядом с компонентами; глобальными остаются только reset,
  типографические утилиты и контейнер.
- **Навигация и контент заглушек** описаны данными в `data/sections.ts`, а не захардкожены в разметке.
- **Переиспользуемые UI-компоненты**: `Button` умеет быть ссылкой и кнопкой, `Header` один для всех страниц.
- **Шрифт Manrope** подключён локально через `@fontsource-variable/manrope` — без запросов к CDN.

## Соответствие макету

Ключевые размеры измерены в браузере при viewport 1810×1050 (production preview):

| Элемент | Макет | Реализация |
| --- | --- | --- |
| Верхняя панель | x=75, y=40, 1660×96 px | x=75, y=40, 1660×96 px |
| Заголовок H1 | x=112, 2 строки | x=112, 2 строки (746 px вторая строка) |
| Карточка с кругами | ≈x=965, y=215, 700×600 px | x=968, y=215, 700×600 px |
| Карточки этапов | y=880, высота 110 px | y=880, высота 110 px |
| Шаг между пунктами меню | ≈98 px | 98 px |

Адаптив: 3 карточки этапов → 1 колонка (≤840 px), hero → одна колонка (≤1180 px), навигация → бургер (≤1120 px).
Учтён `prefers-reduced-motion`, у интерактивных элементов есть `:focus-visible`, у навигации — `aria-current`.

## Метрики

### Условия измерений

- Windows, Node.js 24.21.0, npm 11.19.0.
- Production-сборка (`npm run build`), локальный `vite preview` на `http://127.0.0.1:4173`.
- Edge (Chromium), headless; Lighthouse 12, `--preset=desktop`.
- 5 последовательных запусков на одном устройстве, отчёты сохранены в `metrics/lighthouse-run1..5.json`.

### Lighthouse — 5 замеров

| Замер | Performance | FCP, ms | LCP, ms | TBT, ms | CLS | Speed Index, ms | TTFB, ms |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 100 | 409 | 409 | 0 | 0.0003 | 409 | 4 |
| 2 | 100 | 409 | 409 | 0 | 0.0002 | 409 | 4 |
| 3 | 100 | 381 | 381 | 0 | 0.0003 | 381 | 3 |
| 4 | 100 | 408 | 408 | 0 | 0.0003 | 408 | 4 |
| 5 | 100 | 408 | 408 | 0 | 0.0003 | 408 | 3 |
| **Среднее** | **100** | **403.0** | **403.0** | **0** | **≈0.0003** | **403.0** | **4** |

Дополнительный аудит (`metrics/lighthouse-a11y.json`): **Accessibility 100**, **Best Practices 100**, **SEO 100**.

### Сборка — 5 замеров

| Замер | 1 | 2 | 3 | 4 | 5 | Среднее | Медиана |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `npm run build`, ms | 1142 | 956 | 1054 | 1007 | 965 | **1025** | **1007** |

Сборка включает `tsc` (typecheck) и `vite build`.

### Размер бандла

| Ресурс | Размер | Gzip |
| --- | --- | --- |
| JavaScript | 260.24 KB | 84.97 KB |
| CSS | 14.66 KB | 6.50 KB |
| Шрифты (woff2, 5 сабсетов) | 70.02 KB | — |
| **Всего ассетов** | **345.99 KB** | — |

Для русского текста браузер загружает только кириллический и латинский сабсеты шрифта (~38 KB).

### Как повторить замеры

```powershell
npm run build
npm run preview

# в другом терминале
$env:CHROME_PATH="C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
npx --yes lighthouse@12 http://127.0.0.1:4173/ `
  --only-categories=performance --preset=desktop `
  --output=json --output-path=./metrics/lighthouse-runN.json `
  --chrome-flags="--headless=new --no-sandbox --disable-gpu" --quiet
```

## Проверка переключения разделов

`npm run screenshots` программно кликает по всем пунктам меню и проверяет URL, `h1` и активный пункт:

| Клик | URL | H1 | aria-current |
| --- | --- | --- | --- |
| Главная | `/#/` | Место, где идеи становятся реальностью | Главная |
| Архитектура | `/#/architecture` | Архитектура | Архитектура |
| Объекты | `/#/objects` | Объекты | Объекты |
| Процесс | `/#/process` | Процесс | Процесс |
| Новости | `/#/news` | Новости | Новости |
| Контакты | `/#/contacts` | Контакты | Контакты |

Скриншоты: [главная](screenshot-home.png), [раздел «Объекты»](screenshot-objects.png),
[мобильная версия](screenshot-mobile.png), [мобильное меню](screenshot-mobile-menu.png).
