import './PageState.scss'

interface PageStateProps {
  title: string
  text: string
  actionText?: string
  onAction?: () => void
  tone?: 'error' | 'empty' | 'success'
}

export function PageState({ title, text, actionText, onAction, tone = 'empty' }: PageStateProps) {
  return (
    <section className={`page-state page-state--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <h2 className="page-state__title">{title}</h2>
      <p className="page-state__text">{text}</p>
      {actionText && onAction && <button className="button" type="button" onClick={onAction}>{actionText}</button>}
    </section>
  )
}
