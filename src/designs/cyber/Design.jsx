import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { profile, education, experience, skills, certificates, projects } from '../../data.js'
import ModeToggle from '../../components/ModeToggle.jsx'
import useReveal from '../../hooks/useReveal.js'
import { Scr, Count, Spark, Particles, Boot, Palette, Radar } from './fx.jsx'
import './cyber.css'

const nav = [['/', 'Trang chủ', '01'], ['/about', 'Giới thiệu', '02'], ['/projects', 'Dự án', '03'], ['/contact', 'Liên hệ', '04']]
const pad = (n) => String(n).padStart(2, '0')
const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent)
const totalSkills = skills.reduce((n, s) => n + s.items.length, 0)

// Khung module kiểu HUD: góc vát, tiêu đề "// MODULE_xx"
function Mod({ no, title, children, i = 0, className = '' }) {
  return (
    <section className={'cy-mod reveal ' + className} data-fx="glow" style={{ '--rd': `${i * 80}ms` }}>
      <header><span>// MODULE_{no}</span><b><Scr text={title} /></b><i /></header>
      <div className="cy-mb">{children}</div>
    </section>
  )
}

function Card({ p, i }) {
  const open = p.github || p.live
  return (
    <article className="cy-card reveal" data-fx="tilt" style={{ '--rd': `${(i % 3) * 90}ms` }}>
      <div className="cy-card-h"><span>PRJ-{pad(i + 1)}</span><em className={open ? 'on' : ''}>{open ? '● PUBLIC' : '○ CLASSIFIED'}</em></div>
      <h3><Scr text={p.name} host="article" /></h3>
      <p>{p.desc}</p>
      <div className="cy-chips">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
      <div className="cy-card-f">
        <small>{p.period}</small>
        <div>
          {p.github && <a href={p.github} target="_blank" rel="noreferrer">GITHUB ↗</a>}
          {p.live && <a href={p.live} target="_blank" rel="noreferrer">LIVE ↗</a>}
        </div>
      </div>
    </article>
  )
}

function Home() {
  const stats = [[projects.length, 'DỰ ÁN', 2], [skills.length, 'NHÓM KỸ NĂNG', 2], [totalSkills, 'CÔNG NGHỆ', 0], [2026, 'TỐT NGHIỆP', 0]]
  return (
    <>
      <section className="cy-hero">
        <div className="cy-hero-l">
          <p className="cy-boot"><span>&gt; khởi_động portfolio.sys … <b>OK</b></span></p>
          <h1 className="cy-name">
            <span className="cy-glitch" data-t="Nguyễn Đức"><Scr text="Nguyễn Đức" delay={250} /></span>
            <span className="cy-glitch g2" data-t="Chính Nhân"><Scr text="Chính Nhân" delay={600} /></span>
          </h1>
          <p className="cy-role"><Scr text={profile.role} delay={900} /></p>
          <p className="cy-intro">{profile.intro}</p>
          <div className="cy-cta">
            <Link to="/projects" className="cy-btn pri">Xem dự án <i>→</i></Link>
            <Link to="/contact" className="cy-btn">Liên hệ</Link>
          </div>
        </div>
        <Radar />
      </section>

      <div className="cy-stats reveal" data-fx="glow">
        {stats.map(([n, l, p]) => <div key={l}><Count to={n} pad={p} /><span>{l}</span><Spark /></div>)}
      </div>

      <Mod no="01" title="NĂNG LỰC KỸ THUẬT" i={0}>
        <div className="cy-grid2">
          {skills.map((s, k) => (
            <div key={s.group} className="cy-sk">
              <h4><span>{pad(k + 1)}</span>{s.group}</h4>
              <div className="cy-chips">{s.items.slice(0, 7).map((x) => <span key={x}>{x}</span>)}</div>
            </div>
          ))}
        </div>
      </Mod>

      <Mod no="02" title="DỰ ÁN GẦN ĐÂY" i={1}>
        <div className="cy-cards">{projects.slice(0, 3).map((p, i) => <Card key={p.name} p={p} i={i} />)}</div>
        <Link to="/projects" className="cy-more">&gt; XEM TOÀN BỘ {projects.length} DỰ ÁN</Link>
      </Mod>

      <Mod no="03" title="HỌC VẤN" i={2}>
        <h3 className="cy-h3">{education.school}</h3>
        <p className="cy-m">{education.degree} // {education.period}</p>
      </Mod>
    </>
  )
}

