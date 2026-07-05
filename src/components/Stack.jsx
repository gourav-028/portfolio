import { stack } from '../data'
import Reveal from './Reveal'

export default function Stack() {
  return (
    <section id="stack" className="section section--alt">
      <div className="container">
        <Reveal>
          <p className="section__eyebrow">02 — Stack</p>
          <h2 className="section__title">Tools I build with.</h2>
        </Reveal>

        <div className="stack__grid">
          {stack.map((cat, i) => (
            <Reveal key={cat.group} className="stack__card" delay={i * 70}>
              <h3 className="stack__group">{cat.group}</h3>
              <div className="stack__pills">
                {cat.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
