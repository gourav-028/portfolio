import { profile } from '../data'
import Reveal from './Reveal'
import { MailIcon, LinkedInIcon, GitHubIcon, ArrowIcon } from './Icons'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="contact__inner">
          <p className="section__eyebrow">05 — Contact</p>
          <h2 className="contact__title">
            Let’s build something<span className="contact__accent">.</span>
          </h2>
          <p className="contact__lead">
            I’m open to frontend roles and interesting projects. Drop me a line — I usually reply within a day.
          </p>

          <a href={`mailto:${profile.email}`} className="btn btn--primary btn--lg">
            <MailIcon width={18} height={18} /> {profile.email}
          </a>

          <div className="contact__links">
<a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact__chip">
              <LinkedInIcon width={17} height={17} /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact__chip">
              <GitHubIcon width={17} height={17} /> GitHub
            </a>
            <a href={profile.resumeUrl} download className="contact__chip">
              <ArrowIcon width={17} height={17} /> Résumé
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
