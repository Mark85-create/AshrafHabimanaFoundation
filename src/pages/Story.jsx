import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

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

function ChapterLabel({ label }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <div className="h-px w-8 bg-gold flex-shrink-0" />
      <span className="font-body text-xs text-gold tracking-widest uppercase">{label}</span>
    </div>
  )
}

export default function Story() {
  return (
    <div className="min-h-screen bg-void pt-20">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 30% 40%, rgba(212,175,55,0.05) 0%, transparent 70%)',
          }}
        />
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <ChapterLabel label="Our Story" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-display font-thin text-5xl sm:text-7xl lg:text-8xl text-contrast leading-none tracking-tighter"
          >
            A son. A legacy.
            <br />
            <span className="gold-shimmer font-extralight">A Foundation.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            className="mt-8 font-body text-muted text-lg sm:text-xl max-w-2xl leading-relaxed"
          >
            This is the story of Ashraf Habimana — a bright young life taken too soon —
            and of Mithe, his mother, who turned unimaginable grief into a movement that
            protects families across the UK.
          </motion.p>
        </div>
      </section>

      {/* ── Chapter 1: The Past ──────────────────────────────────── */}
      <section className="bg-surface py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <ChapterLabel label="The Past" />
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <FadeIn delay={0.1}>
                <h2 className="font-display font-thin text-4xl sm:text-5xl text-contrast tracking-tight leading-tight mb-8">
                  Ashraf was
                  <br />
                  <span className="text-gold font-extralight">more than a statistic.</span>
                </h2>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="font-body text-muted leading-loose text-base mb-6">
                  Ashraf Habimana was a bright, joyful, and deeply loved teenager. Full of
                  ambition, warmth, and a contagious energy that drew people to him wherever
                  he went. He was a son, a brother, a friend — someone with an entire future
                  ahead of him.
                </p>
              </FadeIn>
              <FadeIn delay={0.3}>
                <p className="font-body text-muted leading-loose text-base mb-6">
                  In a devastating moment of senseless violence, Ashraf's life was taken by
                  knife crime — a crisis that robs the UK of its young people at an alarming
                  and heartbreaking rate. He was not alone. He was one of too many.
                </p>
              </FadeIn>
              <FadeIn delay={0.4}>
                <blockquote className="border-l-2 border-gold pl-6 mt-8">
                  <p className="font-display font-extralight text-2xl text-contrast italic leading-snug">
                    "He was my world. And I will spend the rest of my life making sure
                    his world does not claim another child."
                  </p>
                  <footer className="mt-4 font-body text-sm text-gold tracking-wide">
                    — Mithe, Ashraf's Mother
                  </footer>
                </blockquote>
              </FadeIn>
            </div>

            {/* Portrait placeholder */}
            <FadeIn delay={0.2} className="relative">
              <div className="relative rounded-3xl overflow-hidden aspect-[3/4] bg-surface-raised">
                {/* Gradient overlay for cinematic feel */}
                <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent z-10" />
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #1B1B1B 0%, #222222 50%, #1B1B1B 100%)',
                  }}
                >
                  <div className="text-center px-8">
                    <div className="w-24 h-24 rounded-full gold-gradient flex items-center justify-center mx-auto mb-6">
                      <span className="font-display font-bold text-void text-3xl">A</span>
                    </div>
                    <p className="font-display font-thin text-2xl text-contrast tracking-tight">
                      Ashraf Habimana
                    </p>
                    <p className="font-body text-sm text-gold mt-2 tracking-widest uppercase">
                      Forever in our hearts
                    </p>
                  </div>
                </div>
                {/* Gold accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 gold-gradient z-20" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Chapter 2: The Transition ─────────────────────────────── */}
      <section className="bg-void py-28 px-6 relative overflow-hidden">
        <div
          className="absolute right-0 top-0 bottom-0 w-1/3 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 100% 80% at 100% 50%, rgba(212,175,55,0.04) 0%, transparent 70%)',
          }}
        />
        <div className="max-w-5xl mx-auto relative z-10">
          <FadeIn>
            <ChapterLabel label="The Transition" />
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-display font-thin text-4xl sm:text-5xl text-contrast tracking-tight leading-tight mb-12">
              Grief became
              <br />
              <span className="gold-shimmer font-extralight">a calling.</span>
            </h2>
          </FadeIn>

          {/* Timeline */}
          <div className="relative pl-8 border-l border-faint/40 space-y-16">
            {[
              {
                year: '2021',
                title: "A Mother's Decision",
                body: 'In the immediate aftermath of losing Ashraf, Mithe made a choice that would define her life: she would not let her grief be silent. She would speak. She would act. She would fight so that no other mother would know this pain.',
              },
              {
                year: '2022',
                title: 'Foundation Established',
                body: 'The Ashraf Habimana Foundation was formally established as a Community Interest Company — a structure built on the principle that every decision, every programme, every pound raised would serve the community directly.',
              },
              {
                year: '2023',
                title: 'First Schools Programme',
                body: "The Foundation launched its flagship schools engagement programme, delivering powerful, age-appropriate sessions to hundreds of young people across the UK \u2014 using Ashraf's story to open conversations that could save lives.",
              },
              {
                year: '2024',
                title: 'National Recognition',
                body: "The Foundation gained national media attention, with Mithe's story and advocacy featured across major UK outlets. The mission resonated \u2014 because it speaks to a truth every community already knows.",
              },
            ].map(({ year, title, body }, i) => (
              <FadeIn key={year} delay={i * 0.12} className="relative">
                {/* Timeline dot */}
                <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-gold ring-4 ring-void" />
                <div className="font-body text-xs text-gold tracking-widest uppercase mb-2">{year}</div>
                <h3 className="font-display font-semibold text-contrast text-xl mb-3">{title}</h3>
                <p className="font-body text-muted text-base leading-loose max-w-2xl">{body}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Chapter 3: The Mission ────────────────────────────────── */}
      <section className="bg-surface py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <ChapterLabel label="The Mission" />
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Mithe portrait area */}
            <FadeIn delay={0.1} className="relative order-2 lg:order-1">
              <div className="relative rounded-3xl overflow-hidden aspect-[16/10] bg-surface-raised">
                <div className="absolute inset-0 bg-gradient-to-br from-void/80 via-transparent to-void/60 z-10" />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(135deg, #1B1B1B 0%, #252525 100%)',
                  }}
                />
                {/* Cinematic portrait mock */}
                <div className="absolute inset-0 flex items-end z-20 p-8">
                  <div>
                    <div className="font-display font-thin text-3xl text-contrast tracking-tight mb-1">
                      Mithe Habimana
                    </div>
                    <div className="font-body text-sm text-gold tracking-wide">
                      Founder & Director
                    </div>
                  </div>
                </div>
                <div className="absolute top-0 left-0 right-0 h-1 gold-gradient z-20" />
              </div>

              {/* Quote card */}
              <div className="mt-4 bg-void rounded-2xl p-6">
                <p className="font-display font-extralight text-xl text-contrast italic leading-snug">
                  "I speak for Ashraf because he can no longer speak for himself.
                  But I speak for every child who still can."
                </p>
              </div>
            </FadeIn>

            {/* Mission copy */}
            <div className="order-1 lg:order-2">
              <FadeIn delay={0.1}>
                <h2 className="font-display font-thin text-4xl sm:text-5xl text-contrast tracking-tight leading-tight mb-8">
                  Driven by love.
                  <br />
                  <span className="text-gold font-extralight">Sustained by purpose.</span>
                </h2>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="font-body text-muted leading-loose text-base mb-6">
                  Today, the Ashraf Habimana Foundation operates at the intersection of
                  community, education, and advocacy. Led by Mithe — a woman of extraordinary
                  courage and clarity of purpose — the Foundation works every day to ensure
                  that Ashraf's name stands not for tragedy, but for transformation.
                </p>
              </FadeIn>
              <FadeIn delay={0.3}>
                <p className="font-body text-muted leading-loose text-base mb-8">
                  Every workshop in a school, every conversation with a young person, every
                  policy paper submitted to government, every family supported through
                  unimaginable loss — it is all Ashraf's legacy made living and active.
                </p>
              </FadeIn>
              <FadeIn delay={0.4}>
                <div className="space-y-3">
                  {[
                    'Youth empowerment programmes',
                    'Fight against violent crimes in schools',
                    'Creating awareness on dangers of knife crime',
                    'Building a resilient youth body',
                    'Building a united and flourishing community',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                      <span className="font-body text-sm text-muted">{item}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="bg-void py-28 px-6 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,175,55,0.07) 0%, transparent 70%)' }}
        />
        <FadeIn className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="font-display font-thin text-4xl sm:text-5xl text-contrast tracking-tight mb-6">
            Be part of
            <br />
            <span className="gold-shimmer font-extralight">Ashraf's story.</span>
          </h2>
          <p className="font-body text-muted text-lg leading-relaxed mb-10">
            Join the Foundation and help us build the world Ashraf deserved to grow up in.
          </p>
          <Link
            to="/get-involved"
            className="group inline-flex items-center gap-3 px-10 py-4 rounded-full gold-gradient text-void font-body font-bold text-sm tracking-wide transition-all duration-300 hover:opacity-90 hover:scale-105"
          >
            Get Involved
            <ArrowRight size={16} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </FadeIn>
      </section>
    </div>
  )
}
