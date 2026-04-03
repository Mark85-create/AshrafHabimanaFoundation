import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight, Users, School, Globe, ShieldCheck } from 'lucide-react'

/* ── Animated counter ──────────────────────────────────────────── */
function Counter({ value, suffix = '', prefix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const raw = useMotionValue(0)
  const spring = useSpring(raw, { stiffness: 60, damping: 20 })

  useEffect(() => {
    if (inView) raw.set(value)
  }, [inView, value, raw])

  useEffect(() => {
    return spring.on('change', (v) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${Math.round(v).toLocaleString()}${suffix}`
      }
    })
  }, [spring, prefix, suffix])

  return <span ref={ref}>{prefix}0{suffix}</span>
}

/* ── Bento card ─────────────────────────────────────────────────── */
function BentoCard({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }}
      className={`bg-surface rounded-3xl p-8 relative overflow-hidden group ${className}`}
    >
      {children}
    </motion.div>
  )
}

const impacts = [
  {
    icon: Users,
    number: 5000,
    suffix: '+',
    label: 'Youth Engaged',
    desc: 'Young people reached through workshops, events, and outreach programmes across the UK.',
    span: 'col-span-12 md:col-span-5',
    delay: 0.1,
  },
  {
    icon: School,
    number: 120,
    suffix: '+',
    label: 'Schools & Colleges',
    desc: 'Educational institutions partnered to deliver knife crime awareness sessions.',
    span: 'col-span-12 md:col-span-7',
    delay: 0.2,
  },
  {
    icon: Globe,
    number: 40,
    suffix: '+',
    label: 'Community Events',
    desc: 'Grassroots events building unity and resilience in affected communities.',
    span: 'col-span-12 md:col-span-7',
    delay: 0.15,
  },
  {
    icon: ShieldCheck,
    number: 98,
    suffix: '%',
    label: 'Positive Impact',
    desc: 'Of participants report increased awareness and changed attitudes toward knife carrying.',
    span: 'col-span-12 md:col-span-5',
    delay: 0.25,
  },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-void overflow-hidden px-6">
        {/* Background ambient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 60%, rgba(212,175,55,0.06) 0%, transparent 70%)',
          }}
        />
        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Overline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex items-center justify-center gap-3 mb-10"
          >
            <div className="h-px w-12 bg-gold opacity-60" />
            <span className="font-body text-xs text-gold tracking-widest uppercase">
              Community Interest Company
            </span>
            <div className="h-px w-12 bg-gold opacity-60" />
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-display font-thin text-5xl sm:text-7xl lg:text-8xl text-contrast leading-none tracking-tighter mb-6"
          >
            In Memory.
            <br />
            <span className="gold-shimmer font-extralight">In Action.</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-body text-muted text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-14"
          >
            The Ashraf Habimana Foundation exists to transform the pain of loss into
            a movement that protects young lives, empowers communities, and dismantles
            the culture of knife crime — one conversation at a time.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/get-involved"
              className="group flex items-center gap-3 px-8 py-4 rounded-full gold-gradient text-void font-body font-semibold text-sm tracking-wide transition-all duration-400 hover:opacity-90 hover:scale-105 active:scale-95"
            >
              Join the Mission
              <ArrowRight
                size={16}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/story"
              className="flex items-center gap-2 px-8 py-4 rounded-full border border-faint text-contrast font-body text-sm tracking-wide transition-all duration-300 hover:border-gold hover:text-gold"
            >
              Our Story
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-body text-xs text-faint tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="w-px h-10 bg-gradient-to-b from-gold to-transparent"
          />
        </motion.div>
      </section>

      {/* ── Mission Statement ─────────────────────────────────────── */}
      <section className="bg-surface py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex items-start gap-4 mb-4"
          >
            <div className="mt-2 h-px w-8 bg-gold flex-shrink-0" />
            <span className="font-body text-xs text-gold tracking-widest uppercase">
              Our Purpose
            </span>
          </motion.div>
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-display font-thin text-4xl sm:text-5xl lg:text-6xl text-contrast leading-tight tracking-tight"
          >
            "He created death and life in order to test you — which of you
            is best in deeds."
            <footer className="mt-6 font-body text-sm text-gold tracking-widest uppercase not-italic">
              Quran 67:2 — Ashraf's guiding verse
            </footer>
          </motion.blockquote>
        </div>
      </section>

      {/* ── Impact Bento Grid ─────────────────────────────────────── */}
      <section className="bg-void py-28 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="mb-16 max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="h-px w-8 bg-gold" />
              <span className="font-body text-xs text-gold tracking-widest uppercase">
                Measured Impact
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
              className="font-display font-thin text-4xl sm:text-5xl text-contrast tracking-tight"
            >
              Numbers that tell
              <br />
              <span className="font-extralight text-gold">the real story.</span>
            </motion.h2>
          </div>

          {/* Bento */}
          <div className="grid grid-cols-12 gap-4">
            {impacts.map(({ icon: Icon, number, suffix, label, desc, span, delay }) => (
              <BentoCard key={label} className={span} delay={delay}>
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(212,175,55,0.06) 0%, transparent 70%)' }}
                />
                <div className="flex items-start justify-between mb-8">
                  <div className="w-10 h-10 rounded-2xl bg-gold-ghost flex items-center justify-center">
                    <Icon size={18} strokeWidth={1} className="text-gold" />
                  </div>
                  <span className="font-body text-xs text-faint tracking-widest uppercase">
                    {label}
                  </span>
                </div>
                <div className="font-display font-thin text-6xl sm:text-7xl text-contrast tracking-tighter mb-4 tabular-nums">
                  <Counter value={number} suffix={suffix} />
                </div>
                <p className="font-body text-sm text-muted leading-relaxed">{desc}</p>
              </BentoCard>
            ))}

            {/* CTA card */}
            <BentoCard className="col-span-12" delay={0.3}>
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="max-w-2xl">
                  <div className="font-body text-xs text-gold tracking-widest uppercase mb-3">
                    Be Part of the Change
                  </div>
                  <h3 className="font-display font-thin text-3xl sm:text-4xl text-contrast tracking-tight">
                    Every donation, every conversation, every act of courage — it all counts.
                  </h3>
                </div>
                <Link
                  to="/get-involved"
                  className="flex-shrink-0 flex items-center gap-3 px-8 py-4 rounded-full gold-gradient text-void font-body font-semibold text-sm tracking-wide transition-all duration-300 hover:opacity-90 hover:scale-105 group"
                >
                  Join the Mission
                  <ArrowRight size={16} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* ── Programme Pillars ─────────────────────────────────────── */}
      <section className="bg-surface py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="h-px w-8 bg-gold" />
              <span className="font-body text-xs text-gold tracking-widest uppercase">
                What We Do
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
              className="font-display font-thin text-4xl sm:text-5xl text-contrast tracking-tight"
            >
              Four pillars of
              <br />
              <span className="text-gold font-extralight">lasting change.</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-faint/20">
            {[
              {
                num: '01',
                title: 'Youth Empowerment',
                body: 'Mentorship programmes, leadership workshops, and safe spaces for young people to discover their purpose and potential.',
              },
              {
                num: '02',
                title: 'School Engagement',
                body: 'Age-appropriate knife crime awareness curriculum delivered directly into schools, colleges, and youth clubs.',
              },
              {
                num: '03',
                title: 'Community Resilience',
                body: 'Building networks of community champions, parent support groups, and inter-faith dialogue across affected areas.',
              },
              {
                num: '04',
                title: 'Advocacy & Policy',
                body: 'Giving families a seat at the table — lobbying for systemic change, justice reform, and trauma-informed services.',
              },
            ].map(({ num, title, body }, i) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
                className="bg-surface p-10 group"
              >
                <div className="font-display font-thin text-5xl text-faint mb-6 group-hover:text-gold transition-colors duration-500">
                  {num}
                </div>
                <h3 className="font-display font-semibold text-contrast text-lg mb-4">
                  {title}
                </h3>
                <p className="font-body text-sm text-muted leading-relaxed">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────────── */}
      <section className="bg-void py-36 px-6 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(212,175,55,0.07) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-gold/30 font-body text-xs text-gold tracking-widest uppercase">
              Take Action Today
            </div>
            <h2 className="font-display font-thin text-5xl sm:text-6xl text-contrast tracking-tighter leading-tight mb-8">
              Honour a life.
              <br />
              <span className="gold-shimmer">Protect another.</span>
            </h2>
            <p className="font-body text-muted text-lg leading-relaxed mb-10">
              Your support — whether financial, through volunteering, or by simply spreading
              the word — keeps Ashraf's memory alive and saves young lives.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/get-involved"
                className="group flex items-center gap-3 px-10 py-4 rounded-full gold-gradient text-void font-body font-bold text-sm tracking-wide transition-all duration-300 hover:opacity-90 hover:scale-105"
              >
                Donate Now
                <ArrowRight size={16} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/get-involved"
                className="px-10 py-4 rounded-full text-contrast font-body text-sm tracking-wide transition-all duration-300 hover:text-gold underline underline-offset-4"
              >
                Volunteer Instead
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
