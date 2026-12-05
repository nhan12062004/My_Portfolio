import { useStyle } from './context/StyleContext.jsx'
import StyleSwitcher from './components/StyleSwitcher.jsx'
import BrutalDesign from './designs/brutal/Design.jsx'
import LuxeDesign from './designs/luxe/Design.jsx'
import CyberDesign from './designs/cyber/Design.jsx'
import GlassDesign from './designs/glass/Design.jsx'

const designs = { brutal: BrutalDesign, luxe: LuxeDesign, cyber: CyberDesign, glass: GlassDesign }

export default function App() {
  const { style } = useStyle()
  const Design = designs[style] || BrutalDesign
  return (
    <>
      <Design key={style} />
      <StyleSwitcher />
    </>
  )
}
