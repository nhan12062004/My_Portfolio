import { styles } from '../designs/registry.js'
import { useStyle } from '../context/StyleContext.jsx'

// Design style switcher bar (fixed at the bottom, shared by every style)
export default function StyleSwitcher() {
  const { style, setStyle } = useStyle()
  return (
    <div className="styleswitch" role="group" aria-label="Design style">
      <span className="ss-lbl">Style</span>
      {styles.map((s) => (
        <button key={s.id} className={s.id === style ? 'on' : ''} onClick={(e) => setStyle(s.id, e)} aria-pressed={s.id === style}>{s.label}</button>
      ))}
    </div>
  )
}
