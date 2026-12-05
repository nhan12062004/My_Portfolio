import { useStyle } from '../context/StyleContext.jsx'

// Nút chuyển chế độ sáng / tối (dùng chung, mỗi phong cách tự tạo kiểu riêng cho .mode)
export default function ModeToggle({ label = false }) {
  const { mode, toggleMode } = useStyle()
  const dark = mode === 'dark'
  return (
    <button className="mode" onClick={toggleMode} role="switch" aria-checked={dark} aria-label={dark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'} title={dark ? 'Chế độ sáng' : 'Chế độ tối'}>
      <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7" /></svg>
      <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" /></svg>
      {label && <span>{dark ? 'Tối' : 'Sáng'}</span>}
    </button>
  )
}
