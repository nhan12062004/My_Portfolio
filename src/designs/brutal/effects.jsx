import { useEffect, useRef, useState } from 'react'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const fine = () => matchMedia('(pointer:fine)').matches
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

/* ───────── 1. Preloader: 4 color blocks fill the screen, then slide up ───────── */
export function Boot({ onDone }) {
  const [n, setN] = useState(0)
  const [out, setOut] = useState(false)
  const [gone, setGone] = useState(false)
  useEffect(() => {
    try { sessionStorage.setItem('br-boot', '1') } catch {}
    let raf, t0 = performance.now()
    const tick = (t) => {
      const p = clamp((t - t0) / 1150, 0, 1)
      setN(Math.round((1 - Math.pow(1 - p, 2.2)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else { setOut(true); onDone?.(); setTimeout(() => setGone(true), 1000) }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  if (gone) return null
  return (
    <div className={'br-boot' + (out ? ' out' : '')} aria-hidden="true">
      {[0, 1, 2, 3].map((i) => <i key={i} style={{ '--i': i }} />)}
      <div className="br-boot-box"><b>My Portfolio</b><span>{String(n).padStart(3, '0')}%</span><u style={{ '--p': n / 100 }} /></div>
    </div>
  )
}

/* ───────── 2. Page transition: colored stripes sweep across ───────── */
export function Wipe({ label }) {
  const [gone, setGone] = useState(false)
  useEffect(() => { const t = setTimeout(() => setGone(true), 1250); return () => clearTimeout(t) }, [])
  if (gone) return null
  return (
    <div className="br-wipe" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ '--i': i }} />)}
      <b>{label}</b>
    </div>
  )
}

/* ───────── 3. Per-letter text: bounces in, and each letter bounces on hover ───────── */
export function Split({ text, delay = 0 }) {
  let k = 0
  return (
    <span className="br-split" aria-label={text}>
      {text.split(' ').map((w, wi, arr) => (
        <span key={wi} aria-hidden="true">
          <span className="br-w">
            {[...w].map((c) => {
              const i = k++
              return <span key={i} className="br-ch" style={{ '--i': i, '--k': i % 4, '--bd': delay + 's' }}><span>{c}</span></span>
            })}
          </span>
          {wi < arr.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  )
}

/* ───────── 4. Counter that counts up when scrolled into view ───────── */
export function CountUp({ to, from = 0, suffix = '' }) {
  const ref = useRef(null)
  const [v, setV] = useState(() => (reduced() ? to : from))
  useEffect(() => {
    if (reduced()) return
    const el = ref.current
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now(), dur = 1400
      const tick = (t) => {
        const p = clamp((t - t0) / dur, 0, 1)
        setV(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to, from])
  return <span ref={ref}>{v}{suffix}</span>
}

/* ───────── 5. Tape strip: speed & direction follow scroll velocity and direction ───────── */
export function Tape({ items, rev }) {
  const track = useRef(null)
  const row = [...items, ...items]
  useEffect(() => {
    const el = track.current
    if (!el || reduced()) return
    let x = 0, half = 0, dir = 1, dirT = 1, sv = 0, hover = false, raf
    let last = scrollY, prev = performance.now()
    const measure = () => { half = el.scrollWidth / 2 }
    measure()
    const ro = new ResizeObserver(measure); ro.observe(el)
    const wrap = el.parentElement
    const on = () => { hover = true }, off = () => { hover = false }
    wrap.addEventListener('pointerenter', on); wrap.addEventListener('pointerleave', off)
    const tick = (now) => {
      const dt = Math.min(0.05, (now - prev) / 1000); prev = now
      const d = scrollY - last; last = scrollY
      if (Math.abs(d) > 0.5) dirT = d > 0 ? 1 : -1
      sv += (Math.min(Math.abs(d) / Math.max(dt, 0.001), 2600) - sv) * Math.min(1, dt * 7)
      dir += (dirT - dir) * Math.min(1, dt * 2.6)
      const sign = rev ? -1 : 1
      let speed = sign * dir * (70 + sv * 0.55)
      if (hover) speed *= 0.12
      x = (((x + speed * dt) % half) + half) % half
      const skew = clamp(-sv * 0.0045 * dir * sign, -9, 9)
      el.style.transform = `translate3d(${-x}px,0,0) skewX(${skew.toFixed(2)}deg)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); wrap.removeEventListener('pointerenter', on); wrap.removeEventListener('pointerleave', off) }
  }, [rev])
  return (
    <div className={'br-tape' + (rev ? ' rev' : '')} data-cur="WHOOSH" aria-hidden="true">
      <div className="br-track" ref={track}>{row.map((t, i) => <span key={i}>{t}<b>✱</b></span>)}</div>
    </div>
  )
}

/* ───────── 6. Draggable background shapes: fling, bounce, dodge the cursor ───────── */
const SHAPES = [
  { c: 's1', w: 92, fx: 0.93, fy: 0.3, svg: <polygon points="50,2 61,35 96,35 68,56 79,90 50,70 21,90 32,56 4,35 39,35" /> },
  { c: 's2', w: 70, fx: 0.02, fy: 0.62, svg: <circle cx="50" cy="50" r="42" /> },
  { c: 's3', w: 130, fx: 0.86, fy: 0.78, svg: <path d="M2 20 Q 17 2 32 20 T 62 20 T 92 20 T 118 20" />, vb: '0 0 120 40' },
  { c: 's4', w: 64, fx: 0.05, fy: 0.16, svg: <rect x="14" y="14" width="72" height="72" /> },
]
export function Shapes() {
  const refs = useRef([])
  useEffect(() => {
    if (reduced() || !fine()) return
    const st = SHAPES.map((s, i) => ({ x: s.fx * innerWidth - s.w / 2, y: s.fy * innerHeight, vx: 0, vy: 0, r: i * 40, vr: (i % 2 ? -1 : 1) * (14 + i * 4), h: s.c === 's3' ? s.w / 3 : s.w, w: s.w, drag: false, t: i * 2 }))
    const mouse = { x: -999, y: -999 }
    const pm = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    addEventListener('pointermove', pm)
    const cleanups = []
    refs.current.forEach((el, i) => {
      if (!el) return
      const s = st[i]
      let lx = 0, ly = 0, lt = 0, gx = 0, gy = 0
      const down = (e) => { s.drag = true; s.vx = s.vy = 0; gx = e.clientX - s.x; gy = e.clientY - s.y; lx = e.clientX; ly = e.clientY; lt = performance.now(); el.setPointerCapture(e.pointerId); el.classList.add('grab') }
      const move = (e) => {
        if (!s.drag) return
        const now = performance.now(), dt = Math.max(1, now - lt) / 1000
        s.vx = s.vx * 0.5 + ((e.clientX - lx) / dt) * 0.5; s.vy = s.vy * 0.5 + ((e.clientY - ly) / dt) * 0.5
        lx = e.clientX; ly = e.clientY; lt = now
        s.x = e.clientX - gx; s.y = e.clientY - gy
      }
      const up = () => { s.drag = false; el.classList.remove('grab'); s.vx = clamp(s.vx, -1800, 1800); s.vy = clamp(s.vy, -1800, 1800); s.vr = s.vx * 0.12 }
      el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
      cleanups.push(() => { el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up) })
    })
    let raf, prev = performance.now()
    const tick = (now) => {
      const dt = Math.min(0.04, (now - prev) / 1000); prev = now
      const W = innerWidth, H = innerHeight
      st.forEach((s, i) => {
        const el = refs.current[i]
        if (!el) return
        s.t += dt
        if (!s.drag) {
          // dodge the cursor
          const cx = s.x + s.w / 2, cy = s.y + s.h / 2, dx = cx - mouse.x, dy = cy - mouse.y, d = Math.hypot(dx, dy)
          if (d < 130 && d > 1) { const f = (1 - d / 130) * 900 * dt; s.vx += (dx / d) * f; s.vy += (dy / d) * f }
          s.vx += Math.sin(s.t * 0.7 + i) * 14 * dt; s.vy += Math.cos(s.t * 0.6 + i * 2) * 14 * dt
          s.x += s.vx * dt; s.y += s.vy * dt
          const k = Math.exp(-1.1 * dt); s.vx *= k; s.vy *= k
          s.vr += (((i % 2 ? -1 : 1) * 16) - s.vr) * Math.min(1, dt * 0.8)
          s.r += s.vr * dt
          if (s.x < 0) { s.x = 0; s.vx = Math.abs(s.vx) * 0.65 } if (s.x > W - s.w) { s.x = W - s.w; s.vx = -Math.abs(s.vx) * 0.65 }
          if (s.y < 70) { s.y = 70; s.vy = Math.abs(s.vy) * 0.65 } if (s.y > H - s.h - 80) { s.y = H - s.h - 80; s.vy = -Math.abs(s.vy) * 0.65 }
        }
        el.style.transform = `translate3d(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px,0) rotate(${s.r.toFixed(1)}deg)`
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', pm); cleanups.forEach((f) => f()) }
  }, [])
  return (
    <div className="br-shapes" aria-hidden="true">
      {SHAPES.map((s, i) => (
        <svg key={s.c} ref={(el) => (refs.current[i] = el)} className={'sh ' + s.c} data-cur="DRAG" viewBox={s.vb || '0 0 100 100'}
          style={{ left: 0, top: 0, width: s.w, transform: `translate3d(${s.fx * 100}vw,${s.fy * 100}vh,0)` }}>{s.svg}</svg>
      ))}
    </div>
  )
}

/* ───────── 7. Shape confetti ───────── */
function confetti(root, x, y) {
  const cs = getComputedStyle(root)
  const cols = ['--accent', '--a2', '--a3', '--a4'].map((v) => cs.getPropertyValue(v).trim() || '#ffdd33')
  const line = cs.getPropertyValue('--line').trim() || '#000'
  for (let i = 0; i < 26; i++) {
    const el = document.createElement('i')
    const s = 9 + Math.random() * 11, type = i % 3
    el.className = 'br-cf t' + type
    el.style.cssText = `left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${cols[i % 4]};border:2px solid ${line}`
    root.appendChild(el)
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4, v = 120 + Math.random() * 260
    const dx = Math.cos(a) * v, up = Math.sin(a) * v, rot = (Math.random() - 0.5) * 900
    const anim = el.animate([
      { transform: 'translate(-50%,-50%) scale(.2) rotate(0deg)', opacity: 1 },
      { transform: `translate(calc(-50% + ${dx * 0.6}px),calc(-50% + ${up}px)) scale(1) rotate(${rot * 0.5}deg)`, opacity: 1, offset: 0.4 },
      { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${up + 300 + Math.random() * 200}px)) scale(.9) rotate(${rot}deg)`, opacity: 0 },
    ], { duration: 950 + Math.random() * 500, easing: 'cubic-bezier(.25,.7,.4,1)' })
    anim.onfinish = () => el.remove()
  }
}

/* ───────── 8-10. Block cursor, magnetic buttons, tilt cards + directional shadow, click confetti ───────── */
export function useFX(rootRef, curRef) {
  useEffect(() => {
    const root = rootRef.current, cur = curRef.current
    if (!root) return
    const noMotion = reduced()
    const onClick = (e) => {
      if (noMotion) return
      const t = e.target.closest?.('.br-btn.pri,.br-logo,[data-confetti]')
      if (t) confetti(root, e.clientX, e.clientY)
    }
    root.addEventListener('click', onClick)
    if (noMotion || !fine() || !cur) return () => root.removeEventListener('click', onClick)

    root.classList.add('nocur')
    const lab = cur.querySelector('b')
    let mx = -100, my = -100, x = mx, y = my, rot = 0, moved = false, target = null, label = '', tiltEl = null, raf
    const mags = new Map()
    const onMove = (e) => { mx = e.clientX; my = e.clientY; target = e.target; moved = true; cur.classList.add('on') }
    const onLeave = () => cur.classList.remove('on')
    const onDown = () => cur.classList.add('down'), onUp = () => cur.classList.remove('down')
    addEventListener('pointermove', onMove, { passive: true }); document.addEventListener('mouseleave', onLeave)
    addEventListener('pointerdown', onDown); addEventListener('pointerup', onUp)

    const resetTilt = (el) => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); el.style.removeProperty('--sx'); el.style.removeProperty('--sy') }
    const handle = () => {
      const t = target
      if (!t?.closest) return
      const over = t.closest('.styleswitch')
      cur.classList.toggle('off', !!over)
      // cursor label
      let l = ''
      const d = t.closest('[data-cur]')
      if (d) l = d.getAttribute('data-cur')
      else if (t.closest('a[href]')) l = 'OPEN'
      else if (t.closest('button')) l = 'CLICK'
      if (l !== label) { label = l; lab.textContent = l; cur.classList.toggle('lab', !!l); if (l) { lab.style.animation = 'none'; void lab.offsetWidth; lab.style.animation = '' } }
      // tilt cards
      const card = t.closest('[data-tilt]')
      if (card !== tiltEl) { if (tiltEl) resetTilt(tiltEl); tiltEl = card }
      if (card) {
        const r = card.getBoundingClientRect(), px = clamp((mx - r.left) / r.width, 0, 1), py = clamp((my - r.top) / r.height, 0, 1)
        card.style.setProperty('--ry', ((px - 0.5) * 12).toFixed(2) + 'deg')
        card.style.setProperty('--rx', ((0.5 - py) * 10).toFixed(2) + 'deg')
        card.style.setProperty('--sx', (13 + (0.5 - px) * 24).toFixed(1) + 'px')
        card.style.setProperty('--sy', (13 + (0.5 - py) * 24).toFixed(1) + 'px')
      }
      // magnetic buttons
      const list = root.querySelectorAll('.br-btn,.br .mode,.br-logo')
      const reads = []
      list.forEach((el) => {
        const m = mags.get(el) || { tx: 0, ty: 0 }
        const r = el.getBoundingClientRect()
        const cx = r.left + r.width / 2 - m.tx, cy = r.top + r.height / 2 - m.ty
        reads.push([el, m, cx, cy, Math.max(r.width, r.height) / 2])
      })
      reads.forEach(([el, m, cx, cy, rad]) => {
        const dx = mx - cx, dy = my - cy, dist = Math.hypot(dx, dy), reach = rad + 46
        const on = dist < reach
        const tx = on ? dx * 0.32 : 0, ty = on ? dy * 0.32 : 0
        if (tx !== m.tx || ty !== m.ty) { m.tx = tx; m.ty = ty; el.style.translate = `${tx.toFixed(1)}px ${ty.toFixed(1)}px` }
        mags.set(el, m)
      })
    }
    const tick = () => {
      if (moved) { moved = false; handle() }
      const vx = mx - x
      x += vx * 0.28; y += (my - y) * 0.28
      rot += (clamp(vx * 1.6, -40, 40) - rot) * 0.2
      cur.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`
      cur.style.setProperty('--rot', rot.toFixed(1) + 'deg')
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf); root.removeEventListener('click', onClick); root.classList.remove('nocur')
      removeEventListener('pointermove', onMove); document.removeEventListener('mouseleave', onLeave)
      removeEventListener('pointerdown', onDown); removeEventListener('pointerup', onUp)
      mags.forEach((_, el) => { el.style.translate = '' }); if (tiltEl) resetTilt(tiltEl)
    }
  }, [])
}

/* ───────── 11. Scroll progress bar (top of the page) ───────── */
export function ScrollBar() {
  const bar = useRef(null)
  useEffect(() => {
    const el = bar.current
    let raf
    const upd = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - innerHeight
      el.style.transform = `scaleX(${max > 0 ? clamp(scrollY / max, 0, 1) : 0})`
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(upd) }
    upd()
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [])
  return <div className="br-prog" aria-hidden="true"><i ref={bar} /></div>
}

/* ───────── 12. Typewriter: types and erases a list of phrases ───────── */
export function Typer({ words }) {
  const [txt, setTxt] = useState(() => (reduced() ? words[0] : ''))
  useEffect(() => {
    if (reduced()) return
    let w = 0, c = 0, del = false, t
    const step = () => {
      const word = words[w]
      c += del ? -1 : 1
      setTxt(word.slice(0, c))
      let wait = del ? 28 : 70
      if (!del && c === word.length) { del = true; wait = 1500 }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 350 }
      t = setTimeout(step, wait)
    }
    t = setTimeout(step, 900)
    return () => clearTimeout(t)
  }, [words])
  return <span className="br-typer">{txt}<i /></span>
}

/* ───────── 13. Rotating text badge (SVG textPath) ───────── */
export function SpinBadge({ text, center }) {
  return (
    <div className="br-badge" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="ring">
        <defs><path id="br-circ" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" /></defs>
        <text><textPath href="#br-circ" textLength="283">{text}</textPath></text>
      </svg>
      <b>{center}</b>
    </div>
  )
}

/* ───────── 14. Back-to-top button: appears after scrolling ───────── */
export function ToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(scrollY > 600)
    on(); addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <button type="button" className={'br-top br-btn' + (show ? ' on' : '')} aria-label="Back to top" data-cur="TOP"
      onClick={() => scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })}>↑</button>
  )
}

/* ───────── 15. Copy-to-clipboard button with feedback ───────── */
export function CopyBtn({ text, className = '', children }) {
  const [done, setDone] = useState(false)
  const copy = async (e) => {
    e.preventDefault(); e.stopPropagation()
    try { await navigator.clipboard.writeText(text) } catch {
      const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy') } catch {} t.remove()
    }
    setDone(true); setTimeout(() => setDone(false), 1800)
  }
  return <button type="button" className={className} onClick={copy} data-confetti>{done ? 'Copied ✓' : children}</button>
}
