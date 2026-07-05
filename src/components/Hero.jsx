import { useEffect, useRef, useState } from 'react'
import { profile, terminalLines } from '../data'
import { ArrowIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons'

/* ── Typewriter that cycles through profile.roles ── */
function useTypewriter(words, { type = 90, del = 45, hold = 1600 } = {}) {
  const [text, setText] = useState('')
  const state = useRef({ i: 0, sub: 0, deleting: false })

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setText(words[0])
      return
    }
    let timer
    const tick = () => {
      const s = state.current
      const word = words[s.i]
      s.sub += s.deleting ? -1 : 1
      setText(word.slice(0, s.sub))

      let delay = s.deleting ? del : type
      if (!s.deleting && s.sub === word.length) {
        s.deleting = true
        delay = hold
      } else if (s.deleting && s.sub === 0) {
        s.deleting = false
        s.i = (s.i + 1) % words.length
        delay = 400
      }
      timer = setTimeout(tick, delay)
    }
    timer = setTimeout(tick, 600)
    return () => clearTimeout(timer)
  }, [words, type, del, hold])

  return text
}

/* ── Terminal that types out terminalLines one by one ── */
function Terminal() {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(terminalLines.length)
      return
    }
    if (shown >= terminalLines.length) return
    const t = setTimeout(() => setShown((n) => n + 1), 650)
    return () => clearTimeout(t)
  }, [shown])

  return (
    <div className="term" role="img" aria-label="Terminal showing a short bio">
      <div className="term__bar">
        <span className="term__dot" />
        <span className="term__dot" />
        <span className="term__dot" />
        <span className="term__title">gourav — zsh</span>
      </div>
      <div className="term__body">
        {terminalLines.slice(0, shown).map((line, i) => (
          <div key={i} className="term__line">
            {line.prompt && <span className="term__prompt">~ $</span>}
            <span className={line.prompt ? 'term__cmd' : 'term__out'}>{line.text}</span>
            {line.blink && i === shown - 1 && <span className="term__caret" />}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  const role = useTypewriter(profile.roles)

  return (
    <section id="top" className="hero">
      <div className="hero__grid" />
      <div className="hero__glow" aria-hidden />

      <div className="container hero__inner">
        <div className="hero__col">
          <span className="pill">
            <span className="pill__ping" /> Open to opportunities
          </span>

          <h1 className="hero__title">
            Hi, I’m {profile.firstName}.
            <br />
            <span className="hero__role">
              {role}
              <span className="hero__caret" />
            </span>
          </h1>

          <p className="hero__lead">{profile.lead}</p>

          <div className="hero__cta">
            <a href="#work" className="btn btn--primary">
              View my work <ArrowIcon width={18} height={18} />
            </a>
            <a href={profile.resumeUrl} className="btn btn--ghost" download>
              <DownloadIcon width={18} height={18} /> Download résumé
            </a>
          </div>

          <div className="hero__socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-btn">
              <GitHubIcon />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-btn">
              <LinkedInIcon />
            </a>
            <span className="hero__loc">{profile.location}</span>
          </div>
        </div>

        <div className="hero__col hero__col--visual">
          <Terminal />
        </div>
      </div>
    </section>
  )
}
