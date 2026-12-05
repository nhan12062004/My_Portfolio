import { profile } from '../data.js'

export default function Contact() {
  const rows = [
    ['Email', profile.email, `mailto:${profile.email}`],
    ['Điện thoại', profile.phone, `tel:${profile.phone}`],
    ['GitHub', 'github.com/nhan12062004', profile.github],
    ['Website', 'nguyenducchinhnhan.id.vn', profile.website],
    ['Địa chỉ', profile.location],
  ]
  return (
    <div className="page">
      <h1 className="title">Contact</h1>
      <p className="lead">Bạn có dự án hoặc cơ hội hợp tác? Hãy liên hệ với tôi.</p>
      <div className="contact">
        {rows.map(([label, text, href]) => (
          <div className="row" key={label}>
            <span>{label}</span>
            {href ? <a href={href} target="_blank" rel="noreferrer">{text}</a> : <strong>{text}</strong>}
          </div>
        ))}
      </div>
    </div>
  )
}
