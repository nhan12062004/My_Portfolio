import { useEffect, useRef } from 'react'
import { useStyle } from '../../context/StyleContext.jsx'

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export const fine = () => matchMedia('(hover:hover) and (pointer:fine)').matches

// Tách chữ thành từng từ: mỗi từ blur-in + trượt lên lần lượt khi cuộn tới (dùng data-in của useReveal)
export function Split({ text, as: Tag = 'span', className = '', d = 0 }) {
  const words = text.split(' ')
  return (
    <Tag className={'gl-split reveal ' + className} style={{ '--d': d + 's' }} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="gl-w"><span style={{ '--i': i }}>{w}</span></span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}

// Số đếm tăng dần khi xuất hiện (chờ preloader xong)
export function Count({ to }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const num = Number(to)
    if (!el || !Number.isFinite(num) || reduced()) return
    el.textContent = '0'
    let raf, io
    const run = () => {
      const t0 = performance.now(), D = 1700
      const tick = (t) => {
        const p = Math.min((t - t0) / D, 1)
        el.textContent = Math.round(num * (1 - Math.pow(1 - p, 4)))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    const start = () => {
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run() } })
      io.observe(el)
    }
    const loading = !!document.querySelector('.gl[data-load]')
    if (loading) addEventListener('gl-ready', start, { once: true }); else start()
    return () => { removeEventListener('gl-ready', start); io?.disconnect(); cancelAnimationFrame(raf) }
  }, [to])
  return <span ref={ref}>{to}</span>
}

// Preloader: giọt chất lỏng gradient biến hình, đếm %, rồi nở ra làm lộ trang
export function Loader({ onDone }) {
  const num = useRef(null)
  const box = useRef(null)
  useEffect(() => {
    let raf, to
    const t0 = performance.now(), D = 1600
    const tick = (t) => {
      const p = Math.min((t - t0) / D, 1)
      const v = 1 - Math.pow(1 - p, 3)
      if (num.current) num.current.textContent = String(Math.round(v * 100)).padStart(2, '0')
      box.current?.style.setProperty('--p', v.toFixed(3))
      if (p < 1) raf = requestAnimationFrame(tick)
      else { box.current?.classList.add('out'); to = setTimeout(onDone, 1000) }
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); clearTimeout(to) }
  }, [onDone])
  return (
    <div className="gl-loader" ref={box} aria-hidden="true">
      <div className="gl-blob"><i /><i /><i /></div>
      <p className="gl-lc"><b ref={num}>00</b><span>%</span></p>
      <p className="gl-ln">My Portfolio</p>
    </div>
  )
}

// Con trỏ "thấu kính kính": viên kính tròn trễ theo con trỏ, phóng to trên liên kết/thẻ
export function Lens() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !fine() || reduced()) return
    let tx = -100, ty = -100, x = tx, y = ty, raf
    const move = (e) => {
      tx = e.clientX; ty = e.clientY
      const t = e.target
      el.dataset.k = t.closest?.('a,button,[role=switch]') ? 'link' : t.closest?.('.gl-tilt') ? 'card' : ''
      el.classList.add('on')
    }
    const out = () => el.classList.remove('on')
    const tick = () => { x += (tx - x) * 0.18; y += (ty - y) * 0.18; el.style.transform = `translate3d(${x}px,${y}px,0)`; raf = requestAnimationFrame(tick) }
    addEventListener('pointermove', move, { passive: true }); document.addEventListener('mouseleave', out); tick()
    return () => { removeEventListener('pointermove', move); document.removeEventListener('mouseleave', out); cancelAnimationFrame(raf) }
  }, [])
  return <div className="gl-lens" ref={ref} aria-hidden="true"><i /></div>
}

// Bụi sao rất nhẹ (chỉ chế độ tối), hơi tránh con trỏ
export function Dust() {
  const { mode } = useStyle()
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    if (!c) return
    const ctx = c.getContext('2d')
    if (mode !== 'dark') { ctx.clearRect(0, 0, c.width, c.height); return }
    const dpr = Math.min(devicePixelRatio || 1, 1.5)
    let w = 0, h = 0, raf, mx = -999, my = -999
    const N = innerWidth < 700 ? 38 : 80
    const P = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.5 + 0.4, s: Math.random() * 0.00006 + 0.00002, ph: Math.random() * 6.28, k: Math.random() }))
    const size = () => { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    size()
    const cols = ['255,255,255', '140,200,255', '210,170,255']
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      for (const p of P) {
        p.y -= p.s * 16; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random() }
        let x = p.x * w + Math.sin(t * 0.0003 + p.ph) * 14, y = p.y * h
        const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy
        let boost = 0
        if (d2 < 14400) { const f = 1 - Math.sqrt(d2) / 120; x += dx * f * 0.35; y += dy * f * 0.35; boost = f }
        const a = (0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.002 + p.ph))) * (0.5 + p.k * 0.5) + boost * 0.4
        ctx.fillStyle = `rgba(${cols[(p.k * 3) | 0]},${Math.min(a, 1).toFixed(3)})`
        ctx.beginPath(); ctx.arc(x, y, p.r + boost * 1.2, 0, 6.283); ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    const move = (e) => { mx = e.clientX; my = e.clientY }
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduced()) raf = requestAnimationFrame(draw) }
    if (reduced()) draw(0); else raf = requestAnimationFrame(draw)
    addEventListener('resize', size); addEventListener('pointermove', move, { passive: true }); document.addEventListener('visibilitychange', vis)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move); document.removeEventListener('visibilitychange', vis) }
  }, [mode])
  return <canvas className="gl-dust" ref={ref} aria-hidden="true" />
}

// Chồng thẻ dính: thẻ cũ thu nhỏ + tối dần khi thẻ sau phủ lên
export function Stack({ children }) {
  const ref = useRef(null)
  useEffect(() => {
    const root = ref.current
    if (!root || reduced()) return
    const items = [...root.children]
    let raf = 0
    const upd = () => {
      raf = 0
      const rs = items.map((it) => it.getBoundingClientRect())
      const tops = items.map((it) => parseFloat(getComputedStyle(it).top) || 0)
      items.forEach((it, i) => {
        let p = 0
        if (rs[i + 1]) p = Math.min(Math.max(1 - (rs[i + 1].top - tops[i + 1]) / (rs[i].height * 0.85), 0), 1)
        it.style.setProperty('--sc', (1 - p * 0.07).toFixed(4))
        it.style.setProperty('--dk', (p * 0.55).toFixed(3))
      })
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(upd) }
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); upd()
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])
  return <div className="gl-stack" ref={ref}>{children}</div>
}
