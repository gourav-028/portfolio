import { useEffect, useRef, useState } from 'react'
import { about, stats } from '../data'
import Reveal from './Reveal'

/* Counts a number up from 0 → target once it scrolls into view. */
function StatCounter({ value, suffix, label }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setN(value)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const dur = 1200
        const start = performance.now()
        const step = (t) => {
          const p = Math.min((t - start) / dur, 1)
          const eased = 1 - Math.pow(1 - p, 3)
          setN(Math.round(eased * value))
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      },
      { threshold: 0.5 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [value])

  return (
    <div className="stat" ref={ref}>
      <div className="stat__num">
        {n}
        <span className="stat__suffix">{suffix}</span>
      </div>
      <div className="stat__label">{label}</div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <p className="section__eyebrow">01 — About</p>
          <h2 className="section__title">A frontend engineer who ships.</h2>
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__body" delay={80}>
            {about.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            <div className="stats">
              {stats.map((s) => (
                <StatCounter key={s.label} {...s} />
              ))}
            </div>
          </Reveal>

          <Reveal className="facts" delay={160} as="aside">
            <h3 className="facts__heading">At a glance</h3>
            <ul className="facts__list">
              {about.facts.map((f) => (
                <li key={f.label}>
                  <span className="facts__label">{f.label}</span>
                  <span className="facts__value">{f.value}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