function About() {
  return (
    <div className="cy-page">
      <h1 className="cy-title cy-in"><small>&gt; /about</small><Scr text="Giới thiệu" /></h1>
      <p className="cy-lead cy-in" style={{ '--d': '.15s' }}>{profile.intro}</p>
      <Mod no="A1" title="HỌC VẤN">
        <h3 className="cy-h3">{education.school}</h3>
        <p className="cy-m">{education.degree} // {education.period}</p>
        <ul className="cy-ul">{education.points.map((t) => <li key={t}>{t}</li>)}</ul>
      </Mod>
      <Mod no="A2" title="KINH NGHIỆM" i={1}>
        <div className="cy-tl">
          {experience.map((e, i) => (
            <div key={e.company} className="cy-tn">
              <span className="dot" />
              <small>{e.period}</small>
              <h3 className="cy-h3">{e.role}</h3>
              <p className="cy-m">{e.company}</p>
              <ul className="cy-ul">{e.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          ))}
        </div>
      </Mod>
      <Mod no="A3" title="KỸ NĂNG" i={2}>
        <div className="cy-grid2">{skills.map((s, k) => (
          <div key={s.group} className="cy-sk"><h4><span>{pad(k + 1)}</span>{s.group}</h4><div className="cy-chips">{s.items.map((x) => <span key={x}>{x}</span>)}</div></div>
        ))}</div>
      </Mod>
      <Mod no="A4" title="CHỨNG CHỈ" i={3}>
        {certificates.map((c) => <p key={c.name} className="cy-h3">{c.name} <span className="cy-m">[{c.year}]</span></p>)}
      </Mod>
    </div>
  )
}

function Projects() {
  return (
    <div className="cy-page">
      <h1 className="cy-title cy-in"><small>&gt; ls ./projects</small><Scr text="Dự án" /></h1>
      <p className="cy-lead cy-in" style={{ '--d': '.15s' }}>{projects.length} mục — rê chuột để quét thẻ.</p>
      <div className="cy-cards full">{projects.map((p, i) => <Card key={p.name} p={p} i={i} />)}</div>
    </div>
  )
}

function Contact() {
  const rows = [['EMAIL', profile.email, `mailto:${profile.email}`], ['ĐIỆN THOẠI', profile.phone, `tel:${profile.phone}`], ['GITHUB', 'github.com/nhan12062004', profile.github], ['WEBSITE', 'nguyenducchinhnhan.id.vn', profile.website], ['ĐỊA CHỈ', profile.location]]
  return (
    <div className="cy-page">
      <h1 className="cy-title cy-in"><small>&gt; ./contact --open</small><Scr text="Liên hệ" /></h1>
      <p className="cy-lead cy-in" style={{ '--d': '.15s' }}>Có dự án hoặc cơ hội hợp tác? Mở kênh liên lạc với tôi.</p>
      <Mod no="C1" title="KÊNH LIÊN LẠC">
        <div className="cy-rows">
          {rows.map(([k, v, h]) => h
            ? <a key={k} href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><span>{k}</span><b>{v}</b><i>↗</i></a>
            : <div key={k}><span>{k}</span><b>{v}</b></div>)}
        </div>
        <a href={`mailto:${profile.email}`} className="cy-btn pri big">Gửi tín hiệu <i>↗</i></a>
      </Mod>
    </div>
  )
}

function Clock() {
  const [t, setT] = useState(() => new Date())
  useEffect(() => { const i = setInterval(() => setT(new Date()), 1000); return () => clearInterval(i) }, [])
  return <>{t.toLocaleTimeString('vi-VN', { hour12: false, timeZone: 'Asia/Ho_Chi_Minh' })}</>
}

export default function CyberDesign() {
  const { pathname } = useLocation()
  const root = useRef(null)
  const ret = useRef(null)
  const [ready, setReady] = useState(() => { try { return !!sessionStorage.getItem('seen') || matchMedia('(prefers-reduced-motion: reduce)').matches } catch { return true } })
  const [pal, setPal] = useState(false)
  const [wipe, setWipe] = useState(0)
  const prev = useRef(pathname)
  useReveal(ready ? pathname : 'boot')
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }) }, [pathname])
  useEffect(() => { if (prev.current !== pathname) { prev.current = pathname; setWipe((k) => k + 1) } }, [pathname])
  const done = () => { try { sessionStorage.setItem('seen', '1') } catch {} setReady(true) }

  // panel: viền sáng quét theo con trỏ + nghiêng 3D nhẹ cho thẻ [data-fx]
  useEffect(() => {
    const el = root.current
    if (!el || matchMedia('(pointer:coarse)').matches) return
    let cur = null, raf = 0, ev
    const reset = (t) => { t.style.setProperty('--tx', '0deg'); t.style.setProperty('--ty', '0deg') }
    const apply = () => {
      raf = 0
      const t = ev.target.closest?.('[data-fx]')
      if (cur && cur !== t) reset(cur)
      cur = t
      if (!t) return
      const r = t.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top
      t.style.setProperty('--mx', x + 'px'); t.style.setProperty('--my', y + 'px')
      if (t.dataset.fx === 'tilt') { t.style.setProperty('--tx', ((y / r.height - 0.5) * -9).toFixed(2) + 'deg'); t.style.setProperty('--ty', ((x / r.width - 0.5) * 9).toFixed(2) + 'deg') }
    }
    const move = (e) => { ev = e; if (!raf) raf = requestAnimationFrame(apply) }
    const leave = () => { if (cur) reset(cur); cur = null }
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf) }
  }, [])

  // reticle + vệt đuôi + toạ độ, và đồng hồ cuộn HUD
  useEffect(() => {
    const el = ret.current, rootEl = root.current
    const sp = rootEl.querySelector('.cy-prog i'), sn = rootEl.querySelector('.cy-scr b')
    let sraf = 0
    const scroll = () => {
      if (sraf) return
      sraf = requestAnimationFrame(() => {
        sraf = 0
        const max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, scrollY / max) : 0
        if (sp) sp.style.transform = `scaleY(${p.toFixed(3)})`
        if (sn) sn.textContent = String(Math.round(p * 100)).padStart(3, '0')
      })
    }
    addEventListener('scroll', scroll, { passive: true }); scroll()
    if (!el || matchMedia('(pointer:coarse)').matches) return () => removeEventListener('scroll', scroll)
    const dots = [...el.querySelectorAll('.tr')], xy = el.querySelector('.xy')
    const pts = dots.map(() => ({ x: -100, y: -100 }))
    let tx = -100, ty = -100, x = tx, y = ty, raf
    const move = (e) => {
      tx = e.clientX; ty = e.clientY
      el.classList.toggle('hot', !!e.target.closest?.('a,button,input,[data-fx="tilt"]')); el.classList.add('on')
      xy.textContent = `X ${String(Math.round(tx)).padStart(4, '0')}  Y ${String(Math.round(ty)).padStart(4, '0')}`
    }
    const out = () => el.classList.remove('on')
    const tick = () => {
      x += (tx - x) * 0.24; y += (ty - y) * 0.24
      el.style.translate = `${x}px ${y}px`
      let px = x, py = y
      pts.forEach((p, i) => { p.x += (px - p.x) * 0.34; p.y += (py - p.y) * 0.34; dots[i].style.translate = `${p.x - x}px ${p.y - y}px`; px = p.x; py = p.y })
      raf = requestAnimationFrame(tick)
    }
    addEventListener('pointermove', move); document.addEventListener('mouseleave', out); tick()
    return () => { removeEventListener('pointermove', move); document.removeEventListener('mouseleave', out); removeEventListener('scroll', scroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div className="cy" ref={root}>
      <div className="cy-floor" aria-hidden="true" /><Particles /><div className="cy-scan" aria-hidden="true" />
      <div className="cy-ret" ref={ret} aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <b key={i} className="tr" style={{ '--i': i }} />)}<i /><span className="xy">X 0000  Y 0000</span></div>
      <div className="cy-corner tl" aria-hidden="true" /><div className="cy-corner tr" aria-hidden="true" /><div className="cy-corner bl" aria-hidden="true" /><div className="cy-corner br" aria-hidden="true" />
      <div className="cy-prog" aria-hidden="true"><i /></div><div className="cy-scr" aria-hidden="true">SCRL <b>000</b>%</div>
      {!ready && <Boot onDone={done} />}
      {wipe > 0 && <div key={wipe} className="cy-wipe" aria-hidden="true" />}
      <header className={'cy-bar' + (ready ? ' go' : ' wait')}>
        <Link to="/" className="cy-logo"><b><Scr text="My Portfolio" delay={200} /></b><span className="cy-cur" /></Link>
        <nav>{nav.map(([to, l, n]) => <NavLink key={to} to={to} end className={({ isActive }) => 'cy-nl' + (isActive ? ' on' : '')}><em>{n}</em><Scr text={l} /></NavLink>)}</nav>
        <div className="cy-sys">
          <button className="cy-k" onClick={() => setPal(true)} aria-label="Mở bảng lệnh (Ctrl K)" title="Bảng lệnh"><kbd>{isMac ? '⌘K' : 'Ctrl K'}</kbd></button>
          <span className="cy-live"><i />ONLINE</span><span className="cy-clk"><Clock /></span><ModeToggle />
        </div>
      </header>
      {ready && (
        <main key={pathname} className="cy-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      )}
      <footer className="cy-foot"><span>© {new Date().getFullYear()} {profile.name}</span><span>SYS.STATUS // ALL SYSTEMS NOMINAL</span></footer>
      <Palette open={pal} setOpen={setPal} />
    </div>
  )
}
