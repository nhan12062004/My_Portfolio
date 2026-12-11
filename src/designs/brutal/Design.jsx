import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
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

// Ảnh đại diện: đặt file vào public/avatar.jpg; chưa có ảnh thì hiện khung chữ viết tắt
function Photo() {
  const [ok, setOk] = useState(true)
  return ok
    ? <img src="/avatar.jpg" alt={profile.name} onError={() => setOk(false)} />
    : <div className="br-ph" aria-label={profile.name}>CN</div>
}

// Đầu mỗi mục tóm tắt: tiêu đề + nút sang trang chi tiết
function SecHead({ tag, to, children }) {
  return (
    <div className="br-sechead">
      <Head tag={tag}>{children}</Head>
      <Link to={to} className="br-btn sm reveal">Xem chi tiết →</Link>
    </div>
  )
}

function Home() {
  const current = experience[0]
  return (
    <>
      <section className="br-hero">
        <div className="br-card br-name" data-cur="NHÚN">
          <span className="br-sticker s1">Xin chào, tôi là</span>
          <h1 aria-label="Nguyễn Đức Chính Nhân"><Split text="Nguyễn Đức" delay={0.15} /><br /><mark><Split text="Chính Nhân" delay={0.45} /></mark></h1>
          <p className="br-role">{profile.role}</p>
          <p className="br-bio">{profile.intro}</p>
          <div className="br-actions">
            <Link to="/projects" className="br-btn pri">Xem dự án →</Link>
            <Link to="/contact" className="br-btn">Liên hệ</Link>
          </div>
          <span className="br-sticker s2">Fullstack Dev ✦</span>
        </div>
        <figure className="br-card br-photo" data-cur="HI!">
          <Photo />
          <figcaption>{profile.location}</figcaption>
        </figure>
      </section>

      <Tape items={allSkills} />

      <section className="br-sec">
        <SecHead tag="01" to="/about">About</SecHead>
        <div className="br-blocks">
          <Link to="/about" data-tilt className="br-block link b0 reveal" style={{ '--r': '-1.5deg' }}>
            <span className="br-num">Học vấn</span>
            <h3>{education.degree}</h3>
            <p>{education.school} · {education.period}</p>
          </Link>
          <Link to="/about" data-tilt className="br-block link b1 reveal" style={{ '--rd': '80ms', '--r': '1.5deg' }}>
            <span className="br-num">Kinh nghiệm</span>
            <h3>{current.role}</h3>
            <p>{current.company} · {current.period}</p>
          </Link>
          <Link to="/about" data-tilt className="br-block link b2 reveal" style={{ '--rd': '160ms', '--r': '-1.5deg' }}>
            <span className="br-num">Kỹ năng</span>
            <h3>{allSkills.length}+ công nghệ</h3>
            <div className="br-chips dark">{allSkills.slice(0, 6).map((x) => <span key={x}>{x}</span>)}</div>
          </Link>
        </div>
      </section>

      <section className="br-sec">
        <SecHead tag="02" to="/projects">Projects</SecHead>
        <div className="br-blocks">
          {projects.slice(0, 3).map((pr, i) => (
            <Link key={pr.name} to="/projects" data-tilt className={'br-block link b' + (i % 4) + ' reveal'} style={{ '--rd': `${i * 80}ms`, '--r': i % 2 ? '1.5deg' : '-1.5deg' }}>
              <span className="br-num">{pr.period}</span>
              <h3>{pr.name}</h3>
              <p className="br-clamp">{pr.desc}</p>
              <div className="br-chips dark">{pr.tech.slice(0, 3).map((t) => <span key={t}>{t}</span>)}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="br-sec">
        <SecHead tag="03" to="/contact">Contact</SecHead>
        <div className="br-blocks">
          {[['Email', profile.email], ['Điện thoại', profile.phone], ['Địa chỉ', profile.location]].map(([l, t], i) => (
            <Link key={l} to="/contact" data-tilt className={'br-block link b' + ((i + 1) % 4) + ' reveal'} style={{ '--rd': `${i * 80}ms`, '--r': i % 2 ? '1.5deg' : '-1.5deg' }}>
              <span className="br-num">{l}</span>
              <h3>{t}</h3>
            </Link>
          ))}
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
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | ok | error
  const set = (k) => (e) => { setF((v) => ({ ...v, [k]: e.target.value })); setStatus('idle') }
  // Gửi qua EmailJS (dùng Gmail của chủ site); các mã cấu hình nằm trong file .env
  const submit = async (e) => {
    e.preventDefault()
    const { VITE_EMAILJS_SERVICE_ID: sv, VITE_EMAILJS_TEMPLATE_ID: tp, VITE_EMAILJS_PUBLIC_KEY: pk } = import.meta.env
    if (!sv || !tp || !pk) { setStatus('error'); return }
    setStatus('sending')
    try {
      await emailjs.send(sv, tp, { name: f.name, email: f.email, from_name: f.name, from_email: f.email, subject: f.subject || 'Liên hệ từ portfolio', message: f.message }, { publicKey: pk })
      setStatus('ok')
      setF({ name: '', email: '', subject: '', message: '' })
    } catch { setStatus('error') }
  }
  const info = [
    ['Email', profile.email, `mailto:${profile.email}`],
    ['Điện thoại', profile.phone, `tel:${profile.phone}`],
    ['GitHub', 'github.com/nhan12062004', profile.github],
    ['Website', 'nguyenducchinhnhan.id.vn', profile.website],
    ['Địa chỉ', profile.location],
  ]
  return (
    <div className="br-page">
      <h1 className="br-title" aria-label="Say hello!"><Split text="Say" /> <mark><Split text="hello!" delay={0.15} /></mark></h1>
      <p className="br-lead">Bạn có dự án hoặc cơ hội hợp tác? Hãy điền form bên dưới, tôi sẽ phản hồi sớm.</p>

      <form className="br-card br-form reveal" onSubmit={submit}>
        <div className="br-row">
          <label>Họ và tên<input required value={f.name} onChange={set('name')} autoComplete="name" placeholder="Nguyễn Văn A" /></label>
          <label>Email<input required type="email" value={f.email} onChange={set('email')} autoComplete="email" placeholder="ban@example.com" /></label>
        </div>
        <label>Chủ đề<input value={f.subject} onChange={set('subject')} placeholder="Hợp tác dự án, tuyển dụng…" /></label>
        <label>Nội dung<textarea required rows={6} value={f.message} onChange={set('message')} placeholder="Bạn muốn trao đổi điều gì?" /></label>
        <div className="br-form-foot">
          <button type="submit" className="br-btn pri big" disabled={status === 'sending'}>{status === 'sending' ? 'Đang gửi…' : 'Gửi tin nhắn ↗'}</button>
          {status === 'ok' && <span className="br-sent" role="status">Đã gửi! Cảm ơn bạn, tôi sẽ phản hồi sớm.</span>}
          {status === 'error' && <span className="br-sent err" role="alert">Gửi chưa được. Bạn thử lại hoặc email trực tiếp cho tôi nhé.</span>}
        </div>
      </form>

      <ul className="br-info reveal">
        {info.map(([l, t, h]) => (
          <li key={l}>
            <span>{l}</span>
            {h ? <a href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{t}</a> : <b>{t}</b>}
          </li>
        ))}
      </ul>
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
