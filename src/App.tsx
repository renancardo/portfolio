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

export default function App() {
  return (
    <main className="page">
      <header className="hero">
        <img
          className="hero__avatar"
          src={avatarSrc}
          width={120}
          height={120}
          alt=""
        />
        <p className="hero__role">{metadata.role}</p>
        <h1 className="hero__name">{metadata.name}</h1>
        <p className="hero__meta">
          {metadata.location} ·{' '}
          <a href={`mailto:${metadata.email}`}>{metadata.email}</a>
        </p>
        <div className="hero__actions">
          <a
            className="button button--primary"
            href={metadata.accounts.linkedin}
            target="_blank"
            rel="noreferrer noopener"
          >
            LinkedIn
          </a>
          <a className="button" href={cvHref} download>
            Download resume
          </a>
        </div>
      </header>

      <section className="section" aria-labelledby="summary-heading">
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
  )
}
