import metadata from '../content/metadata/metadata.json'
import experience from '../content/work/experience.json'
import avatarSrc from '../content/media/profile5.jpeg'
import cvHref from '../content/cv/RenanCardosoResume.pdf?url'
import './App.css'

function formatRange(start: string, end: string | null) {
  const fmt = (ym: string) =>
    new Date(`${ym}-01`).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    })
  return `${fmt(start)} – ${end ? fmt(end) : 'Present'}`
}

function LinkedInIcon() {
  return (
    <svg
      className="hero__cta-icon"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      aria-hidden={true}
    >
      <path
        fill="currentColor"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  )
}

function PdfIcon() {
  return (
    <svg
      className="hero__cta-icon"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      aria-hidden={true}
    >
      <path
        fill="currentColor"
        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm4 18H6V4h7v5h5v11zM8 15h8v2H8v-2zm0-4h8v2H8v-2zm0-4h5v2H8V7z"
      />
    </svg>
  )
}

export default function App() {
  return (
    <>
      <header className="hero">
        <div className="hero__content">
          <img
            className="hero__avatar"
            src={avatarSrc}
            width={140}
            height={140}
            alt=""
          />
          <h1 className="hero__name">{metadata.name}</h1>
          <p className="hero__role">{metadata.role}</p>
          <div className="hero__actions">
            <a
              className="hero__cta hero__cta--linkedin"
              href={metadata.accounts.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              <LinkedInIcon />
              Get in touch
            </a>
            <a className="hero__cta hero__cta--cv" href={cvHref} download>
              <PdfIcon />
              Download CV
            </a>
          </div>
        </div>
        <a className="hero__scroll" href="#summary">
          <span className="hero__scroll-caret" aria-hidden>
            ˅
          </span>
          <span>Scroll to find out more</span>
          <span className="hero__scroll-caret" aria-hidden>
            ˅
          </span>
        </a>
      </header>

      <main className="page">
        <section className="section" id="summary" aria-labelledby="summary-heading">
          <p className="section__contact">
            {metadata.location} ·{' '}
            <a href={`mailto:${metadata.email}`}>{metadata.email}</a>
          </p>
          <h2 id="summary-heading">Summary</h2>
          <p className="section__text">{metadata.summary}</p>
        </section>

        <section className="section" aria-labelledby="experience-heading">
          <h2 id="experience-heading">Experience</h2>
          <ul className="roles">
            {experience.positions.map((job) => (
              <li key={`${job.company}-${job.start}`} className="role">
                <div className="role__header">
                  <div>
                    <h3 className="role__title">{job.title}</h3>
                    <p className="role__company">{job.company}</p>
                  </div>
                  <p className="role__dates">{formatRange(job.start, job.end)}</p>
                </div>
                <p className="role__location">{job.location}</p>
                <ul className="role__highlights">
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}
