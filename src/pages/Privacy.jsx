import { useEffect } from 'react'
import { Link } from 'react-router-dom'

const SECTIONS = [
  {
    title: 'Information We Collect',
    body: `When you use the contact form on this website, we collect the name, email address, and message content you voluntarily provide. We do not collect any additional personal data, use cookies for tracking, or employ third-party analytics services.`,
  },
  {
    title: 'How We Use Your Information',
    body: `The information you submit via the contact form is used solely to respond to your inquiry. We do not sell, trade, or transfer your personal data to any third parties. Your contact details are never used for unsolicited marketing.`,
  },
  {
    title: 'Data Storage',
    body: `Contact form submissions are handled client-side and delivered directly via email. No personal data is stored in a database on our servers. We retain your email correspondence only for the duration necessary to fulfil your inquiry.`,
  },
  {
    title: 'Third-Party Services',
    body: `This website uses Google Fonts (Bebas Neue, DM Mono) for typography, which may result in a request to Google's servers when the page loads. No other third-party services, tracking pixels, or advertising networks are used.`,
  },
  {
    title: 'Cookies',
    body: `This website does not use cookies, local storage tracking, or any form of persistent client-side data collection for analytics or advertising purposes.`,
  },
  {
    title: 'Your Rights',
    body: `You have the right to request access to, correction of, or deletion of any personal data you have provided. To exercise these rights, contact us at ishtiyaaqahameds@ideassion.com. We will respond within 30 days.`,
  },
  {
    title: 'Changes to This Policy',
    body: `We may update this Privacy Policy from time to time. Any changes will be reflected on this page with an updated effective date. Continued use of the website after any modification constitutes acceptance of the revised policy.`,
  },
  {
    title: 'Contact',
    body: `For any questions about this Privacy Policy, please reach out at ishtiyaaqahameds@ideassion.com.`,
  },
]

export default function Privacy() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-[#020202] px-8 md:px-14 py-24 md:py-32">
      {/* Back link */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.2em] text-dim uppercase hover:text-accent transition-colors duration-300 mb-16"
      >
        ← Back
      </Link>

      {/* Header */}
      <div className="mb-14 max-w-3xl">
        <p className="font-mono text-[0.6rem] tracking-[0.3em] text-dim uppercase mb-4">Legal</p>
        <h1
          className="font-display text-ice mb-4"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 7rem)', lineHeight: 0.9 }}
        >
          PRIVACY<br />POLICY
        </h1>
        <div className="h-px w-32 mt-6 mb-6" style={{ background: 'linear-gradient(90deg, #00D9FF, #9B6DFF)' }} />
        <p className="font-mono text-xs text-muted">
          Effective date: <span className="text-ice">1 June 2025</span>
        </p>
      </div>

      {/* Intro */}
      <p className="font-mono text-sm text-muted leading-relaxed max-w-2xl mb-14">
        This Privacy Policy describes how Ishtiyaaq Ahamed S ("I", "me", "my") collects, uses, and
        protects any information you provide when using this website. I take your privacy seriously
        and am committed to ensuring your data is protected.
      </p>

      {/* Sections */}
      <div className="max-w-2xl space-y-12">
        {SECTIONS.map((s, i) => (
          <div key={i} className="border-l border-[#1a1a1a] pl-6">
            <h2 className="font-mono text-[0.7rem] tracking-[0.2em] text-accent uppercase mb-3">
              {String(i + 1).padStart(2, '0')} — {s.title}
            </h2>
            <p className="font-mono text-sm text-muted leading-relaxed">
              {s.body}
            </p>
          </div>
        ))}
      </div>

      {/* Footer line */}
      <div className="mt-20 pt-10 border-t border-[#1a1a1a] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <p className="font-mono text-[0.58rem] tracking-wider text-dim">
          © {new Date().getFullYear()} Ishtiyaaq Ahamed S
        </p>
        <Link
          to="/terms"
          className="font-mono text-[0.58rem] tracking-wider text-dim hover:text-muted transition-colors duration-300 uppercase"
        >
          Terms of Service →
        </Link>
      </div>
    </div>
  )
}
