import { useEffect, useState } from 'react'
import { portfolios } from './data.js'

function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="navbar">
      <a className="navbar__logo" href="#top" onClick={() => setOpen(false)}>
        Vision<span>Factory</span>
      </a>
      <button
        className={`navbar__toggle${open ? ' navbar__toggle--open' : ''}`}
        aria-label="Ouvrir le menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
      <nav className={`navbar__links${open ? ' navbar__links--open' : ''}`}>
        {portfolios.map((p) => (
          <a key={p.id} href={`#${p.id}`} onClick={() => setOpen(false)}>
            {p.tag}
          </a>
        ))}
        <a href="#contact" onClick={() => setOpen(false)}>
          Contact
        </a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <p className="hero__kicker">Studio de création visuelle</p>
      <h1 className="hero__title">
        Vision
        <br />
        Factory
      </h1>
      <p className="hero__tagline">beyond reality</p>
      <p className="hero__text">
        Nous créons des images, des films et des identités qui repoussent les
        limites du visible.
      </p>
      <a className="hero__cta" href="#realisation">
        Découvrir nos portfolios
      </a>
    </section>
  )
}

function PortfolioCard({ item, index }) {
  return (
    <article className="card">
      <div className="card__visual" aria-hidden="true">
        <span className="card__number">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="card__body">
        <h3>Projet {String(index + 1).padStart(2, '0')}</h3>
        <p>Visuel à ajouter</p>
      </div>
    </article>
  )
}

function PortfolioSection({ portfolio }) {
  return (
    <section className="portfolio" id={portfolio.id}>
      <div className="portfolio__header">
        <p className="portfolio__tag">{portfolio.tag}</p>
        <h2>{portfolio.title}</h2>
        <p className="portfolio__description">{portfolio.description}</p>
      </div>
      <div className="portfolio__grid">
        {Array.from({ length: portfolio.items }, (_, i) => (
          <PortfolioCard key={i} index={i} />
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <p className="footer__brand">Vision Factory</p>
      <p className="footer__tagline">beyond reality</p>
      <a className="footer__mail" href="mailto:contact@visionfactory.art">
        contact@visionfactory.art
      </a>
      <p className="footer__copy">
        © {new Date().getFullYear()} Vision Factory — visionfactory.art
      </p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {portfolios.map((p) => (
          <PortfolioSection key={p.id} portfolio={p} />
        ))}
      </main>
      <Footer />
    </>
  )
}
