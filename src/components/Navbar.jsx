const LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work',     href: '#work'     },
  { label: 'About',    href: '#about'    },
  { label: 'Contact',  href: '#contact'  },
]

export default function Navbar() {
  const scrollTo = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[500] flex items-center justify-between px-8 md:px-14 py-6"
      style={{ mixBlendMode: 'difference' }}
    >
      <a
        href="#"
        className="font-mono text-xs tracking-[0.25em] text-ice uppercase"
        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
      >
        IAS._
      </a>

      <ul className="hidden md:flex gap-10">
        {LINKS.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              onClick={(e) => scrollTo(e, href)}
              className="font-mono text-[0.65rem] tracking-[0.2em] text-muted uppercase hover:text-ice transition-colors duration-300"
              data-hover
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
