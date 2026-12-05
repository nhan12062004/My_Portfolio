import { styles } from '../designs/registry.js'
import { useStyle } from '../context/StyleContext.jsx'

// Thanh chuyển phong cách thiết kế (cố định ở đáy, dùng chung cho mọi phong cách)
export default function StyleSwitcher() {
  const { style, setStyle } = useStyle()
  return (
    <div className="styleswitch" role="group" aria-label="Phong cách thiết kế">
      <span className="ss-lbl">Phong cách</span>
      {styles.map((s) => (
        <button key={s.id} className={s.id === style ? 'on' : ''} onClick={(e) => setStyle(s.id, e)} aria-pressed={s.id === style}>{s.label}</button>
      ))}
    </div>
  )
}
