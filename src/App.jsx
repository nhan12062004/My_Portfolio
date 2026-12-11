import { useStyle } from './context/StyleContext.jsx'
import BrutalDesign from './designs/brutal/Design.jsx'
// Đang ẩn Cyber và Glass (file vẫn còn trong src/designs/). Để bật lại: import Design, thêm vào `designs`,
// thêm vào registry.js và index.html, rồi render lại <StyleSwitcher /> từ './components/StyleSwitcher.jsx'.

const designs = { brutal: BrutalDesign }

export default function App() {
  const { style } = useStyle()
  const Design = designs[style] || BrutalDesign
  return <Design key={style} />
}
