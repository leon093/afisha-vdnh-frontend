# Афиша событий ВДНХ — frontend

Отдельное SPA на Vue 3, Vite и Tailwind CSS. Данные загружаются из backend API
афиши (`C:\OSPanel\home\afisha-vdnh`).

## Стек

- Vue **3.5.42**
- Vite **8.2.2**
- Tailwind CSS **4.3.1** + `@tailwindcss/vite`
- Vue Router **5.3.0**
- JavaScript (Composition API, `<script setup>`)

## Запуск для разработки

```bash
cd C:\OSPanel\home\afisha-vdnh-frontend
npm install
npm run dev
```

Откройте `http://localhost:5173`.

Vite проксирует `/api` на backend `http://afisha-vdnh.local`, поэтому в dev
CORS не мешает. API должен быть запущен в OSPanel. Адрес backend можно
переопределить в `.env`:

```
VITE_BACKEND_URL=http://localhost:8000
```

Даты и время событий отображаются в часовом поясе ВДНХ (`Europe/Moscow`).

## Сборка и запуск через OSPanel

```bash
npm run build
```

- Сборка попадает в `dist/`.
- В OSPanel уже добавлен проект `afisha-vdnh-frontend.local`
  (`.osp/project.ini`, `public_dir = dist`).
- Перезапустите OSPanel, если проект ещё не появился в списке.
- Откройте `http://afisha-vdnh-frontend.local`.

Для production-сборки используется `.env.production`:

```
VITE_API_BASE_URL=http://afisha-vdnh.local/api
```

SPA-роутинг обеспечивается `public/.htaccess` (копируется в `dist`).

## Возможности

- Список опубликованных событий с серверной пагинацией (`per_page=12`).
- Мультивыбор категорий (`categories[]`), фильтр по диапазону дат.
- Быстрые фильтры «Сегодня», «Выходные», «Ближайший месяц».
- Фильтры и страница сохраняются в URL — ссылку можно скопировать.
- Карточка события и отдельная страница `/events/:slug`.
- Skeleton-загрузка, пустой результат, ошибка сети с повтором.
- Адаптивная вёрстка: 1 / 2 / 3 колонки, мобильное меню и скролл категорий.

## Docker

Frontend используется в общем Docker-стеке backend-проекта
(`C:\OSPanel\home\afisha-vdnh`): `make up` собирает Vite-статику в образ
nginx и проксирует `/api/` на backend.

Отдельная сборка образа:

```bash
docker build --build-arg VITE_API_BASE_URL=/api -t afisha-vdnh-frontend .
```

Если Docker Hub недоступен, базовые образы можно заменить через build args
`NODE_IMAGE` и `NGINX_IMAGE`. Для внутреннего npm-registry есть build arg
`NPM_REGISTRY` (по умолчанию `https://registry.npmjs.org/`).

Для работы через Docker backend должен быть доступен как сервис `backend`
(это настроено в `compose.yaml` backend-проекта в корне стека).


```
src/
├─ api/client.js          # запросы к /api/events, /api/categories
├─ composables/           # useEvents, useCategories, useEventFilters
├─ components/
│  ├─ layout/             # AppHeader, AppFooter
│  ├─ events/             # hero, фильтры, карточки, пагинация, состояния
│  └─ ui/                 # BaseButton
├─ pages/                 # EventsPage, EventDetailsPage, NotFoundPage
├─ router/index.js
├─ utils/date.js          # форматирование дат, цен, склонения
└─ assets/styles/main.css # Tailwind 4 + дизайн-токены
```

## Дизайн

За основу взяты визуальные принципы страницы событий ВДНХ:
красный `#e63c46`, фон `#f7f7fc`, тёмный текст `#262624`,
карточки с фото высотой 215px, скругления, категории-пилюли,
крупная типографика и горизонтальный скролл фильтров на мобильных.
Фирменный логотип и шрифты ВДНХ не копируются: используется
типографский знак и свободный шрифт Manrope.
