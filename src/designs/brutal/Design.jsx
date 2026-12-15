import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { profile, roles, education, experience, skills, certificates, projects } from '../../data.js'
import ModeToggle from '../../components/ModeToggle.jsx'
import useReveal from '../../hooks/useReveal.js'
import { Boot, Wipe, Split, CountUp, Tape, Shapes, ScrollBar, Typer, SpinBadge, ToTop, CopyBtn, useFX } from './effects.jsx'
import './brutal.css'
import './responsive.css'

const nav = [['/', 'Home'], ['/about', 'About'], ['/projects', 'Projects'], ['/contact', 'Contact']]
// Icons are only shown in the mobile bottom tab bar (hidden on tablet/desktop via CSS)
const navIcon = {
  '/': <path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  '/about': <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></>,
  '/projects': <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  '/contact': <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
}
const allSkills = skills.flatMap((s) => s.items)

function Head({ children, tag }) {
  return <h2 className="br-h2 reveal"><mark>{children}</mark>{tag && <span className="br-count">{tag}</span>}</h2>
}

function ProjectCard({ p, i }) {
  return (
    <article data-tilt data-cur="VIEW" className={'br-card br-proj c' + (i % 4) + ' reveal'} style={{ '--rd': `${(i % 3) * 80}ms`, '--r': i % 2 ? '1.5deg' : '-1.5deg' }}>
      <div className="br-proj-top"><span>#{String(i + 1).padStart(2, '0')}</span><span>{p.period}</span></div>
      <h3>{p.name}</h3>
      <p>{p.desc}</p>
      <div className="br-chips">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
      <div className="br-links">
        {p.github && <a className="br-btn sm" href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
        {p.live && <a className="br-btn sm pri" href={p.live} target="_blank" rel="noreferrer">Live ↗</a>}
      </div>
    </article>
  )
}

// Avatar: put the file at public/images/avatar.jpg; without it, an initials placeholder is shown
function Photo() {
  const [ok, setOk] = useState(true)
  return ok
    ? <img src="/images/avatar.jpg" alt={profile.name} onError={() => setOk(false)} />
    : <div className="br-ph" aria-label={profile.name}>CN</div>
}

// Header of each summary section: title + button to the detail page
function SecHead({ tag, to, children }) {
  return (
    <div className="br-sechead">
      <Head tag={tag}>{children}</Head>
      <Link to={to} className="br-btn sm reveal">View details →</Link>
    </div>
  )
}

function Home() {
  const current = experience[0]
  return (
    <>
      <section className="br-hero">
        <div className="br-card br-name" data-cur="BOING">
          <span className="br-sticker s1">Hi, I'm</span>
          <h1 aria-label="Nguyễn Đức Chính Nhân"><Split text="Nguyễn Đức" delay={0.15} /><br /><mark><Split text="Chính Nhân" delay={0.45} /></mark></h1>
          <span className="br-avail"><i />Open to work · 2026</span>
          <p className="br-role"><Typer words={roles} /></p>
          <p className="br-bio">{profile.intro}</p>
          <div className="br-actions">
            <Link to="/projects" className="br-btn pri">View projects →</Link>
            <Link to="/contact" className="br-btn">Contact me</Link>
          </div>
          <span className="br-sticker s2">Fullstack Dev ✦</span>
        </div>
        <figure className="br-card br-photo" data-cur="HI!" data-tilt>
          <Photo />
          <SpinBadge text="FULLSTACK ✱ SECURE BY DESIGN ✱ HIRE ME ✱ " center="✦" />
          <figcaption>{profile.location}</figcaption>
        </figure>
      </section>

      <Tape items={allSkills} />

      <section className="br-stats">
        {[
          [projects.length, '', 'Projects built'],
          [allSkills.length, '+', 'Technologies'],
          [experience.length, '', 'Roles so far'],
          [certificates.length + 1, '', 'Degree & certs'],
        ].map(([n, sfx, l], i) => (
          <div key={l} data-tilt className={'br-stat b' + i + ' reveal'} style={{ '--rd': `${i * 80}ms`, '--r': i % 2 ? '2deg' : '-2deg' }}>
            <b><CountUp to={n} suffix={sfx} /></b><span>{l}</span>
          </div>
        ))}
      </section>

      <section className="br-sec">
        <SecHead tag="01" to="/about">About</SecHead>
        <div className="br-blocks">
          <Link to="/about" data-tilt className="br-block link b0 reveal" style={{ '--r': '-1.5deg' }}>
            <span className="br-num">Education</span>
            <h3>{education.degree}</h3>
            <p>{education.school} · {education.period}</p>
          </Link>
          <Link to="/about" data-tilt className="br-block link b1 reveal" style={{ '--rd': '80ms', '--r': '1.5deg' }}>
            <span className="br-num">Experience</span>
            <h3>{current.role}</h3>
            <p>{current.company} · {current.period}</p>
          </Link>
          <Link to="/about" data-tilt className="br-block link b2 reveal" style={{ '--rd': '160ms', '--r': '-1.5deg' }}>
            <span className="br-num">Skills</span>
            <h3>{allSkills.length}+ technologies</h3>
            <div className="br-chips dark">{allSkills.slice(0, 6).map((x) => <span key={x}>{x}</span>)}</div>
          </Link>
        </div>
      </section>

      <section className="br-sec">
        <SecHead tag="02" to="/projects">Projects</SecHead>
        <div className="br-blocks">
          {projects.slice(0, 3).map((pr, i) => (
            <Link key={pr.name} to="/projects" data-tilt className={'br-block link b' + (i % 4) + ' reveal'} style={{ '--rd': `${i * 80}ms`, '--r': i % 2 ? '1.5deg' : '-1.5deg' }}>
              <span className="br-num">{pr.period}</span>
              <h3>{pr.name}</h3>
              <p className="br-clamp">{pr.desc}</p>
              <div className="br-chips dark">{pr.tech.slice(0, 3).map((t) => <span key={t}>{t}</span>)}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="br-sec">
        <SecHead tag="03" to="/contact">Contact</SecHead>
        <div className="br-blocks">
          {[['Email', profile.email], ['Phone', profile.phone], ['Location', profile.location]].map(([l, t], i) => (
            <Link key={l} to="/contact" data-tilt className={'br-block link b' + ((i + 1) % 4) + ' reveal'} style={{ '--rd': `${i * 80}ms`, '--r': i % 2 ? '1.5deg' : '-1.5deg' }}>
              <span className="br-num">{l}</span>
              <h3>{t}</h3>
            </Link>
          ))}
        </div>
      </section>

      <Tape rev items={['Secure by design', 'Clean code', 'Pixel perfect', 'Ship it', 'Always learning']} />

      <section className="br-sec">
        <div className="br-card br-cta reveal" style={{ '--r': '-1.5deg' }} data-cur="LET'S GO">
          <h2>Got an idea? Let's <mark>build it</mark> together.</h2>
          <div className="br-actions">
            <Link to="/contact" className="br-btn big">Start a conversation ↗</Link>
            <CopyBtn text={profile.email} className="br-btn big pri">Copy my email</CopyBtn>
          </div>
        </div>
      </section>
    </>
  )
}

// Declared outside About so it isn't re-created (remounted) on every render → keeps the reveal state (data-in)
const Entry = ({ t, sub, when, pts, c }) => (
  <div className={'br-card br-entry reveal b' + c} style={{ '--r': c % 2 ? '1deg' : '-1deg' }}>
    <span className="br-when">{when}</span>
    <h3>{t}</h3>{sub && <em>{sub}</em>}
    {pts && <ul>{pts.map((p) => <li key={p}>{p}</li>)}</ul>}
  </div>
)

function About() {
  return (
    <div className="br-page">
      <h1 className="br-title" aria-label="About me"><mark><Split text="About" /></mark> <Split text="me" delay={0.2} /></h1>
      <p className="br-lead">{profile.intro}</p>
      <Head>Education</Head>
      <Entry t={education.school} sub={education.degree} when={education.period} pts={education.points} c={0} />
      <Head>Experience</Head>
      <div className="br-stack">{experience.map((e, i) => <Entry key={e.company} t={e.company} sub={e.role} when={e.period} pts={e.points} c={i + 1} />)}</div>
      <Head>Skills</Head>
      <div className="br-blocks">
        {skills.map((s, i) => (
          <div key={s.group} className={'br-block b' + (i % 4) + ' reveal'} style={{ '--r': i % 2 ? '1.5deg' : '-1.5deg' }}>
            <h3>{s.group}</h3>
            <div className="br-chips dark">{s.items.map((x) => <span key={x}>{x}</span>)}</div>
          </div>
        ))}
      </div>
      <Head>Certificates</Head>
      {certificates.map((c) => <div key={c.name} className="br-card br-cert reveal"><b>{c.name}</b><span>{c.year}</span></div>)}
    </div>
  )
}

function Projects() {
  const tags = ['All', 'React', 'Node.js', 'TypeScript', 'PHP', 'MySQL']
  const [tag, setTag] = useState('All')
  const list = tag === 'All' ? projects : projects.filter((p) => p.tech.includes(tag))
  return (
    <div className="br-page">
      <h1 className="br-title" aria-label="My projects"><Split text="My" /> <mark><Split text="projects" delay={0.15} /></mark></h1>
      <p className="br-lead">{projects.length} projects — hover a card to watch it bounce.</p>
      <div className="br-filter" role="group" aria-label="Filter projects by technology">
        {tags.map((t) => <button key={t} type="button" className={'br-btn sm' + (t === tag ? ' pri' : '')} aria-pressed={t === tag} onClick={() => setTag(t)}>{t}</button>)}
      </div>
      <div className="br-grid" key={tag}>{list.map((p, i) => <ProjectCard key={p.name} p={p} i={i} />)}</div>
      {list.length === 0 && <p className="br-lead">Nothing here yet — try another filter.</p>}
    </div>
  )
}

function Contact() {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | ok | error
  const set = (k) => (e) => { setF((v) => ({ ...v, [k]: e.target.value })); setStatus('idle') }
  // Sent via EmailJS (using the site owner's Gmail); config keys live in the .env file
  const submit = async (e) => {
    e.preventDefault()
    const { VITE_EMAILJS_SERVICE_ID: sv, VITE_EMAILJS_TEMPLATE_ID: tp, VITE_EMAILJS_PUBLIC_KEY: pk } = import.meta.env
    if (!sv || !tp || !pk) { setStatus('error'); return }
    setStatus('sending')
    try {
      await emailjs.send(sv, tp, { name: f.name, email: f.email, from_name: f.name, from_email: f.email, subject: f.subject || 'Message from portfolio', message: f.message }, { publicKey: pk })
      setStatus('ok')
      setF({ name: '', email: '', subject: '', message: '' })
    } catch { setStatus('error') }
  }
  const info = [
    ['Email', profile.email, `mailto:${profile.email}`],
    ['Phone', profile.phone, `tel:${profile.phone}`],
    ['GitHub', 'github.com/nhan12062004', profile.github],
    ['Website', 'nguyenducchinhnhan.id.vn', profile.website],
    ['Location', profile.location],
  ]
  return (
    <div className="br-page">
      <h1 className="br-title" aria-label="Say hello!"><Split text="Say" /> <mark><Split text="hello!" delay={0.15} /></mark></h1>
      <p className="br-lead">Have a project or a collaboration in mind? Fill in the form below and I'll get back to you soon.</p>

      <form className="br-card br-form reveal" onSubmit={submit}>
        <div className="br-row">
          <label>Full name<input required value={f.name} onChange={set('name')} autoComplete="name" placeholder="John Doe" /></label>
          <label>Email<input required type="email" value={f.email} onChange={set('email')} autoComplete="email" placeholder="you@example.com" /></label>
        </div>
        <label>Subject<input value={f.subject} onChange={set('subject')} placeholder="Project collaboration, hiring…" /></label>
        <label>Message<textarea required rows={6} value={f.message} onChange={set('message')} placeholder="What would you like to talk about?" /></label>
        <div className="br-form-foot">
          <button type="submit" className="br-btn pri big" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message ↗'}</button>
          {status === 'ok' && <span className="br-sent" role="status">Sent! Thank you, I'll reply soon.</span>}
          {status === 'error' && <span className="br-sent err" role="alert">Couldn't send. Please try again or email me directly.</span>}
        </div>
      </form>

      <ul className="br-info reveal">
        {info.map(([l, t, h]) => (
          <li key={l}>
            <span>{l}</span>
            {h ? <a href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{t}</a> : <b>{t}</b>}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function BrutalDesign() {
  const { pathname } = useLocation()
  const [now, setNow] = useState(() => new Date())
  const root = useRef(null), cur = useRef(null)
  const [booting, setBooting] = useState(() => {
    try { return !(sessionStorage.getItem('br-boot') || matchMedia('(prefers-reduced-motion: reduce)').matches) } catch { return false }
  })
  const [wipe, setWipe] = useState(0)
  const first = useRef(true)
  useReveal(pathname)
  useFX(root, cur)
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }) }, [pathname])
  useEffect(() => {
    if (first.current) { first.current = false; return }
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setWipe((n) => n + 1)
  }, [pathname])
  useEffect(() => { const i = setInterval(() => setNow(new Date()), 60000); return () => clearInterval(i) }, [])
  const label = (nav.find(([to]) => to === pathname) || nav[0])[1].toUpperCase()
  return (
    <div className={'br' + (booting ? ' booting' : '')} ref={root}>
      {booting && <Boot onDone={() => setBooting(false)} />}
      {wipe > 0 && <Wipe key={wipe} label={label} />}
      <div className="br-cur" ref={cur} aria-hidden="true"><i /><b /></div>
      <Shapes />
      <ScrollBar />
      <header className="br-nav">
        <Link to="/" className="br-logo" data-cur="HOME">My Portfolio<span>!</span></Link>
        <nav aria-label="Main">
          {nav.map(([to, l]) => (
            <NavLink key={to} to={to} end className={({ isActive }) => 'br-btn nav' + (isActive ? ' on' : '')}>
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">{navIcon[to]}</svg><span>{l}</span>
            </NavLink>
          ))}
        </nav>
        <ModeToggle />
      </header>
      <main key={pathname} className="br-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <footer className="br-foot">
        <span>© {now.getFullYear()} {profile.name}</span>
        <span>Designed &amp; coded by {profile.name} ✱</span>
      </footer>
      <ToTop />
    </div>
  )
}
