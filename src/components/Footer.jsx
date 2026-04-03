import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Share2, Globe, Link, Mail, Phone } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/story', label: 'Our Story' },
  { to: '/news', label: 'In The News' },
  { to: '/get-involved', label: 'Get Involved' },
]

const social = [
  { icon: Globe, href: '#', label: 'Instagram' },
  { icon: Share2, href: '#', label: 'YouTube' },
  { icon: Link, href: '#', label: 'Twitter / X' },
]

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-faint/30 mt-0">
      {/* Golden Thread */}
      <div className="h-px gold-gradient" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center">
                <span className="font-display font-bold text-void text-sm">AH</span>
              </div>
              <div>
                <div className="font-display font-extralight text-contrast text-sm tracking-wider uppercase">
                  Ashraf Habimana
                </div>
                <div className="font-body text-gold text-xs tracking-widest uppercase">
                  Foundation
                </div>
              </div>
            </div>
            <p className="font-body text-muted text-sm leading-relaxed max-w-xs">
              A Community Interest Company committed to ending knife crime through
              youth empowerment, education, and community resilience.
            </p>
            <div className="mt-6 text-xs font-body text-faint">
              Registered CIC · England & Wales
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-body text-xs tracking-widest text-gold uppercase mb-6">Navigate</h4>
            <ul className="space-y-3">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className="font-body text-sm text-muted hover:text-contrast transition-colors duration-300"
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs tracking-widest text-gold uppercase mb-6">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:info@ashrafhabimanafoundation.org"
                  className="flex items-center gap-3 text-muted hover:text-contrast transition-colors duration-300 group"
                >
                  <Mail size={14} strokeWidth={1} className="text-gold flex-shrink-0" />
                  <span className="font-body text-sm">info@ashrafhabimanafoundation.org</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} strokeWidth={1} className="text-gold flex-shrink-0" />
                <span className="font-body text-sm text-muted">Available upon request</span>
              </li>
            </ul>

            {/* Social */}
            <div className="mt-8 flex items-center gap-4">
              {social.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-faint flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all duration-300"
                >
                  <Icon size={14} strokeWidth={1} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-faint/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-display font-thin text-lg text-gold tracking-wide text-center sm:text-left">
            "Don't Destroy a Life, Destroy the Knife."
          </p>
          <p className="font-body text-xs text-faint">
            © {new Date().getFullYear()} Ashraf Habimana Foundation CIC
          </p>
        </div>
      </div>
    </footer>
  )
}
