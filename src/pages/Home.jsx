import { Link } from 'react-router-dom'
import { profile } from '../data.js'

export default function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">Xin chào, tôi là</p>
      <h1>{profile.name}</h1>
      <h2>{profile.role}</h2>
      <p className="lead">{profile.intro}</p>
      <div className="actions">
        <Link to="/projects" className="btn solid">Xem dự án</Link>
        <Link to="/contact" className="btn">Liên hệ</Link>
      </div>
    </section>
  )
}
