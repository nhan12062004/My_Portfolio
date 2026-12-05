import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { profile, education, experience, skills, certificates, projects } from '../../data.js'
import ModeToggle from '../../components/ModeToggle.jsx'
import useReveal from '../../hooks/useReveal.js'
import { Split, Count, Loader, Lens, Dust, Stack, reduced, fine } from './fx.jsx'
import './glass.css'

const nav = [['/', 'Trang chủ'], ['/about', 'Giới thiệu'], ['/projects', 'Dự án'], ['/contact', 'Liên hệ']]
const allSkills = skills.flatMap((s) => s.items)

// Thẻ kính: nghiêng 3D + vệt sáng + viền phát sáng theo con trỏ (biến CSS đặt cục bộ trên thẻ)
function Tilt({ children, className = '', max = 9, style, as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  const move = (e) => {
    const el = ref.current
    if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
    el.style.setProperty('--ry', ((px - 0.5) * max * 2).toFixed(2) + 'deg')
    el.style.setProperty('--rx', ((0.5 - py) * max * 2).toFixed(2) + 'deg')
    el.style.setProperty('--tx', ((px - 0.5) * 2).toFixed(3))
    el.style.setProperty('--ty', ((py - 0.5) * 2).toFixed(3))
    el.style.setProperty('--gx', (px * 100).toFixed(1) + '%')
    el.style.setProperty('--gy', (py * 100).toFixed(1) + '%')
  }
  const leave = () => {
    const el = ref.current
    if (!el) return
    ;['--rx', '--ry'].forEach((k) => el.style.setProperty(k, '0deg'))
    ;['--tx', '--ty'].forEach((k) => el.style.setProperty(k, '0'))
  }
  return <Tag ref={ref} className={'gl-tilt ' + className} style={style} onPointerMove={move} onPointerLeave={leave} {...rest}>{children}</Tag>
}

function Project({ p, i, wide }) {
  return (
    <Tilt as="article" className={'gl-card reveal' + (wide ? ' wide' : '')} max={wide ? 3 : 9} style={{ '--rd': `${(i % 3) * 90}ms` }}>
      <div className="gl-card-l">
        <div className="gl-card-top"><span className="gl-no">{String(i + 1).padStart(2, '0')}</span><small>{p.period}</small></div>
        <h3>{p.name}</h3>
        {wide && <span className="gl-bignum" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>}
      </div>
      <div className="gl-card-r">
        <p>{p.desc}</p>
        <div className="gl-tags">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
        {(p.github || p.live) && (
          <div className="gl-links">
            {p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
            {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="hi">Xem trực tiếp ↗</a>}
          </div>
        )}
      </div>
    </Tilt>
  )
}

function Panel({ title, children, className = '', i = 0 }) {
  return (
    <section className={'gl-panel reveal ' + className} style={{ '--rd': `${i * 80}ms` }}>
      {title && <h2 className="gl-h2"><Split text={title} /></h2>}
      {children}
    </section>
  )
}

function Home() {
  const stats = [[projects.length, 'Dự án'], [allSkills.length, 'Công nghệ'], [2026, 'Tốt nghiệp']]
  const row = [...allSkills, ...allSkills]
  return (
    <>
      <section className="gl-hero">
        <div className="gl-hero-l">
          <span className="gl-badge gl-in"><i />Sẵn sàng cho cơ hội mới</span>
          <h1 className="gl-name">
            <Split text="Nguyễn Đức" d={0.15} />
            <Split text="Chính Nhân" className="grad" d={0.4} />
          </h1>
          <p className="gl-role gl-in" style={{ '--d': '.5s' }}>{profile.role}</p>
          <p className="gl-intro"><Split text={profile.intro} className="fast" d={0.6} /></p>
          <div className="gl-cta gl-in" style={{ '--d': '.9s' }}>
            <Link to="/projects" className="gl-btn pri">Xem dự án <i>→</i></Link>
            <Link to="/contact" className="gl-btn">Liên hệ</Link>
          </div>
        </div>
        <Tilt className="gl-id gl-in" max={12} style={{ '--d': '.35s' }}>
          <span className="gl-layer l1" aria-hidden="true" /><span className="gl-layer l2" aria-hidden="true" />
          <div className="gl-orbit" aria-hidden="true"><i /><i /><i /></div>
          <div className="gl-avatar"><span>NN</span></div>
          <h3>{profile.name}</h3>
          <p>{profile.role}</p>
          <div className="gl-stats">{stats.map(([n, l]) => <div key={l}><b><Count to={n} /></b><span>{l}</span></div>)}</div>
          <span className="gl-float f1" style={{ '--z': 22 }}>React</span>
          <span className="gl-float f2" style={{ '--z': 30 }}>Node.js</span>
          <span className="gl-float f3" style={{ '--z': 16 }}>Security</span>
        </Tilt>
      </section>

      <div className="gl-marq reveal" aria-hidden="true"><div className="gl-mt">{row.map((s, i) => <span key={i}>{s}</span>)}</div></div>

      <Panel title="Chuyên môn" i={0}>
        <div className="gl-skills">
          {skills.map((s, i) => (
            <Tilt key={s.group} className="gl-sk reveal" max={6} style={{ '--rd': `${i * 90}ms` }}>
              <span className="gl-no">0{i + 1}</span><h4>{s.group}</h4>
              <div className="gl-tags">{s.items.slice(0, 6).map((x) => <span key={x}>{x}</span>)}</div>
            </Tilt>
          ))}
        </div>
      </Panel>

      <Panel title="Dự án nổi bật" i={1}>
        <div className="gl-cards">{projects.slice(0, 3).map((p, i) => <Project key={p.name} p={p} i={i} />)}</div>
        <Link to="/projects" className="gl-more">Xem tất cả dự án →</Link>
      </Panel>
    </>
  )
}

function About() {
  return (
    <div className="gl-page">
      <h1 className="gl-title"><Split text="Giới thiệu" /></h1>
      <p className="gl-lead"><Split text={profile.intro} className="fast" d={0.2} /></p>
      <div className="gl-two">
        <aside className="gl-side">
          <Tilt as="article" className="gl-glasscard reveal" max={4}>
            <h3>{education.school}</h3>
            <p className="gl-sub">{education.degree}</p>
            <p className="gl-sub">{education.period}</p>
            <ul className="gl-ul">{education.points.map((t) => <li key={t}>{t}</li>)}</ul>
          </Tilt>
          <Tilt as="article" className="gl-glasscard reveal" max={4}>
            <h3>Chứng chỉ</h3>
            {certificates.map((c) => <p key={c.name} className="gl-sub">{c.name} — {c.year}</p>)}
          </Tilt>
        </aside>
        <div className="gl-main2">
          {experience.map((e, i) => (
            <Tilt as="article" key={e.company} className="gl-glasscard reveal" max={3} style={{ '--rd': `${i * 80}ms` }}>
              <small className="gl-when">{e.period}</small>
              <h3>{e.role}</h3>
              <p className="gl-sub">{e.company}</p>
              <ul className="gl-ul">{e.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </Tilt>
          ))}
          <Tilt as="article" className="gl-glasscard reveal" max={3}>
            <h3>Kỹ năng</h3>
            {skills.map((s) => (
              <div key={s.group} className="gl-skrow"><b>{s.group}</b><div className="gl-tags">{s.items.map((x) => <span key={x}>{x}</span>)}</div></div>
            ))}
          </Tilt>
        </div>
      </div>
    </div>
  )
}

function Projects() {
  return (
    <div className="gl-page">
      <h1 className="gl-title"><Split text="Dự án" /></h1>
      <p className="gl-lead"><Split text={`${projects.length} dự án — cuộn để các thẻ xếp chồng lên nhau.`} className="fast" d={0.2} /></p>
      <Stack>
        {projects.map((p, i) => (
          <div key={p.name} className="gl-stk" style={{ '--i': i }}>
            <div className="gl-stk-in"><Project p={p} i={i} wide /></div>
          </div>
        ))}
      </Stack>
    </div>
  )
}

function Contact() {
  const rows = [['Điện thoại', profile.phone, `tel:${profile.phone}`], ['GitHub', 'github.com/nhan12062004', profile.github], ['Website', 'nguyenducchinhnhan.id.vn', profile.website], ['Địa chỉ', profile.location]]
  return (
    <div className="gl-page center">
      <h1 className="gl-title"><Split text="Cùng tạo nên điều" /> <Split text="mới" className="grad" d={0.35} /></h1>
      <p className="gl-lead"><Split text="Bạn có dự án hoặc cơ hội hợp tác? Hãy liên hệ với tôi." className="fast" d={0.3} /></p>
      <Tilt className="gl-big reveal" max={4}>
        <a href={`mailto:${profile.email}`} className="gl-mail">{profile.email}</a>
        <div className="gl-crow">
          {rows.map(([l, t, h]) => h
            ? <a key={l} href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><span>{l}</span><b>{t}</b></a>
            : <div key={l}><span>{l}</span><b>{t}</b></div>)}
        </div>
      </Tilt>
    </div>
  )
}

const MAG = '.gl-btn,.mode,.gl-logo,.gl-links a,.gl-more'
const RIP = '.gl-btn,.gl-links a,.gl-nl'

export default function GlassDesign() {
  const { pathname } = useLocation()
  const root = useRef(null)
  const navRef = useRef(null)
  const [loading, setLoading] = useState(() => { try { return !sessionStorage.getItem('seen') && !reduced() } catch { return false } })
  const [ind, setInd] = useState({ x: 0, w: 0, on: false })
  const [sw, setSw] = useState(0)
  const first = useRef(true)
  useReveal(pathname)

  const done = useCallback(() => {
    try { sessionStorage.setItem('seen', '1') } catch {}
    setLoading(false)
    dispatchEvent(new Event('gl-ready'))
  }, [])

  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }) }, [pathname])
  useEffect(() => {
    if (first.current) { first.current = false; return }
    if (!reduced()) setSw((n) => n + 1)
  }, [pathname])
  useEffect(() => {
    if (!loading) return
    const h = document.documentElement, prev = h.style.overflow
    h.style.overflow = 'hidden'
    return () => { h.style.overflow = prev }
  }, [loading])

  // chỉ báo viên thuốc trượt dưới liên kết đang chọn
  useLayoutEffect(() => {
    const place = () => {
      const a = navRef.current?.querySelector('.gl-nl.on')
      if (a) setInd({ x: a.offsetLeft, w: a.offsetWidth, on: true })
    }
    place()
    document.fonts?.ready.then(place)
    addEventListener('resize', place)
    return () => removeEventListener('resize', place)
  }, [pathname])

  // tiến độ cuộn -> biến --sp (aurora trôi + thanh tiến độ); aurora theo con trỏ; nam châm + ripple
  useEffect(() => {
    const el = root.current
    if (!el) return
    let raf = 0
    const sp = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - innerHeight
      el.style.setProperty('--sp', max > 0 ? Math.min(scrollY / max, 1).toFixed(4) : '0')
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(sp) }
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); sp()

    const cleanups = [() => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }]
    const rip = (e) => {
      const t = e.target.closest?.(RIP)
      if (!t || reduced()) return
      const r = t.getBoundingClientRect(), s = document.createElement('span')
      s.className = 'gl-rip'
      s.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px`
      t.appendChild(s)
      s.addEventListener('animationend', () => s.remove())
    }
    addEventListener('pointerdown', rip)
    cleanups.push(() => removeEventListener('pointerdown', rip))

    if (fine() && !reduced()) {
      let tx = 0, ty = 0, x = 0, y = 0, a = 0, cur = null
      const move = (e) => {
        tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5
        const t = e.target.closest?.(MAG)
        if (cur && cur !== t) cur.style.translate = ''
        cur = t || null
        if (t) {
          const r = t.getBoundingClientRect()
          t.style.translate = `${((e.clientX - r.left - r.width / 2) * 0.28).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * 0.4).toFixed(1)}px`
        }
      }
      const tick = () => { x += (tx - x) * 0.05; y += (ty - y) * 0.05; el.style.setProperty('--px', (x * 70).toFixed(1) + 'px'); el.style.setProperty('--py', (y * 70).toFixed(1) + 'px'); a = requestAnimationFrame(tick) }
      addEventListener('pointermove', move, { passive: true }); tick()
      cleanups.push(() => { removeEventListener('pointermove', move); cancelAnimationFrame(a) })
    }
    return () => cleanups.forEach((f) => f())
  }, [])

  return (
    <div className="gl" ref={root} data-load={loading ? '1' : undefined}>
      {loading && <Loader onDone={done} />}
      <div className="gl-aurora" aria-hidden="true"><i className="a1" /><i className="a2" /><i className="a3" /></div>
      <Dust />
      <div className="gl-prog" aria-hidden="true" />
      <Lens />
      {sw > 0 && <div key={sw} className="gl-sweep" aria-hidden="true" onAnimationEnd={() => setSw(0)} />}
      <header className="gl-nav">
        <Link to="/" className="gl-logo"><i />My Portfolio</Link>
        <nav ref={navRef}>
          <span className={'gl-ind' + (ind.on ? ' on' : '')} style={{ width: ind.w, transform: `translateX(${ind.x}px)` }} aria-hidden="true" />
          {nav.map(([to, l]) => <NavLink key={to} to={to} end className={({ isActive }) => 'gl-nl' + (isActive ? ' on' : '')}>{l}</NavLink>)}
        </nav>
        <ModeToggle />
      </header>
      <main key={pathname} className="gl-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <footer className="gl-foot"><span>© {new Date().getFullYear()} {profile.name}</span><span>Thiết kế cho tương lai</span></footer>
    </div>
  )
}
