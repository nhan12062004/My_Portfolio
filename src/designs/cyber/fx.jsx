import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStyle } from '../../context/StyleContext.jsx'
import { profile } from '../../data.js'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const coarse = () => matchMedia('(pointer:coarse)').matches
const GLYPHS = '01<>/\\|[]{}#$%&*+=_ABCDEFXZ'

/* ---------- 1. Text scramble / decode: chạy khi hiện ra trong khung nhìn và khi rê chuột ---------- */
export function Scr({ text, delay = 0, host, className }) {
  const ref = useRef(null)
  const [out, setOut] = useState(text)
  const raf = useRef(0)
  useEffect(() => {
    setOut(text)
    if (reduced()) return
    const el = ref.current
    let busy = false, cool = 0
    const run = () => {
      cancelAnimationFrame(raf.current)
      busy = true
      const t0 = performance.now()
      const n = text.length
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / (380 + n * 34))
        let s = ''
        for (let i = 0; i < n; i++) {
          const c = text[i]
          s += c === ' ' || i < p * n * 1.15 - 1 ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]
        }
        setOut(p >= 1 ? text : s)
        if (p < 1) raf.current = requestAnimationFrame(tick)
        else { busy = false; cool = performance.now() + 900 }
      }
      raf.current = requestAnimationFrame(tick)
    }
    // ẩn trước khi giải mã để không lộ chữ rồi mới xáo
    setOut(text.replace(/[^ ]/g, '·'))
    let started = false
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) { started = true; setTimeout(run, delay) ; io.disconnect() }
    }, { threshold: 0.2 })
    io.observe(el)
    const hostEl = (host && el.closest(host)) || el.parentElement
    const over = () => { if (started && !busy && performance.now() > cool) run() }
    hostEl?.addEventListener('mouseenter', over)
    return () => { io.disconnect(); cancelAnimationFrame(raf.current); hostEl?.removeEventListener('mouseenter', over) }
  }, [text, delay, host])
  return <span ref={ref} className={className} aria-label={text}><span aria-hidden="true">{out}</span></span>
}

/* ---------- 5. Số đếm tăng + thanh dữ liệu nhảy ---------- */
export function Count({ to, pad = 0, dur = 1500 }) {
  const ref = useRef(null)
  const [n, setN] = useState(reduced() ? to : 0)
  useEffect(() => {
    if (reduced()) return
    const from = to > 1000 ? to - 44 : 0
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur)
        setN(from + (to - from) * (1 - Math.pow(1 - p, 3)))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to, dur])
  return <b ref={ref}>{String(Math.round(n)).padStart(pad, '0')}</b>
}

export function Spark({ n = 16 }) {
  const [v, setV] = useState(() => Array.from({ length: n }, () => 0.2 + Math.random() * 0.8))
  useEffect(() => {
    if (reduced()) return
    const id = setInterval(() => {
      if (document.hidden) return
      setV((a) => { const last = a[a.length - 1]; const next = Math.max(0.1, Math.min(1, last + (Math.random() - 0.5) * 0.7)); return [...a.slice(1), next] })
    }, 800)
    return () => clearInterval(id)
  }, [])
  return <div className="cy-spark" aria-hidden="true">{v.map((h, i) => <i key={i} style={{ transform: `scaleY(${h.toFixed(2)})`, opacity: 0.35 + (i / n) * 0.65 }} />)}</div>
}

/* ---------- 3. Canvas: mạng hạt nối dây, né/hút theo con trỏ ---------- */
export function Particles() {
  const cv = useRef(null)
  useEffect(() => {
    const c = cv.current, ctx = c.getContext('2d')
    const still = reduced()
    let w = 0, h = 0, dpr = Math.min(devicePixelRatio || 1, 1.5), parts = [], raf = 0, color = '0,240,255', mx = -999, my = -999, active = true
    const readColor = () => {
      const v = getComputedStyle(document.querySelector('.cy') || document.body).getPropertyValue('--a1').trim()
      const m = v.match(/^#([0-9a-f]{6})$/i)
      if (m) { const n = parseInt(m[1], 16); color = `${n >> 16},${(n >> 8) & 255},${n & 255}` }
    }
    const size = () => {
      w = innerWidth; h = innerHeight
      c.width = w * dpr; c.height = h * dpr; c.style.width = w + 'px'; c.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const N = Math.min(coarse() ? 38 : 80, Math.floor((w * h) / 17000))
      parts = Array.from({ length: N }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: 0.8 + Math.random() * 1.4 }))
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        if (!still) {
          const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy
          if (d2 < 22000) { const d = Math.sqrt(d2) || 1, f = (1 - d / 148) * 0.9; p.vx += (dx / d) * f * 0.12; p.vy += (dy / d) * f * 0.12 }
          p.vx *= 0.985; p.vy *= 0.985
          if (Math.abs(p.vx) < 0.08) p.vx += (Math.random() - 0.5) * 0.02
          if (Math.abs(p.vy) < 0.08) p.vy += (Math.random() - 0.5) * 0.02
          p.x += p.vx; p.y += p.vy
          if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10
          if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10
        }
        ctx.fillStyle = `rgba(${color},.7)`
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill()
      }
      ctx.lineWidth = 1
      for (let i = 0; i < parts.length; i++) {
        const a = parts[i]
        for (let j = i + 1; j < parts.length; j++) {
          const b = parts[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy
          if (d2 < 14400) { ctx.strokeStyle = `rgba(${color},${(1 - d2 / 14400) * 0.22})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke() }
        }
        const dx = a.x - mx, dy = a.y - my, d2 = dx * dx + dy * dy
        if (d2 < 32400) { ctx.strokeStyle = `rgba(255,43,214,${(1 - d2 / 32400) * 0.55})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mx, my); ctx.stroke() }
      }
    }
    const loop = () => { if (active) draw(); raf = requestAnimationFrame(loop) }
    const move = (e) => { mx = e.clientX; my = e.clientY }
    const leave = () => { mx = my = -999 }
    const vis = () => { active = !document.hidden }
    readColor(); size()
    if (still) draw(); else loop()
    const mo = new MutationObserver(() => { readColor(); if (still) draw() })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    addEventListener('resize', size); addEventListener('pointermove', move); document.addEventListener('mouseleave', leave); document.addEventListener('visibilitychange', vis)
    return () => { cancelAnimationFrame(raf); mo.disconnect(); removeEventListener('resize', size); removeEventListener('pointermove', move); document.removeEventListener('mouseleave', leave); document.removeEventListener('visibilitychange', vis) }
  }, [])
  return <canvas ref={cv} className="cy-net" aria-hidden="true" />
}

