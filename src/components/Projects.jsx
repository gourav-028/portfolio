import { projects } from '../data'
import Reveal from './Reveal'
import { ExternalIcon, GitHubIcon, ArrowIcon } from './Icons'

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="container">
        <Reveal>
          <p className="section__eyebrow">03 — Work</p>
          <h2 className="section__title">Things I’ve built.</h2>
        </Reveal>

        <div className="projects__grid">
          {projects.map((p, i) => (
            <Reveal key={p.title} className="card" delay={i * 80} as="article">
              <div className={`card__thumb card__thumb--${p.thumb}`}>
                <div className="card__browser">
                  <span />
                  <span />
                  <span />
                  <em>{p.path}</em>
                </div>
                <div className="card__thumb-label">{p.title}</div>
              </div>

              <div className="card__body">
                <h3 className="card__title">{p.title}</h3>
                <p className="card__desc">{p.desc}</p>

                <div className="card__tags">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>

                {(p.links.live || p.links.code) && (
                  <div className="card__links">
                    {p.links.live && (
                      <a href={p.links.live} target="_blank" rel="noreferrer" className="card__link">
                        Live <ExternalIcon width={15} height={15} />
                      </a>
                    )}
                    {p.links.code && (
                      <a href={p.links.code} target="_blank" rel="noreferrer" className="card__link">
                        Code <GitHubIcon width={15} height={15} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="projects__more" delay={120}>
          <a href="#contact" className="link-arrow">
            Want to see more? Let’s talk <ArrowIcon width={16} height={16} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
