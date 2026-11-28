# Recipe Planner

Фінальний React-проєкт для лабораторної №12. Застосунок допомагає шукати рецепти, зберігати обране, складати план харчування та створювати власні рецепти.

## Предметна область

Тема №4 — **Recipe Planner**. Server-side дані про рецепти й категорії надходять із [TheMealDB](https://www.themealdb.com/api.php).

## Можливості

- каталог рецептів, пошук, категорії, сортування та пагінація через URL;
- динамічна сторінка деталей `/recipes/:recipeId`;
- обране, план харчування і темна тема;
- власні рецепти з create, edit і delete;
- дві форми з React Hook Form + Zod;
- loading, error, empty, success і pending стани;
- lazy routes (code splitting).

## Стек

React 19, TypeScript, React Router, TanStack Query, Zustand, React Hook Form, Zod, SCSS + BEM.

## Запуск

```bash
npm install
cp .env.example .env
npm run dev
```

Відкрий адресу з терміналу, зазвичай `http://localhost:5173`.

## Архітектура

Використано **feature-first** структуру:

- `src/entities/recipe` — модель рецепта, Repository та картка;
- `src/features` — обране, план харчування і власні рецепти;
- `src/pages` — сторінки маршрутів;
- `src/shared` — HTTP-клієнт і спільні UI-компоненти;
- `src/app` — layout застосунку.

## Розподіл state

- **Server state:** рецепти й категорії з TheMealDB. Ним керує TanStack Query.
- **Client/UI state:** обране, план харчування, власні рецепти й тема. Ним керує Zustand з persistence у `localStorage`.

## Перевірка

```bash
npm run lint
npm run build
```

## Deployment

Посилання буде додано після публікації проєкту.
