import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/story', label: 'Our Story' },
  { to: '/news', label: 'In The News' },
  { to: '/get-involved', label: 'Get Involved' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-apple ${
          scrolled
            ? 'glass-nav border-b border-gold-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
              <span className="font-display font-bold text-void text-sm">AH</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-extralight text-contrast text-sm tracking-wider uppercase">
                Ashraf Habimana
              </span>
              <br />
              <span className="font-body text-gold text-xs tracking-widest uppercase">
                Foundation
              </span>
            </div>
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `font-body text-sm tracking-wide transition-all duration-300 ease-apple relative group ${
                    isActive ? 'text-gold' : 'text-muted hover:text-contrast'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute -bottom-1 left-0 right-0 h-px bg-gold"
                        transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <NavLink
              to="/get-involved"
              className="px-5 py-2.5 rounded-full gold-gradient text-void text-sm font-body font-semibold tracking-wide transition-all duration-300 hover:opacity-90 hover:scale-105 active:scale-95"
            >
              Donate
            </NavLink>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-contrast p-1"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} strokeWidth={1} /> : <Menu size={22} strokeWidth={1} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-0 z-40 glass-nav pt-20 px-6 pb-12 md:hidden flex flex-col"
          >
            <nav className="flex flex-col gap-6 pt-8 flex-1">
              {links.map(({ to, label }, i) => (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `font-display font-extralight text-3xl tracking-tight block transition-colors duration-300 ${
                        isActive ? 'text-gold' : 'text-contrast'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <NavLink
              to="/get-involved"
              className="w-full py-4 rounded-full gold-gradient text-void text-center font-body font-semibold tracking-wide"
            >
              Donate Now
            </NavLink>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
