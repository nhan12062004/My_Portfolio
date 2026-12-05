// Danh sách phong cách thiết kế; mỗi phong cách có một bảng màu sáng và một bảng màu tối
export const styles = [
  { id: 'brutal', label: 'Brutal', themes: [
    { id: 'bwhite', mode: 'light', color: '#fffdf4' },
    { id: 'bblack', mode: 'dark', color: '#121212' },
  ] },
  { id: 'luxe', label: 'Luxe', themes: [
    { id: 'livory', mode: 'light', color: '#f5efe3' },
    { id: 'lnoir', mode: 'dark', color: '#0b0b0c' },
  ] },
  { id: 'cyber', label: 'Cyber', themes: [
    { id: 'cyday', mode: 'light', color: '#eef4fa' },
    { id: 'cynight', mode: 'dark', color: '#05080f' },
  ] },
  { id: 'glass', label: 'Glass', themes: [
    { id: 'gllight', mode: 'light', color: '#f2f4fc' },
    { id: 'gldark', mode: 'dark', color: '#070914' },
  ] },
]
export const styleIds = styles.map((s) => s.id)
export const byId = (id) => styles.find((s) => s.id === id) || styles[0]
export const themeFor = (style, mode) => byId(style).themes.find((t) => t.mode === mode) || byId(style).themes[0]
