import { Link } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work',     href: '#work'     },
  { label: 'About',    href: '#about'    },
  { label: 'Contact',  href: '#contact'  },
]

const LEGAL_LINKS = [
  { label: 'Privacy Policy',    to: '/privacy' },
  { label: 'Terms of Service',  to: '/terms'   },
]

const SOCIALS = [
  { label: 'LinkedIn', short: 'LI', href: 'https://linkedin.com' },
  { label: 'GitHub',   short: 'GH', href: 'https://github.com'  },
  { label: 'Twitter',  short: 'X',  href: 'https://x.com'       },
]

const scrollTo = (e, href) => {
  e.preventDefault()
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-[#020202] border-t border-[#1a1a1a] pt-16 pb-10 px-8 md:px-14">
      {/* Top row */}
      <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-14">
        {/* Brand */}
        <div>
          <p className="font-display text-ice mb-3" style={{ fontSize: 'clamp(1.4rem, 3vw, 2.5rem)', lineHeight: 1 }}>
            ISHTIYAAQ<br />AHAMED S
          </p>
          <p className="font-mono text-[0.62rem] tracking-[0.2em] text-dim uppercase mt-3">
            AI Native Developer — Chennai
          </p>

          {/* Available pill */}
          <div className="flex items-center gap-2 mt-5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-[0.58rem] tracking-[0.2em] text-accent uppercase">
              Available for freelance
            </span>
          </div>
        </div>

        {/* Nav links */}
        <div>
          <p className="font-mono text-[0.58rem] tracking-[0.25em] text-dim uppercase mb-5">Navigate</p>
          <ul className="space-y-3">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={(e) => scrollTo(e, href)}
                  className="font-mono text-[0.68rem] tracking-[0.15em] text-muted uppercase hover:text-accent transition-colors duration-300"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + socials */}
        <div>
          <p className="font-mono text-[0.58rem] tracking-[0.25em] text-dim uppercase mb-5">Get in touch</p>
          <a
            href="mailto:ishtiyaaqahameds@ideassion.com"
            className="font-mono text-[0.68rem] text-muted hover:text-accent transition-colors duration-300 underline underline-offset-4 decoration-[#2a2a2a] hover:decoration-accent block mb-6"
          >
            ishtiyaaqahameds@ideassion.com
          </a>
          <div className="flex gap-3">
            {SOCIALS.map(({ label, short, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-8 h-8 border border-[#2a2a2a] rounded-full flex items-center justify-center font-mono text-[0.55rem] text-dim hover:border-accent hover:text-accent transition-all duration-300"
              >
                {short}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-[#1a1a1a] mb-8" />

      {/* Bottom row */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <p className="font-mono text-[0.58rem] tracking-[0.15em] text-dim">
          © {year} Ishtiyaaq Ahamed S. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          {LEGAL_LINKS.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className="font-mono text-[0.58rem] tracking-[0.15em] text-dim hover:text-muted transition-colors duration-300 uppercase"
            >
              {label}
            </Link>
          ))}
        </div>

        <p className="font-mono text-[0.58rem] tracking-[0.15em] text-dim">
          Built with <span className="text-accent">AI</span>. Designed with intent.
        </p>
      </div>
    </footer>
  )
}
