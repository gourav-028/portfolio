import { experience, education } from '../data'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <Reveal>
          <p className="section__eyebrow">04 — Experience</p>
          <h2 className="section__title">Where I’ve worked.</h2>
        </Reveal>

        <div className="timeline">
          {experience.map((job, i) => (
            <Reveal key={job.hash} className="tl__item" delay={i * 80} as="article">
              <div className="tl__marker">
                <span className="tl__dot" />
                <span className="tl__line" />
              </div>
              <div className="tl__content">
                <span className="tl__period">{job.period}</span>
                <h3 className="tl__role">
                  {job.role} <span className="tl__org">{job.org}</span>
                </h3>
                <ul className="tl__points">
                  {job.points.map((pt, j) => (
                    <li key={j}>{pt}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="edu" delay={120}>
          <h3 className="edu__heading">Education</h3>
          {education.map((e) => (
            <div key={e.degree} className="edu__item">
              <div>
                <p className="edu__degree">{e.degree}</p>
                <p className="edu__org">{e.org}</p>
              </div>
              <div className="edu__meta">
                <span>{e.period}</span>
                <span className="edu__detail">{e.detail}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
