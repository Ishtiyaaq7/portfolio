import { useEffect } from 'react'
import { Link } from 'react-router-dom'

const SECTIONS = [
  {
    title: 'Acceptance of Terms',
    body: `By accessing and using this website (ishtiyaaq.dev or any associated domain), you accept and agree to be bound by these Terms of Service. If you do not agree, please do not use this website.`,
  },
  {
    title: 'Services Described',
    body: `This website is a portfolio and professional profile for Ishtiyaaq Ahamed S, an AI-native developer offering web development, SEO, and digital advertising services. The content herein is for informational purposes and to facilitate professional engagement.`,
  },
  {
    title: 'Intellectual Property',
    body: `All content on this website — including but not limited to text, design, graphics, code, animations, and visual assets — is the intellectual property of Ishtiyaaq Ahamed S unless otherwise attributed. You may not reproduce, distribute, or create derivative works without explicit written permission.`,
  },
  {
    title: 'Freelance Engagements',
    body: `Any freelance or consulting work agreed upon through this website is governed by a separate project agreement or contract. These Terms of Service do not constitute a service agreement. Deliverables, timelines, payment terms, and ownership are defined in individual project contracts.`,
  },
  {
    title: 'Limitation of Liability',
    body: `This website is provided "as is" without warranties of any kind. Ishtiyaaq Ahamed S shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of this website or reliance on any information presented herein.`,
  },
  {
    title: 'Third-Party Links',
    body: `This website may contain links to external websites (e.g., LinkedIn, GitHub, Twitter/X). These are provided for convenience only. We are not responsible for the content, privacy practices, or accuracy of any third-party websites.`,
  },
  {
    title: 'Prohibited Use',
    body: `You agree not to use this website for any unlawful purpose, to transmit malicious code or spam through the contact form, to misrepresent your identity or affiliation when making contact, or to attempt to gain unauthorised access to any part of the website or its infrastructure.`,
  },
  {
    title: 'Governing Law',
    body: `These Terms of Service are governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts of Chennai, Tamil Nadu.`,
  },
  {
    title: 'Changes to These Terms',
    body: `These Terms may be updated at any time without prior notice. Changes take effect immediately upon posting to this page. Continued use of the website constitutes acceptance of the revised terms.`,
  },
  {
    title: 'Contact',
    body: `For questions about these Terms of Service, contact ishtiyaaqahameds@ideassion.com.`,
  },
]

export default function Terms() {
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
          TERMS OF<br />SERVICE
        </h1>
        <div className="h-px w-32 mt-6 mb-6" style={{ background: 'linear-gradient(90deg, #9B6DFF, #00D9FF)' }} />
        <p className="font-mono text-xs text-muted">
          Effective date: <span className="text-ice">1 June 2025</span>
        </p>
      </div>

      {/* Intro */}
      <p className="font-mono text-sm text-muted leading-relaxed max-w-2xl mb-14">
        These Terms of Service govern your use of this website and any services offered by
        Ishtiyaaq Ahamed S. Please read them carefully before using this site or engaging
        in any professional capacity.
      </p>

      {/* Sections */}
      <div className="max-w-2xl space-y-12">
        {SECTIONS.map((s, i) => (
          <div key={i} className="border-l border-[#1a1a1a] pl-6">
            <h2 className="font-mono text-[0.7rem] tracking-[0.2em] text-violet uppercase mb-3">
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
          to="/privacy"
          className="font-mono text-[0.58rem] tracking-wider text-dim hover:text-muted transition-colors duration-300 uppercase"
        >
          ← Privacy Policy
        </Link>
      </div>
    </div>
  )
}
