import { useStyle } from './context/StyleContext.jsx'
import BrutalDesign from './designs/brutal/Design.jsx'
// Cyber and Glass are hidden (files remain in src/designs/). To re-enable: import the Design, add it to `designs`,
// add it to registry.js and index.html, then render <StyleSwitcher /> from './components/StyleSwitcher.jsx' again.

const designs = { brutal: BrutalDesign }

export default function App() {
  const { style } = useStyle()
  const Design = designs[style] || BrutalDesign
  return <Design key={style} />
}
