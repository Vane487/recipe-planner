import './AboutPage.scss'

export function AboutPage() {
  return (
    <section className="about-page">
      <p className="about-page__eyebrow">LABORATORY №12</p>
      <h1 className="about-page__title">Про Recipe Planner</h1>
      <div className="about-page__grid">
        <article className="about-page__card"><h2>Server state</h2><p>Рецепти та категорії приходять із TheMealDB через Repository і TanStack Query.</p></article>
        <article className="about-page__card"><h2>Client state</h2><p>Обране, план, власні рецепти й тема зберігаються у Zustand та localStorage.</p></article>
        <article className="about-page__card"><h2>Архітектура</h2><p>Проєкт організований feature-first: окремі entities, features, pages, shared і app.</p></article>
      </div>
    </section>
  )
}
