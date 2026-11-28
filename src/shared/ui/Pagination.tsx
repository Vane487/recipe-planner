import './Pagination.scss'

interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages < 2) return null

  return (
    <nav className="pagination" aria-label="Пагінація">
      <button className="button" type="button" disabled={page === 1} onClick={() => onChange(page - 1)}>Попередня</button>
      <span className="pagination__text">Сторінка {page} з {totalPages}</span>
      <button className="button" type="button" disabled={page === totalPages} onClick={() => onChange(page + 1)}>Наступна</button>
    </nav>
  )
}