/* ---------- 1. Boot sequence (chỉ lần đầu mỗi phiên) ---------- */
const BOOT = [
  ['', 'BIOS v2.6.0 ............................ OK'],
  ['OK', 'mount /dev/portfolio'],
  ['OK', 'loading modules: react · node · security'],
  ['OK', 'thiết lập kênh bảo mật TLS 1.3'],
  ['OK', 'biên dịch giao diện HUD'],
  ['>>', 'ACCESS GRANTED — chào mừng'],
]
export function Boot({ onDone }) {
  const [n, setN] = useState(0)
  const [pct, setPct] = useState(0)
  const [out, setOut] = useState(false)
  const done = useRef(false)
  const finish = () => {
    if (done.current) return
    done.current = true
    setOut(true)
    setTimeout(onDone, 750)
  }
  useEffect(() => {
    const t = setInterval(() => setN((k) => Math.min(BOOT.length, k + 1)), 300)
    const p = setInterval(() => setPct((v) => Math.min(100, v + 3 + Math.random() * 5)), 80)
    return () => { clearInterval(t); clearInterval(p) }
  }, [])
  useEffect(() => { if (pct >= 100 && n >= BOOT.length) { const t = setTimeout(finish, 350); return () => clearTimeout(t) } }, [pct, n])
  useEffect(() => {
    const k = () => finish()
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [])
  return (
    <div className={'cy-bt' + (out ? ' out' : '')} onClick={finish} role="presentation">
      <div className="cy-bt-in">
        <p className="cy-bt-h">MY PORTFOLIO // SYSTEM BOOT</p>
        <div className="cy-bt-log">
          {BOOT.slice(0, n).map(([tag, t], i) => (
            <p key={i}>{tag && <b className={tag === '>>' ? 'go' : ''}>[ {tag} ]</b>} {t}</p>
          ))}
          <span className="cy-bt-cur" />
        </div>
        <div className="cy-bt-bar"><i style={{ transform: `scaleX(${Math.min(100, pct) / 100})` }} /></div>
        <p className="cy-bt-p"><span>{String(Math.min(100, Math.round(pct))).padStart(3, '0')}%</span><em>nhấn phím bất kỳ để bỏ qua</em></p>
      </div>
    </div>
  )
}

/* ---------- 4. Command palette ---------- */
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd')
export function Palette({ open, setOpen }) {
  const nav = useNavigate()
  const { mode, setStyle, toggleMode } = useStyle()
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const inp = useRef(null)
  const cmds = useMemo(() => [
    { l: 'go home', h: 'Trang chủ', k: 'trang chu', run: () => nav('/') },
    { l: 'go about', h: 'Giới thiệu', k: 'gioi thieu', run: () => nav('/about') },
    { l: 'go projects', h: 'Dự án', k: 'du an', run: () => nav('/projects') },
    { l: 'go contact', h: 'Liên hệ', k: 'lien he', run: () => nav('/contact') },
    { l: 'style brutal', h: 'Phong cách Brutal', k: 'phong cach', run: () => setStyle('brutal') },
    { l: 'style luxe', h: 'Phong cách Luxe', k: 'phong cach', run: () => setStyle('luxe') },
    { l: 'style glass', h: 'Phong cách Glass', k: 'phong cach', run: () => setStyle('glass') },
    { l: 'theme dark', h: 'Chế độ tối', k: 'che do toi night', run: () => mode !== 'dark' && toggleMode() },
    { l: 'theme light', h: 'Chế độ sáng', k: 'che do sang day', run: () => mode !== 'light' && toggleMode() },
    { l: 'open github', h: 'Mở GitHub', k: 'code', run: () => window.open(profile.github, '_blank', 'noreferrer') },
    { l: 'mail me', h: 'Gửi email', k: 'email lien lac', run: () => { location.href = `mailto:${profile.email}` } },
  ], [mode, nav, setStyle, toggleMode])
  const list = useMemo(() => {
    const t = norm(q).split(/\s+/).filter(Boolean)
    return cmds.filter((c) => { const s = norm(`${c.l} ${c.h} ${c.k}`); return t.every((x) => s.includes(x)) }).slice(0, 8)
  }, [q, cmds])
  useEffect(() => { setSel(0) }, [q])
  useEffect(() => { if (open) { setQ(''); setTimeout(() => inp.current?.focus(), 30) } }, [open])
  useEffect(() => {
    const key = (e) => {
      const el = e.target
      const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o) }
      else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey) { e.preventDefault(); setOpen(true) }
      else if (e.key === 'Escape') setOpen(false)
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [setOpen])
  const run = (c) => { if (!c) return; setOpen(false); setTimeout(c.run, 60) }
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => (s + 1) % Math.max(1, list.length)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => (s - 1 + list.length) % Math.max(1, list.length)) }
    else if (e.key === 'Enter') { e.preventDefault(); run(list[sel]) }
  }
  if (!open) return null
  return (
    <div className="cy-pal" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="cy-pal-box" role="dialog" aria-label="Bảng lệnh">
        <div className="cy-pal-in"><span>&gt;_</span>
          <input ref={inp} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder="gõ lệnh… vd: go projects, style glass, theme light" aria-label="Lệnh" spellCheck="false" autoComplete="off" />
          <kbd>ESC</kbd>
        </div>
        <ul role="listbox">
          {list.map((c, i) => (
            <li key={c.l} role="option" aria-selected={i === sel} className={i === sel ? 'on' : ''} onMouseEnter={() => setSel(i)} onClick={() => run(c)}>
              <b>{c.l}</b><span>{c.h}</span><i>↵</i>
            </li>
          ))}
          {!list.length && <li className="none">Không có lệnh phù hợp</li>}
        </ul>
        <p className="cy-pal-f"><span>↑↓ chọn</span><span>↵ chạy</span><span>esc đóng</span></p>
      </div>
    </div>
  )
}

