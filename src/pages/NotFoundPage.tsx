import { useNavigate } from 'react-router'
import { PageState } from '../shared/ui/PageState'

export function NotFoundPage() {
  const navigate = useNavigate()
  return <PageState title="Сторінку не знайдено" text="Перевір адресу або повернися до каталогу." actionText="До рецептів" onAction={() => navigate('/recipes')} />
}
