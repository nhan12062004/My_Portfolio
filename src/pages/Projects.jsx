import { projects } from '../data.js'

export default function Projects() {
  return (
    <div className="page">
      <h1 className="title">Projects</h1>
      <div className="grid">
        {projects.map((p) => (
          <article className="card" key={p.name}>
            <span className="period">{p.period}</span>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <div className="tags">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
            <div className="links">
              {p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
              {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live ↗</a>}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
