import { useEffect, useRef, useState } from 'react'

export const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const coarse = () => matchMedia('(pointer:coarse)').matches
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']
export const roman = ROMAN

/* (1) Preloader: chữ "My Portfolio" vẽ nét vàng, rồi tấm rèm nhung kéo lên */
export function Preloader({ onDone }) {
  const [out, setOut] = useState(false)
  useEffect(() => {
    try { sessionStorage.setItem('seen', '1') } catch {}
    document.body.style.overflow = 'hidden'
    const a = setTimeout(() => setOut(true), 2700)
    const b = setTimeout(() => { document.body.style.overflow = ''; onDone() }, 3900)
    return () => { clearTimeout(a); clearTimeout(b); document.body.style.overflow = '' }
  }, [onDone])
  return (
    <div className={'lx-pre' + (out ? ' out' : '')} aria-hidden="true">
      <svg viewBox="0 0 640 150" className="lx-pre-svg">
        <text x="320" y="98" textAnchor="middle">My Portfolio</text>
      </svg>
      <p>Nguyễn Đức Chính Nhân</p>
      <div className="lx-pre-bar"><i /></div>
    </div>
  )
}

/* (2) Tách từ, mỗi từ trượt lên từ sau mặt nạ — kích hoạt bằng data-in (useReveal) */
export function Split({ text, className = '', sd = 0, step = 70 }) {
  const words = text.split(' ')
  return (
    <span className={'lx-split reveal ' + className} style={{ '--sd': `${sd}ms`, '--st': `${step}ms` }} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="w"><span style={{ '--i': i }}>{w}</span></span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  )
}

/* (9) Chữ số La Mã “xoay số” rồi dừng ở đúng chương khi cuộn tới */
export function Numeral({ no }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reduced()) return
    let timer
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      let n = 0
      timer = setInterval(() => {
        n++
        if (n >= 12) { clearInterval(timer); el.textContent = no; return }
        el.textContent = ROMAN[(n * 3 + no.length) % ROMAN.length]
      }, 55)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); clearInterval(timer) }
  }, [no])
  return <span ref={ref}>{no}</span>
}

/* (3)(4)(5) Con trỏ vàng + nhãn, thẻ xem trước dự án, nút từ tính — một vòng rAF chung */
export function Pointer({ items }) {
  const cur = useRef(null), dot = useRef(null), ring = useRef(null), lab = useRef(null), pv = useRef(null)
  const [idx, setIdx] = useState(-1)

  useEffect(() => {
    if (coarse()) return
    const root = cur.current.closest('.lx')
    let tx = -200, ty = -200, dx = tx, dy = ty, rx = tx, ry = ty, px = tx, py = ty, rot = 0
    let raf = 0, mag = null, curIdx = -1, seen = false

    const resetMag = () => { if (mag) { mag.style.setProperty('--mx', '0px'); mag.style.setProperty('--my', '0px'); mag = null } }
    const move = (e) => {
      tx = e.clientX; ty = e.clientY
      cur.current.classList.add('vis')
      if (!seen) { seen = true; root.classList.add('lx-cc'); dx = rx = px = tx; dy = ry = py = ty }
      const t = e.target
      const el = t.closest ? t : t.parentElement
      const hot = !!el?.closest('a,button,[data-hot]')
      const lbEl = el?.closest('[data-cursor]')
      const pvEl = el?.closest('[data-pv]')
      cur.current.classList.toggle('hot', hot && !lbEl)
      cur.current.classList.toggle('lab', !!lbEl)
      lab.current.textContent = lbEl ? lbEl.dataset.cursor : lab.current.textContent
      const n = pvEl ? +pvEl.dataset.pv : -1
      if (n !== curIdx) { curIdx = n; setIdx(n) }
      const m = el?.closest('[data-mag]')
      if (m !== mag) { resetMag(); mag = m }
      if (m) {
        const r = m.getBoundingClientRect()
        m.style.setProperty('--mx', ((e.clientX - (r.left + r.width / 2)) * 0.3).toFixed(1) + 'px')
        m.style.setProperty('--my', ((e.clientY - (r.top + r.height / 2)) * 0.3).toFixed(1) + 'px')
      }
    }
    const leave = (e) => {
      if (e.relatedTarget) return
      cur.current.classList.remove('vis'); curIdx = -1; setIdx(-1); resetMag()
    }
    const down = () => cur.current.classList.add('down')
    const up = () => cur.current.classList.remove('down')

    const tick = () => {
      dx += (tx - dx) * 0.55; dy += (ty - dy) * 0.55
      rx += (tx - rx) * 0.16; ry += (ty - ry) * 0.16
      const w = pv.current ? pv.current.offsetWidth : 300
      const side = tx > innerWidth - w - 80 ? -(w + 34) : 34
      const gx = tx + side, gy = Math.min(Math.max(ty - 60, 90), innerHeight - 330)
      const ox = px; px += (gx - px) * 0.11; py += (gy - py) * 0.11
      rot += ((Math.max(-7, Math.min(7, (px - ox) * 1.6))) - rot) * 0.15
      dot.current.style.translate = `${dx}px ${dy}px`
      ring.current.style.translate = `${rx}px ${ry}px`
      if (pv.current) { pv.current.style.translate = `${px}px ${py}px`; pv.current.style.rotate = `${rot.toFixed(2)}deg` }
      raf = requestAnimationFrame(tick)
    }
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) tick() }
    addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerout', leave)
    addEventListener('pointerdown', down); addEventListener('pointerup', up)
    document.addEventListener('visibilitychange', vis)
    tick()
    return () => {
      cancelAnimationFrame(raf); resetMag(); root.classList.remove('lx-cc')
      removeEventListener('pointermove', move); document.removeEventListener('pointerout', leave)
      removeEventListener('pointerdown', down); removeEventListener('pointerup', up)
      document.removeEventListener('visibilitychange', vis)
    }
  }, [])

  const p = items[idx]
  return (
    <>
      <div className="lx-cur" ref={cur} aria-hidden="true">
        <i className="dot" ref={dot} />
        <i className="ring" ref={ring}><span ref={lab} /></i>
      </div>
      <aside className={'lx-pv' + (p ? ' on' : '')} ref={pv} aria-hidden="true">
        {p && (
          <div className="in" key={idx}>
            <span className="no">{ROMAN[idx]}</span>
            <h4>{p.name}</h4>
            <p>{p.desc}</p>
            <div className="tg">{p.tech.join(' · ')}</div>
            <small>{p.period}</small>
          </div>
        )}
      </aside>
    </>
  )
}

