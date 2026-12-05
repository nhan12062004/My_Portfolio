import { profile, education, experience, skills, certificates } from '../data.js'

export default function About() {
  return (
    <div className="page">
      <h1 className="title">About</h1>
      <p className="lead">{profile.intro}</p>

      <h3 className="section">Học vấn</h3>
      <div className="item">
        <div className="row"><strong>{education.school}</strong><span>{education.period}</span></div>
        <em>{education.degree}</em>
        <ul>{education.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>

      <h3 className="section">Kinh nghiệm</h3>
      {experience.map((e) => (
        <div className="item" key={e.company}>
          <div className="row"><strong>{e.company}</strong><span>{e.period}</span></div>
          <em>{e.role}</em>
          <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      ))}

      <h3 className="section">Kỹ năng</h3>
      {skills.map((s) => (
        <div className="item" key={s.group}>
          <strong>{s.group}</strong>
          <div className="tags">{s.items.map((i) => <span key={i}>{i}</span>)}</div>
        </div>
      ))}

      <h3 className="section">Chứng chỉ</h3>
      {certificates.map((c) => (
        <div className="item row" key={c.name}><strong>{c.name}</strong><span>{c.year}</span></div>
      ))}
    </div>
  )
}