/* ---------- 8. Radar tương tác: khoá mục tiêu, ping khi bấm, blip phản ứng ---------- */
const BLIPS = [[62, 24, 'REACT'], [28, 62, 'NODE'], [70, 66, 'SEC'], [44, 34, 'SQL']]
export function Radar() {
  const ref = useRef(null)
  const [lock, setLock] = useState(null)
  const [hit, setHit] = useState(-1)
  const [pings, setPings] = useState([])
  const pos = (e) => {
    const r = ref.current.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }
  }
  const move = (e) => {
    const { x, y } = pos(e)
    const dx = x - 50, dy = y - 50
    setLock({ x, y, ang: Math.round(((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360), d: Math.min(99, Math.round(Math.hypot(dx, dy) * 2)) })
    let best = -1, bd = 10
    BLIPS.forEach(([bx, by], i) => { const d = Math.hypot(x - bx, y - by); if (d < bd) { bd = d; best = i } })
    setHit(best)
    ref.current.style.setProperty('--rx', ((x - 50) / 50).toFixed(2)); ref.current.style.setProperty('--ry', ((y - 50) / 50).toFixed(2))
  }
  const leave = () => { setLock(null); setHit(-1); ref.current.style.setProperty('--rx', 0); ref.current.style.setProperty('--ry', 0) }
  const click = (e) => {
    const { x, y } = pos(e), id = Math.random()
    setPings((p) => [...p, { id, x, y }])
    setTimeout(() => setPings((p) => p.filter((q) => q.id !== id)), 1300)
  }
  return (
    <div className="cy-radar" ref={ref} onPointerMove={move} onPointerLeave={leave} onClick={click} aria-hidden="true">
      <div className="ring r1" /><div className="ring r2" /><div className="ring r3" />
      <div className="sweep" /><div className="axis x" /><div className="axis y" />
      {BLIPS.map(([x, y, t], i) => (
        <span key={t} className={'blip' + (hit === i ? ' hit' : '')} style={{ left: x + '%', top: y + '%', animationDelay: i * 1.1 + 's' }}><em>{t}</em></span>
      ))}
      {pings.map((p) => <i key={p.id} className="ping" style={{ left: p.x + '%', top: p.y + '%' }} />)}
      {lock && (
        <div className="lock" style={{ left: lock.x + '%', top: lock.y + '%' }}>
          <i /><span>LOCK {String(lock.ang).padStart(3, '0')}° · {String(lock.d).padStart(2, '0')}</span>
        </div>
      )}
      <em className="tag t1">REACT</em><em className="tag t2">NODE</em><em className="tag t3">SEC</em>
    </div>
  )
}
