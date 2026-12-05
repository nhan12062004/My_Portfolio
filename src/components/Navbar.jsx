import { NavLink, Link } from 'react-router-dom'

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/projects', 'Projects'],
  ['/contact', 'Contact'],
]

export default function Navbar() {
  return (
    <header className="nav">
      <Link to="/" className="logo">NN.</Link>
      <nav>
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? 'active' : '')}>
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
