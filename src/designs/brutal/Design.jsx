import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { profile, education, experience, skills, certificates, projects } from '../../data.js'
import ModeToggle from '../../components/ModeToggle.jsx'
import useReveal from '../../hooks/useReveal.js'
import { Boot, Wipe, Split, CountUp, Tape, Shapes, useFX } from './effects.jsx'
import './brutal.css'

const nav = [['/', 'Home'], ['/about', 'About'], ['/projects', 'Projects'], ['/contact', 'Contact']]
const allSkills = skills.flatMap((s) => s.items)

function Head({ children, tag }) {
  return <h2 className="br-h2 reveal"><mark>{children}</mark>{tag && <span className="br-count">{tag}</span>}</h2>
}

function ProjectCard({ p, i }) {
  return (
    <article data-tilt data-cur="XEM" className={'br-card br-proj c' + (i % 4) + ' reveal'} style={{ '--rd': `${(i % 3) * 80}ms`, '--r': i % 2 ? '1.5deg' : '-1.5deg' }}>
      <div className="br-proj-top"><span>#{String(i + 1).padStart(2, '0')}</span><span>{p.period}</span></div>
      <h3>{p.name}</h3>
      <p>{p.desc}</p>
      <div className="br-chips">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
      <div className="br-links">
        {p.github && <a className="br-btn sm" href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
        {p.live && <a className="br-btn sm pri" href={p.live} target="_blank" rel="noreferrer">Live ↗</a>}
      </div>
    </article>
  )
}

function Home() {
  return (
    <>
      <section className="br-hero">
        <div className="br-card br-name" data-cur="NHÚN">
          <span className="br-sticker s1">Xin chào, tôi là</span>
          <h1 aria-label="Nguyễn Đức Chính Nhân"><Split text="Nguyễn Đức" delay={0.15} /><br /><mark><Split text="Chính Nhân" delay={0.45} /></mark></h1>
          <span className="br-sticker s2">Fullstack Dev ✦</span>
        </div>
        <div className="br-side">
          <div className="br-card br-intro"><p>{profile.intro}</p></div>
          <div className="br-actions">
            <Link to="/projects" className="br-btn pri">Xem dự án →</Link>
            <Link to="/contact" className="br-btn">Liên hệ</Link>
          </div>
        </div>
      </section>

      <Tape items={allSkills} />

      <section className="br-sec">
        <div className="br-stats">
          {[[projects.length, 0, '', 'Dự án'], [allSkills.length, 0, '+', 'Công nghệ'], [experience.length, 0, '', 'Nơi làm việc'], [2026, 2018, '', 'Tốt nghiệp']].map(([n, f, s, l], i) => (
            <div key={l} data-tilt className={'br-stat b' + i + ' reveal'} style={{ '--rd': `${i * 80}ms`, '--r': i % 2 ? '2deg' : '-2deg' }}>
              <b><CountUp to={n} from={f} suffix={s} /></b><span>{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="br-sec">
        <Head tag="04">Chuyên môn</Head>
        <div className="br-blocks">
          {skills.map((s, i) => (
            <div key={s.group} data-tilt className={'br-block b' + (i % 4) + ' reveal'} style={{ '--rd': `${i * 70}ms`, '--r': i % 2 ? '2deg' : '-2deg' }}>
              <span className="br-num">0{i + 1}</span>
              <h3>{s.group}</h3>
              <p>{s.items.slice(0, 6).join(' · ')}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="br-sec">
        <Head tag="03">Dự án mới</Head>
        <div className="br-grid">{projects.slice(0, 3).map((p, i) => <ProjectCard key={p.name} p={p} i={i} />)}</div>
        <Link to="/projects" className="br-btn reveal" style={{ marginTop: 28 }}>Xem tất cả →</Link>
      </section>

      <Tape items={['LET’S WORK TOGETHER', 'HIRE ME', 'SECURE BY DESIGN', 'FULLSTACK', 'WEB & MOBILE']} rev />

      <section className="br-sec">
        <div className="br-card br-cta reveal">
          <h2>Cùng làm điều gì đó <mark>chất</mark> nhé!</h2>
          <Link to="/contact" className="br-btn pri big">Nhắn cho tôi ↗</Link>
        </div>
      </section>
    </>
  )
}

// Khai báo ngoài About để không bị tạo lại (mount lại) mỗi lần render → giữ được trạng thái hiện (data-in)
const Entry = ({ t, sub, when, pts, c }) => (
  <div className={'br-card br-entry reveal b' + c} style={{ '--r': c % 2 ? '1deg' : '-1deg' }}>
    <span className="br-when">{when}</span>
    <h3>{t}</h3>{sub && <em>{sub}</em>}
    {pts && <ul>{pts.map((p) => <li key={p}>{p}</li>)}</ul>}
  </div>
)

function About() {
  return (
    <div className="br-page">
      <h1 className="br-title" aria-label="About me"><mark><Split text="About" /></mark> <Split text="me" delay={0.2} /></h1>
      <p className="br-lead">{profile.intro}</p>
      <Head>Học vấn</Head>
      <Entry t={education.school} sub={education.degree} when={education.period} pts={education.points} c={0} />
      <Head>Kinh nghiệm</Head>
      <div className="br-stack">{experience.map((e, i) => <Entry key={e.company} t={e.company} sub={e.role} when={e.period} pts={e.points} c={i + 1} />)}</div>
      <Head>Kỹ năng</Head>
      <div className="br-blocks">
        {skills.map((s, i) => (
          <div key={s.group} className={'br-block b' + (i % 4) + ' reveal'} style={{ '--r': i % 2 ? '1.5deg' : '-1.5deg' }}>
            <h3>{s.group}</h3>
            <div className="br-chips dark">{s.items.map((x) => <span key={x}>{x}</span>)}</div>
          </div>
        ))}
      </div>
      <Head>Chứng chỉ</Head>
      {certificates.map((c) => <div key={c.name} className="br-card br-cert reveal"><b>{c.name}</b><span>{c.year}</span></div>)}
    </div>
  )
}

function Projects() {
  return (
    <div className="br-page">
      <h1 className="br-title" aria-label="My projects"><Split text="My" /> <mark><Split text="projects" delay={0.15} /></mark></h1>
      <p className="br-lead">{projects.length} dự án — rê chuột vào thẻ để thấy chúng "nhún" lên.</p>
      <div className="br-grid" style={{ marginTop: 36 }}>{projects.map((p, i) => <ProjectCard key={p.name} p={p} i={i} />)}</div>
    </div>
  )
}

function Contact() {
  const rows = [['Điện thoại', profile.phone, `tel:${profile.phone}`], ['GitHub', 'github.com/nhan12062004', profile.github], ['Website', 'nguyenducchinhnhan.id.vn', profile.website], ['Địa chỉ', profile.location]]
  return (
    <div className="br-page">
      <h1 className="br-title" aria-label="Say hello!"><Split text="Say" /> <mark><Split text="hello!" delay={0.15} /></mark></h1>
      <p className="br-lead">Bạn có dự án hoặc cơ hội hợp tác? Hãy liên hệ với tôi.</p>
      <a href={`mailto:${profile.email}`} data-cur="GỬI" data-confetti className="br-card br-mail reveal"><span>Email</span><b>{profile.email}</b><i>↗</i></a>
      <div className="br-blocks" style={{ marginTop: 28, gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))' }}>
        {rows.map(([l, t, h], i) => {
          const inner = <><span className="br-num">{l}</span><h3>{t}</h3></>
          return h
            ? <a key={l} href={h} target="_blank" rel="noreferrer" className={'br-block link b' + (i % 4) + ' reveal'}>{inner}</a>
            : <div key={l} className={'br-block b' + (i % 4) + ' reveal'}>{inner}</div>
        })}
      </div>
    </div>
  )
}

export default function BrutalDesign() {
  const { pathname } = useLocation()
  const [now, setNow] = useState(() => new Date())
  const root = useRef(null), cur = useRef(null)
  const [booting, setBooting] = useState(() => {
    try { return !(sessionStorage.getItem('br-boot') || matchMedia('(prefers-reduced-motion: reduce)').matches) } catch { return false }
  })
  const [wipe, setWipe] = useState(0)
  const first = useRef(true)
  useReveal(pathname)
  useFX(root, cur)
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }) }, [pathname])
  useEffect(() => {
    if (first.current) { first.current = false; return }
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setWipe((n) => n + 1)
  }, [pathname])
  useEffect(() => { const i = setInterval(() => setNow(new Date()), 60000); return () => clearInterval(i) }, [])
  const label = (nav.find(([to]) => to === pathname) || nav[0])[1].toUpperCase()
  return (
    <div className={'br' + (booting ? ' booting' : '')} ref={root}>
      {booting && <Boot onDone={() => setBooting(false)} />}
      {wipe > 0 && <Wipe key={wipe} label={label} />}
      <div className="br-cur" ref={cur} aria-hidden="true"><i /><b /></div>
      <Shapes />
      <header className="br-nav">
        <Link to="/" className="br-logo" data-cur="VỀ NHÀ">My Portfolio<span>!</span></Link>
        <nav>{nav.map(([to, l]) => <NavLink key={to} to={to} end className={({ isActive }) => 'br-btn nav' + (isActive ? ' on' : '')}>{l}</NavLink>)}</nav>
        <ModeToggle />
      </header>
      <main key={pathname} className="br-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <footer className="br-foot">
        <span>© {now.getFullYear()} {profile.name}</span>
        <span>Made with thick borders &amp; hard shadows ✱</span>
      </footer>
    </div>
  )
}
