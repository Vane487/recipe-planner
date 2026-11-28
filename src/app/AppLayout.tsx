import { NavLink, Outlet } from 'react-router'
import { usePlannerStore } from '../features/favorites/plannerStore'
import './AppLayout.scss'

const navigation = [
  { to: '/recipes', label: 'Рецепти' },
  { to: '/favorites', label: 'Обране' },
  { to: '/meal-plan', label: 'План харчування' },
  { to: '/my-recipes', label: 'Мої рецепти' },
]

export function AppLayout() {
  const favoritesCount = usePlannerStore((state) => state.favorites.length)
  const isDarkTheme = usePlannerStore((state) => state.isDarkTheme)
  const toggleTheme = usePlannerStore((state) => state.toggleTheme)

  return (
    <div className={`app-layout ${isDarkTheme ? 'app-layout--dark' : ''}`}>
      <header className="app-layout__header">
        <NavLink className="app-layout__brand" to="/recipes">
          <span className="app-layout__logo">R</span>
          <span>Recipe Planner</span>
        </NavLink>
        <nav className="app-layout__nav" aria-label="Головна навігація">
          {navigation.map((item) => (
            <NavLink key={item.to} className="app-layout__link" to={item.to}>
              {item.label}{item.to === '/favorites' && favoritesCount > 0 ? ` (${favoritesCount})` : ''}
            </NavLink>
          ))}
          <NavLink className="app-layout__link" to="/about">Про проєкт</NavLink>
        </nav>
        <button className="app-layout__theme" type="button" onClick={toggleTheme}>
          {isDarkTheme ? 'Світла тема' : 'Темна тема'}
        </button>
      </header>
      <main className="app-layout__content">
        <Outlet />
      </main>
    </div>
  )
}