/* (6)(7) Thanh tiến trình cuộn + chương hiện tại; đồng thời ghi --sy/--sp cho parallax */
export function ScrollFx({ pathname }) {
  const [chap, setChap] = useState(null)
  const last = useRef(null)
  useEffect(() => {
    const root = document.querySelector('.lx')
    if (!root) return
    let raf = 0
    const run = () => {
      raf = 0
      const y = scrollY, max = Math.max(1, document.documentElement.scrollHeight - innerHeight)
      root.style.setProperty('--sy', Math.min(y, 1400).toFixed(0))
      root.style.setProperty('--sp', Math.min(1, y / max).toFixed(4))
      let found = null
      document.querySelectorAll('.lx-row[data-no]').forEach((r) => {
        const b = r.getBoundingClientRect()
        if (b.top < innerHeight * 0.5 && b.bottom > innerHeight * 0.3) found = { no: r.dataset.no, label: r.dataset.label }
      })
      const key = found ? found.no + found.label : null
      if (key !== last.current) { last.current = key; setChap(found) }
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(run) }
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    on(); const t = setTimeout(on, 400)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); clearTimeout(t) }
  }, [pathname])
  return (
    <div className="lx-rail" aria-hidden="true">
      <div className="lx-chap">{chap ? <><span className="n" key={chap.no + chap.label}>{chap.no}</span><small key={chap.label}>{chap.label}</small></> : <span className="n dim">◆</span>}</div>
      <div className="lx-track"><i /></div>
    </div>
  )
}

/* (7) Bụi vàng trôi rất chậm, hơi tránh con trỏ; dừng khi tab ẩn / reduced-motion */
export function Dust() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    if (!cv || reduced()) return
    const ctx = cv.getContext('2d')
    let w = 0, h = 0, dpr = 1, raf = 0, rgb = '201,168,92', mx = -999, my = -999, t0 = performance.now()
    const readColor = () => {
      const c = getComputedStyle(cv.closest('.lx')).getPropertyValue('--gold').trim()
      const m = /^#?([0-9a-f]{6})$/i.exec(c)
      if (m) { const n = parseInt(m[1], 16); rgb = `${n >> 16},${(n >> 8) & 255},${n & 255}` }
    }
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 1.5); const bx = cv.parentElement.getBoundingClientRect(); w = Math.round(bx.width) || innerWidth; h = Math.round(bx.height) || innerHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    const N = innerWidth < 700 ? 26 : 56
    const P = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), r: 0.5 + Math.random() * 1.3, v: 0.05 + Math.random() * 0.17, ph: Math.random() * 6.28, sp: 0.0004 + Math.random() * 0.0008, a: 0.25 + Math.random() * 0.55, ox: 0, oy: 0 }))
    const frame = (t) => {
      ctx.clearRect(0, 0, w, h)
      const dt = Math.min(2, (t - t0) / 16.67); t0 = t
      for (const p of P) {
        p.y -= (p.v * dt) / h * 1.6
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random() }
        const bx = p.x * w + Math.sin(t * p.sp + p.ph) * 18, by = p.y * h
        const ddx = bx + p.ox - mx, ddy = by + p.oy - my, d2 = ddx * ddx + ddy * ddy
        if (d2 < 14400) { const d = Math.sqrt(d2) || 1, f = (120 - d) / 120; p.ox += (ddx / d) * f * 2.2; p.oy += (ddy / d) * f * 2.2 }
        p.ox *= 0.94; p.oy *= 0.94
        const al = p.a * (0.55 + 0.45 * Math.sin(t * 0.0018 + p.ph))
        ctx.beginPath(); ctx.arc(bx + p.ox, by + p.oy, p.r, 0, 6.283)
        ctx.fillStyle = `rgba(${rgb},${al.toFixed(3)})`; ctx.fill()
      }
      raf = requestAnimationFrame(frame)
    }
    const start = () => { cancelAnimationFrame(raf); t0 = performance.now(); if (!document.hidden) raf = requestAnimationFrame(frame) }
    const move = (e) => { mx = e.clientX; my = e.clientY }
    readColor(); size(); start()
    const mo = new MutationObserver(readColor)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    addEventListener('resize', size); addEventListener('pointermove', move, { passive: true }); document.addEventListener('visibilitychange', start)
    return () => { cancelAnimationFrame(raf); mo.disconnect(); removeEventListener('resize', size); removeEventListener('pointermove', move); document.removeEventListener('visibilitychange', start) }
  }, [])
  return <div className="lx-dust" aria-hidden="true"><canvas ref={ref} /></div>
}

/* (8) Rèm chuyển trang: phủ nền rồi kéo lên, hiện tên trang bằng chữ italic */
export function Veil({ label }) {
  return <div className="lx-veil" aria-hidden="true"><span>{label}</span></div>
}
