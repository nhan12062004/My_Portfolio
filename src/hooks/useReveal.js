import { useEffect } from 'react'

// Gắn thuộc tính data-in cho mọi phần tử .reveal khi cuộn tới.
// Dùng data-attribute (không dùng class) để React render lại không xoá mất trạng thái.
export default function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not([data-in])')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.setAttribute('data-in', ''); io.unobserve(e.target) }
      }),
      { threshold: 0.1 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}
