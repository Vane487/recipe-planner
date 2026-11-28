import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { AppLayout } from './app/AppLayout'
import { PageState } from './shared/ui/PageState'

const RecipesPage = lazy(() => import('./pages/RecipesPage').then((module) => ({ default: module.RecipesPage })))
const RecipeDetailsPage = lazy(() => import('./pages/RecipeDetailsPage').then((module) => ({ default: module.RecipeDetailsPage })))
const FavoritesPage = lazy(() => import('./pages/FavoritesPage').then((module) => ({ default: module.FavoritesPage })))
const MealPlanPage = lazy(() => import('./pages/MealPlanPage').then((module) => ({ default: module.MealPlanPage })))
const MyRecipesPage = lazy(() => import('./pages/MyRecipesPage').then((module) => ({ default: module.MyRecipesPage })))
const AboutPage = lazy(() => import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })))

function App() {
  return (
    <Suspense fallback={<PageState title="Завантаження" text="Відкриваємо сторінку..." />}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/recipes" replace />} />
          <Route path="recipes" element={<RecipesPage />} />
          <Route path="recipes/:recipeId" element={<RecipeDetailsPage />} />
          <Route path="favorites" element={<FavoritesPage />} />
          <Route path="meal-plan" element={<MealPlanPage />} />
          <Route path="my-recipes" element={<MyRecipesPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
