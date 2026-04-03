import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, Radio, Tv, Newspaper } from 'lucide-react'

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const newsItems = [
  {
    outlet: 'BBC News',
    outletShort: 'BBC',
    category: 'Television',
    icon: Tv,
    headline: "Mother's mission: How one family is fighting back against knife crime",
    date: 'March 2024',
    summary:
      'Mithe Habimana shares the story of her son Ashraf and the Foundation she built in his memory — reaching thousands of young people and changing the conversation around youth violence.',
    featured: true,
    span: 'col-span-12 md:col-span-8',
  },
  {
    outlet: 'The Guardian',
    outletShort: 'Guardian',
    category: 'Print & Digital',
    icon: Newspaper,
    headline: 'From grief to action: the families reshaping knife crime policy',
    date: 'January 2024',
    summary:
      'An in-depth look at bereaved families who have turned personal tragedy into powerful public advocacy, including the Ashraf Habimana Foundation.',
    featured: false,
    span: 'col-span-12 md:col-span-4',
  },
  {
    outlet: 'ITV News',
    outletShort: 'ITV',
    category: 'Television',
    icon: Tv,
    headline: 'Foundation brings knife crime awareness to hundreds of pupils',
    date: 'November 2023',
    summary:
      'The Foundation\'s schools programme reaches its 100th school milestone, with moving testimonials from students and teachers.',
    featured: false,
    span: 'col-span-12 md:col-span-4',
  },
  {
    outlet: 'The Independent',
    outletShort: 'Independent',
    category: 'Digital',
    icon: Newspaper,
    headline: '"He should be here": the human cost of knife crime',
    date: 'September 2023',
    summary:
      'A personal essay by Mithe Habimana on the grief, the rage, and the quiet determination that fuels her work every single day.',
    featured: false,
    span: 'col-span-12 md:col-span-8',
  },
  {
    outlet: 'BBC Radio 4',
    outletShort: 'Radio 4',
    category: 'Radio',
    icon: Radio,
    headline: 'You and Yours: Knife crime and community responses',
    date: 'August 2023',
    summary:
      'Mithe joins a panel discussion exploring what community-led responses to knife crime look like in practice — and what government must do to support them.',
    featured: false,
    span: 'col-span-12 md:col-span-6',
  },
  {
    outlet: 'Sky News',
    outletShort: 'Sky',
    category: 'Television',
    icon: Tv,
    headline: 'Youth knife crime: the charities on the frontline',
    date: 'June 2023',
    summary:
      'Sky News profiles grassroots organisations, including the Ashraf Habimana Foundation, working where government services fall short.',
    featured: false,
    span: 'col-span-12 md:col-span-6',
  },
]

function NewsCard({ item, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const Icon = item.icon

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.2, 0.8, 0.2, 1] }}
      className={`${item.span} group relative glass-card rounded-3xl p-8 cursor-pointer overflow-hidden flex flex-col justify-between min-h-[240px] hover:border-gold/30 transition-all duration-500`}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(212,175,55,0.05) 0%, transparent 70%)' }}
      />

      {/* Featured badge */}
      {item.featured && (
        <div className="absolute top-6 right-6 px-3 py-1 rounded-full gold-gradient text-void font-body font-semibold text-xs tracking-wide">
          Featured
        </div>
      )}

      <div className="relative z-10">
        {/* Outlet header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-xl bg-gold-ghost flex items-center justify-center">
            <Icon size={14} strokeWidth={1} className="text-gold" />
          </div>
          <div>
            <div className="font-display font-bold text-contrast text-sm">{item.outlet}</div>
            <div className="font-body text-xs text-faint tracking-wide">{item.category}</div>
          </div>
        </div>

        {/* Headline */}
        <h3
          className={`font-display tracking-tight text-contrast leading-tight mb-4 group-hover:text-gold transition-colors duration-400 ${
            item.featured ? 'font-thin text-3xl sm:text-4xl' : 'font-extralight text-xl'
          }`}
        >
          {item.headline}
        </h3>

        {/* Summary — only on featured or large cards */}
        <p className="font-body text-sm text-muted leading-relaxed line-clamp-3">
          {item.summary}
        </p>
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-6 flex items-center justify-between">
        <span className="font-body text-xs text-faint">{item.date}</span>
        <div className="flex items-center gap-1.5 text-muted group-hover:text-gold transition-colors duration-300">
          <span className="font-body text-xs">Read more</span>
          <ExternalLink size={12} strokeWidth={1} />
        </div>
      </div>
    </motion.article>
  )
}

export default function News() {
  return (
    <div className="min-h-screen bg-void pt-20">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(212,175,55,0.05) 0%, transparent 70%)' }}
        />
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-px w-8 bg-gold" />
            <span className="font-body text-xs text-gold tracking-widest uppercase">
              Press & Media
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-display font-thin text-5xl sm:text-7xl lg:text-8xl text-contrast leading-none tracking-tighter mb-8"
          >
            The world
            <br />
            <span className="gold-shimmer font-extralight">is listening.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-body text-muted text-lg sm:text-xl max-w-2xl leading-relaxed"
          >
            From BBC to The Guardian, the Ashraf Habimana Foundation's mission
            continues to reach national audiences — amplifying the call to end
            knife crime across the UK.
          </motion.p>
        </div>
      </section>

      {/* ── Press Stats ───────────────────────────────────────────── */}
      <section className="bg-surface py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-faint/20">
            {[
              { num: '50+', label: 'Media Features' },
              { num: '6M+', label: 'Estimated Reach' },
              { num: '12+', label: 'National Outlets' },
              { num: '3+', label: 'Years of Coverage' },
            ].map(({ num, label }, i) => (
              <FadeIn
                key={label}
                delay={i * 0.08}
                className="bg-surface px-8 py-8 text-center"
              >
                <div className="font-display font-thin text-4xl text-gold mb-2">{num}</div>
                <div className="font-body text-xs text-muted tracking-wide uppercase">{label}</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── News Bento Grid ──────────────────────────────────────── */}
      <section className="bg-void py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="mb-12">
            <h2 className="font-display font-thin text-3xl sm:text-4xl text-contrast tracking-tight">
              As featured in
            </h2>
          </FadeIn>

          <div className="grid grid-cols-12 gap-4">
            {newsItems.map((item, i) => (
              <NewsCard key={item.outlet + item.date} item={item} delay={i * 0.07} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Press Contact ─────────────────────────────────────────── */}
      <section className="bg-surface py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-gold/30 font-body text-xs text-gold tracking-widest uppercase">
              Media Enquiries
            </div>
            <h2 className="font-display font-thin text-4xl sm:text-5xl text-contrast tracking-tight mb-6">
              Working on a story?
            </h2>
            <p className="font-body text-muted text-lg leading-relaxed mb-10">
              We welcome responsible media engagement. For interviews, documentary
              features, photography or press pack requests, please reach out to our
              media team directly.
            </p>
            <a
              href="mailto:press@ashrafhabimanafoundation.org"
              className="inline-flex items-center gap-3 px-10 py-4 rounded-full gold-gradient text-void font-body font-bold text-sm tracking-wide transition-all duration-300 hover:opacity-90 hover:scale-105"
            >
              Contact Press Team
              <ExternalLink size={14} strokeWidth={2} />
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
