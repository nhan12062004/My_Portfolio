import { Routes, Route, NavLink, Link, useLocation, useNavigate } from 'react-router-dom'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { profile, education, experience, skills, certificates, projects } from '../../data.js'
import ModeToggle from '../../components/ModeToggle.jsx'
import useReveal from '../../hooks/useReveal.js'
import { Preloader, Split, Numeral, Pointer, ScrollFx, Dust, Veil, roman, reduced } from './fx.jsx'
import './luxe.css'

const pageLabel = { '/': 'Trang chủ', '/about': 'Giới thiệu', '/projects': 'Dự án', '/contact': 'Liên hệ' }

// Một dòng "nhãn | nội dung" kiểu tạp chí cổ điển
function Row({ no, label, children, i = 0 }) {
  return (
    <section className="lx-row" data-no={no} data-label={label}>
      <div className="lx-rule reveal" />
      <div className="lx-label reveal" style={{ '--rd': `${i * 60}ms` }}><span><Numeral no={no} /></span>{label}</div>
      <div className="lx-body reveal" style={{ '--rd': `${i * 60 + 120}ms` }}>{children}</div>
    </section>
  )
}

function ProjectRow({ p, i, open }) {
  const nav = useNavigate()
  const href = open ? p.live || p.github : null
  const go = (e) => {
    if (e.target.closest('a')) return
    if (open) { if (href) window.open(href, '_blank', 'noopener') } else nav('/projects')
  }
  return (
    <article className="lx-proj reveal" style={{ '--rd': `${(i % 4) * 70}ms` }} data-pv={i} data-cursor={open ? (href ? 'Mở' : undefined) : 'Xem'} onClick={go}>
      <span className="lx-pno">{roman[i]}</span>
      <div className="lx-pmain">
        <h3>{p.name}</h3>
        {open && <p>{p.desc}</p>}
        <div className="lx-tags">{p.tech.join(' · ')}</div>
        {open && (p.github || p.live) && (
          <div className="lx-links">
            {p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
            {p.live && <a href={p.live} target="_blank" rel="noreferrer">Xem trực tiếp</a>}
          </div>
        )}
      </div>
      <span className="lx-pyear">{p.period}</span>
    </article>
  )
}

function Home() {
  return (
    <>
      <section className="lx-hero">
        <p className="lx-eyebrow lx-in" style={{ '--d': '.1s' }}>Portfolio &nbsp;·&nbsp; MMXXVI</p>
        <h1 className="lx-name">
          <Split text="Nguyễn Đức" className="ln" sd={150} step={110} />
          <em className="lx-gold"><Split text="Chính Nhân" className="ln" sd={400} step={110} /></em>
        </h1>
        <div className="lx-orn lx-in" style={{ '--d': '.7s' }}><i /><b>◆</b><i /></div>
        <p className="lx-role lx-in" style={{ '--d': '.85s' }}>{profile.role}</p>
        <p className="lx-intro"><Split text={profile.intro} sd={900} step={26} /></p>
        <div className="lx-cta lx-in" style={{ '--d': '1.6s' }}>
          <Link to="/projects" className="lx-btn" data-mag>Xem dự án</Link>
          <Link to="/contact" className="lx-btn ghost" data-mag>Liên hệ</Link>
        </div>
        <div className="lx-scroll lx-in" style={{ '--d': '2s' }}><span>Cuộn xuống</span><i /></div>
      </section>

      <Row no="I" label="Chuyên môn">
        <div className="lx-skills">
          {skills.map((s) => (
            <div key={s.group}><h4>{s.group}</h4><p>{s.items.slice(0, 6).join(', ')}</p></div>
          ))}
        </div>
      </Row>

      <Row no="II" label="Dự án chọn lọc" i={1}>
        <div className="lx-plist">{projects.slice(0, 3).map((p, i) => <ProjectRow key={p.name} p={p} i={i} />)}</div>
        <Link to="/projects" className="lx-more" data-mag>Xem toàn bộ dự án →</Link>
      </Row>

      <Row no="III" label="Học vấn" i={2}>
        <h3 className="lx-big">{education.school}</h3>
        <p className="lx-sub">{education.degree} &nbsp;·&nbsp; {education.period}</p>
      </Row>

      <section className="lx-quote">
        <p className="lx-q"><Split text="“Bảo mật không phải là một tính năng thêm vào, mà là nền móng của mọi kiến trúc.”" step={60} /></p>
        <Link to="/contact" className="lx-mail reveal">{profile.email}</Link>
      </section>
    </>
  )
}

function About() {
  return (
    <div className="lx-page">
      <h1 className="lx-title"><Split text="Giới thiệu" step={120} /></h1>
      <p className="lx-lead"><Split text={profile.intro} sd={300} step={24} /></p>
      <Row no="I" label="Học vấn">
        <h3 className="lx-big">{education.school}</h3>
        <p className="lx-sub">{education.degree} &nbsp;·&nbsp; {education.period}</p>
        <ul className="lx-ul">{education.points.map((t) => <li key={t}>{t}</li>)}</ul>
      </Row>
      <Row no="II" label="Kinh nghiệm" i={1}>
        {experience.map((e) => (
          <div className="lx-exp" key={e.company}>
            <p className="lx-sub">{e.period}</p>
            <h3 className="lx-big sm">{e.role}</h3>
            <p className="lx-co">{e.company}</p>
            <ul className="lx-ul">{e.points.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        ))}
      </Row>
      <Row no="III" label="Kỹ năng" i={2}>
        <div className="lx-skills one">
          {skills.map((s) => <div key={s.group}><h4>{s.group}</h4><p>{s.items.join(' · ')}</p></div>)}
        </div>
      </Row>
      <Row no="IV" label="Chứng chỉ" i={3}>
        {certificates.map((c) => <p key={c.name} className="lx-big sm">{c.name} <span className="lx-sub">— {c.year}</span></p>)}
      </Row>
    </div>
  )
}

function Projects() {
  return (
    <div className="lx-page">
      <h1 className="lx-title"><Split text="Dự án" step={120} /></h1>
      <p className="lx-lead"><Split text={`${projects.length} công trình — từ ứng dụng di động đến phòng lab bảo mật.`} sd={300} step={30} /></p>
      <div className="lx-plist full">{projects.map((p, i) => <ProjectRow key={p.name} p={p} i={i} open />)}</div>
    </div>
  )
}

function Contact() {
  const rows = [['Điện thoại', profile.phone, `tel:${profile.phone}`], ['GitHub', 'github.com/nhan12062004', profile.github], ['Website', 'nguyenducchinhnhan.id.vn', profile.website], ['Địa chỉ', profile.location]]
  return (
    <div className="lx-page center">
      <h1 className="lx-title"><Split text="Liên hệ" step={120} /></h1>
      <p className="lx-lead"><Split text="Nếu bạn có một cơ hội hoặc dự án, tôi rất vui được trò chuyện." sd={300} step={40} /></p>
      <a href={`mailto:${profile.email}`} className="lx-bigmail lx-in" style={{ '--d': '.5s' }} data-cursor="Viết">{profile.email}</a>
      <div className="lx-contacts">
        {rows.map(([l, t, h]) => {
          const inner = <><span>{l}</span><b>{t}</b></>
          return h ? <a key={l} href={h} target="_blank" rel="noreferrer" className="reveal">{inner}</a> : <div key={l} className="reveal">{inner}</div>
        })}
      </div>
    </div>
  )
}

export default function LuxeDesign() {
  const { pathname } = useLocation()
  const root = useRef(null)
  const [boot0] = useState(() => !reduced() && !sessionStorage.getItem('seen'))
  const [booting, setBooting] = useState(boot0)
  const [routes, setRoutes] = useState(0)
  const prev = useRef(pathname)
  const done = useCallback(() => setBooting(false), [])
  useReveal(pathname)

  // đếm số lần đổi trang (rèm chỉ chạy từ lần đổi thứ nhất, không chạy ở lần tải đầu)
  useLayoutEffect(() => { if (prev.current !== pathname) { prev.current = pathname; setRoutes((n) => n + 1) } }, [pathname])
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }) }, [pathname])

  // ánh sáng vàng mờ đi theo con trỏ (nội suy mượt)
  useEffect(() => {
    const el = root.current
    if (!el || matchMedia('(pointer:coarse)').matches) return
    let tx = innerWidth / 2, ty = innerHeight / 3, x = tx, y = ty, raf
    const move = (e) => { tx = e.clientX; ty = e.clientY }
    const tick = () => { x += (tx - x) * 0.07; y += (ty - y) * 0.07; el.style.setProperty('--gx', x + 'px'); el.style.setProperty('--gy', y + 'px'); raf = requestAnimationFrame(tick) }
    addEventListener('pointermove', move); tick()
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])

  // nút sáng/tối cũng là nút từ tính
  useEffect(() => { root.current?.querySelector('.mode')?.setAttribute('data-mag', '') }, [])

  const bt = routes === 0 ? (boot0 ? '2.9s' : '0s') : '.6s'
  const link = ({ isActive }) => 'lx-link' + (isActive ? ' on' : '')
  return (
    <div className="lx" ref={root}>
      {booting && <Preloader onDone={done} />}
      <div className="lx-glow" aria-hidden="true" />
      <Dust />
      <div className="lx-frame" aria-hidden="true" />
      <ScrollFx pathname={pathname} />
      <Pointer items={projects} />
      {routes > 0 && <Veil key={"veil" + pathname} label={pageLabel[pathname] || ''} />}
      <header className="lx-nav">
        <nav className="l"><NavLink to="/" end className={link} data-mag>Trang chủ</NavLink><NavLink to="/about" className={link} data-mag>Giới thiệu</NavLink></nav>
        <Link to="/" className="lx-mono" aria-label="Trang chủ" data-mag><span>My</span><i /><span>Portfolio</span></Link>
        <nav className="r"><NavLink to="/projects" className={link} data-mag>Dự án</NavLink><NavLink to="/contact" className={link} data-mag>Liên hệ</NavLink></nav>
        <ModeToggle />
      </header>
      <main key={pathname} className="lx-main" style={{ '--bt': bt }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <footer className="lx-foot">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Thiết kế &amp; xây dựng bằng React</span>
      </footer>
    </div>
  )
}
