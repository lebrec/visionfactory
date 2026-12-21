import { useEffect, useState } from 'react'
import { sections, getProjectsForSection } from './content.js'
import { getYouTubeId } from './youtube.js'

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
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)}>
            {s.tag}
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

function PortfolioCard({ project }) {
  const youtubeId = project.type === 'youtube' ? getYouTubeId(project.youtube_url) : null

  return (
    <article className="card">
      <div className="card__visual">
        {youtubeId ? (
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={project.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : project.image ? (
          <img src={project.image} alt={project.title} loading="lazy" />
        ) : (
          <span className="card__number">VF</span>
        )}
      </div>
      <div className="card__body">
        <h3>{project.title}</h3>
        {project.description && <p>{project.description}</p>}
      </div>
    </article>
  )
}

function PortfolioSection({ section }) {
  const projects = getProjectsForSection(section.id)

  return (
    <section className="portfolio" id={section.id}>
      <div className="portfolio__header">
        <p className="portfolio__tag">{section.tag}</p>
        <h2>{section.title}</h2>
        <p className="portfolio__description">{section.description}</p>
      </div>
      {projects.length > 0 ? (
        <div className="portfolio__grid">
          {projects.map((project, i) => (
            <PortfolioCard key={i} project={project} />
          ))}
        </div>
      ) : (
        <p className="portfolio__empty">
          Aucun projet pour le moment. Ajoutez des vidéos ou images depuis
          l’espace d’administration (/admin).
        </p>
      )}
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
        {sections.map((s) => (
          <PortfolioSection key={s.id} section={s} />
        ))}
      </main>
      <Footer />
    </>
  )
}
