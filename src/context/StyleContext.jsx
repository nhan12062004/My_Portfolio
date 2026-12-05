import { createContext, useContext, useLayoutEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import { byId, themeFor } from '../designs/registry.js'

const Ctx = createContext(null)
export const useStyle = () => useContext(Ctx)

// Chạy một cập nhật state bên trong View Transition: vòng tròn loang ra từ nút được bấm
function run(update, ev) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduce) return update()
  let x = innerWidth / 2, y = innerHeight / 2
  if (ev?.currentTarget?.getBoundingClientRect) {
    const r = ev.currentTarget.getBoundingClientRect()
    x = r.left + r.width / 2; y = r.top + r.height / 2
  }
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  document.startViewTransition(() => flushSync(update)).ready.then(() =>
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 900, easing: 'cubic-bezier(.65,0,.2,1)', pseudoElement: '::view-transition-new(root)' }
    )
  )
}

export function StyleProvider({ children }) {
  const [style, setStyleState] = useState(() => byId(document.documentElement.dataset.style).id)
  const [mode, setModeState] = useState(() => (document.documentElement.dataset.mode === 'dark' ? 'dark' : 'light'))
  const theme = themeFor(style, mode)

  // đặt thuộc tính lên <html> ngay trong lúc commit để View Transition chụp đúng trạng thái mới
  useLayoutEffect(() => {
    const h = document.documentElement
    h.dataset.style = style
    h.dataset.mode = mode
    h.dataset.theme = theme.id
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.color)
    try { localStorage.setItem('style', style); localStorage.setItem('mode', mode) } catch {}
  }, [style, mode, theme])

  const value = useMemo(() => ({
    style, mode, theme: theme.id,
    setStyle: (id, e) => { if (id !== style) run(() => setStyleState(id), e) },
    toggleMode: (e) => run(() => setModeState((m) => (m === 'dark' ? 'light' : 'dark')), e),
  }), [style, mode, theme])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
