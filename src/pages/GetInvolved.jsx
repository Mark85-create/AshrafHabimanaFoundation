import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ArrowRight, Heart, Users, Megaphone, Check, ChevronDown } from 'lucide-react'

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

/* ── Underline input ─────────────────────────────────────────── */
function UnderlineInput({ label, type = 'text', required = false, as = 'input', options = [] }) {
  const [focused, setFocused] = useState(false)
  const [value, setValue] = useState('')
  const active = focused || value.length > 0

  const base =
    'w-full bg-transparent font-body text-contrast text-base outline-none pt-6 pb-2 peer'

  return (
    <div className="relative">
      <label
        className={`absolute left-0 font-body transition-all duration-300 ease-apple pointer-events-none ${
          active
            ? 'top-0 text-xs text-gold tracking-widest uppercase'
            : 'top-5 text-sm text-muted'
        }`}
      >
        {label}
        {required && <span className="ml-0.5 text-gold">*</span>}
      </label>

      {as === 'textarea' ? (
        <textarea
          rows={4}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`${base} resize-none`}
          required={required}
        />
      ) : as === 'select' ? (
        <select
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`${base} appearance-none cursor-pointer`}
          required={required}
        >
          <option value="" disabled />
          {options.map((o) => (
            <option key={o} value={o} className="bg-surface text-contrast">
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={base}
          required={required}
        />
      )}

      {/* Bottom line */}
      <div className="relative h-px bg-faint mt-0">
        <motion.div
          animate={{ scaleX: focused ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute inset-0 origin-left bg-gold"
        />
      </div>

      {as === 'select' && (
        <ChevronDown
          size={14}
          strokeWidth={1}
          className="absolute right-0 top-6 text-muted pointer-events-none"
        />
      )}
    </div>
  )
}

const amounts = [10, 25, 50, 100, 250]

const ways = [
  {
    icon: Heart,
    title: 'Donate',
    desc: 'A one-off or recurring gift directly funds our schools programme, community events, and family support services.',
    action: 'Give Now',
  },
  {
    icon: Users,
    title: 'Volunteer',
    desc: 'Bring your skills, your time, and your passion. We need mentors, event staff, admin support, and community ambassadors.',
    action: 'Apply to Volunteer',
  },
  {
    icon: Megaphone,
    title: 'Spread the Word',
    desc: 'Share our mission on social media, in your workplace, school, or mosque. Awareness is one of the most powerful gifts you can give.',
    action: 'Share Our Story',
  },
]

export default function GetInvolved() {
  const [donationType, setDonationType] = useState('donate')
  const [selectedAmount, setSelectedAmount] = useState(25)
  const [customAmount, setCustomAmount] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [volunteerSubmitted, setVolunteerSubmitted] = useState(false)

  const handleDonate = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  const handleVolunteer = (e) => {
    e.preventDefault()
    setVolunteerSubmitted(true)
    setTimeout(() => setVolunteerSubmitted(false), 4000)
  }

  return (
    <div className="min-h-screen bg-void pt-20">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 40%, rgba(212,175,55,0.06) 0%, transparent 70%)' }}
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
              Get Involved
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-display font-thin text-5xl sm:text-7xl lg:text-8xl text-contrast leading-none tracking-tighter mb-8"
          >
            You can be
            <br />
            <span className="gold-shimmer font-extralight">the change.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-body text-muted text-lg sm:text-xl max-w-2xl leading-relaxed"
          >
            Every action matters. Every pound, every hour, every shared post
            brings us closer to a world without knife crime.
          </motion.p>
        </div>
      </section>

      {/* ── Three Ways ────────────────────────────────────────────── */}
      <section className="bg-surface py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-faint/20">
            {ways.map(({ icon: Icon, title, desc, action }, i) => (
              <FadeIn
                key={title}
                delay={i * 0.1}
                className="bg-surface p-10 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-gold-ghost flex items-center justify-center mb-6">
                  <Icon size={20} strokeWidth={1} className="text-gold" />
                </div>
                <h3 className="font-display font-semibold text-contrast text-xl mb-4">{title}</h3>
                <p className="font-body text-muted text-sm leading-relaxed mb-8">{desc}</p>
                <button
                  className="flex items-center gap-2 font-body text-sm text-gold group-hover:gap-3 transition-all duration-300"
                  onClick={() => setDonationType(title.toLowerCase())}
                >
                  {action}
                  <ArrowRight size={14} strokeWidth={1} />
                </button>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Donation Form ─────────────────────────────────────────── */}
      <section id="donate" className="bg-void py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            {/* Left: copy */}
            <div>
              <FadeIn>
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-px w-8 bg-gold" />
                  <span className="font-body text-xs text-gold tracking-widest uppercase">Donate</span>
                </div>
                <h2 className="font-display font-thin text-4xl sm:text-5xl text-contrast tracking-tight mb-8">
                  Your gift funds
                  <br />
                  <span className="text-gold font-extralight">real change.</span>
                </h2>
                <p className="font-body text-muted text-base leading-loose mb-10">
                  As a registered CIC, 100% of donations go directly into our
                  programmes. No hidden administration costs, no corporate overhead —
                  just direct impact in communities that need it most.
                </p>
              </FadeIn>

              {/* Impact breakdown */}
              <FadeIn delay={0.15}>
                <div className="space-y-5">
                  {[
                    { amount: '£10', desc: 'Funds one student\'s attendance at a knife crime awareness workshop' },
                    { amount: '£25', desc: 'Covers materials for a full class session in a school' },
                    { amount: '£50', desc: 'Sponsors one community event place for a young person at-risk' },
                    { amount: '£100', desc: 'Funds a full day of outreach in an underserved community' },
                    { amount: '£250', desc: 'Sponsors a family support session for bereaved parents' },
                  ].map(({ amount, desc }) => (
                    <div key={amount} className="flex items-start gap-4">
                      <div className="w-12 flex-shrink-0 font-display font-semibold text-gold text-sm text-right pt-0.5">
                        {amount}
                      </div>
                      <div className="h-px w-px bg-faint flex-shrink-0 mt-2.5" />
                      <p className="font-body text-sm text-muted leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Right: form */}
            <FadeIn delay={0.2} className="bg-surface rounded-3xl p-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                    className="text-center py-16"
                  >
                    <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center mx-auto mb-6">
                      <Check size={24} strokeWidth={2} className="text-void" />
                    </div>
                    <h3 className="font-display font-thin text-3xl text-contrast mb-4">
                      Thank you.
                    </h3>
                    <p className="font-body text-muted text-sm leading-relaxed">
                      Your generosity honours Ashraf's memory and protects young lives.
                      We'll be in touch with a confirmation shortly.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleDonate}
                    className="space-y-8"
                  >
                    <div>
                      <div className="font-body text-xs text-gold tracking-widest uppercase mb-5">
                        Select Amount
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {amounts.map((a) => (
                          <button
                            key={a}
                            type="button"
                            onClick={() => { setSelectedAmount(a); setCustomAmount('') }}
                            className={`px-5 py-2.5 rounded-full font-body text-sm transition-all duration-300 ${
                              selectedAmount === a && !customAmount
                                ? 'gold-gradient text-void font-semibold'
                                : 'border border-faint text-muted hover:border-gold hover:text-gold'
                            }`}
                          >
                            £{a}
                          </button>
                        ))}
                        <div className="relative flex-1 min-w-[100px]">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 font-body text-sm text-muted">
                            £
                          </span>
                          <input
                            type="number"
                            placeholder="Other"
                            value={customAmount}
                            onChange={(e) => {
                              setCustomAmount(e.target.value)
                              setSelectedAmount(null)
                            }}
                            className={`w-full pl-7 pr-3 py-2.5 rounded-full bg-transparent font-body text-sm outline-none transition-all duration-300 ${
                              customAmount
                                ? 'border border-gold text-contrast'
                                : 'border border-faint text-muted'
                            }`}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <UnderlineInput label="First Name" required />
                      <UnderlineInput label="Last Name" required />
                    </div>
                    <UnderlineInput label="Email Address" type="email" required />
                    <UnderlineInput
                      label="Donation Type"
                      as="select"
                      options={['One-time donation', 'Monthly giving', 'Annual pledge']}
                    />
                    <UnderlineInput label="Message (optional)" as="textarea" />

                    <button
                      type="submit"
                      className="w-full py-4 rounded-full gold-gradient text-void font-body font-bold text-sm tracking-wide transition-all duration-300 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
                    >
                      Donate {customAmount ? `£${customAmount}` : selectedAmount ? `£${selectedAmount}` : 'Now'}
                    </button>
                    <p className="font-body text-xs text-faint text-center leading-relaxed">
                      Secured donation. The Ashraf Habimana Foundation is a registered CIC.
                      Gift Aid declarations available on request.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Volunteer Form ─────────────────────────────────────────── */}
      <section className="bg-surface py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            {/* Form */}
            <FadeIn className="bg-void rounded-3xl p-10 order-2 lg:order-1">
              <AnimatePresence mode="wait">
                {volunteerSubmitted ? (
                  <motion.div
                    key="vol-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                    className="text-center py-16"
                  >
                    <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center mx-auto mb-6">
                      <Check size={24} strokeWidth={2} className="text-void" />
                    </div>
                    <h3 className="font-display font-thin text-3xl text-contrast mb-4">
                      Welcome aboard.
                    </h3>
                    <p className="font-body text-muted text-sm leading-relaxed">
                      Thank you for offering your time. Our volunteer coordinator will be
                      in touch within 5 working days.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="vol-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleVolunteer}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <UnderlineInput label="First Name" required />
                      <UnderlineInput label="Last Name" required />
                    </div>
                    <UnderlineInput label="Email Address" type="email" required />
                    <UnderlineInput label="Phone Number" type="tel" />
                    <UnderlineInput
                      label="How can you help?"
                      as="select"
                      options={[
                        'Mentoring young people',
                        'Event support',
                        'Administration',
                        'Fundraising',
                        'Social media & content',
                        'School outreach',
                        'Other',
                      ]}
                      required
                    />
                    <UnderlineInput label="Tell us about yourself" as="textarea" required />
                    <button
                      type="submit"
                      className="w-full py-4 rounded-full gold-gradient text-void font-body font-bold text-sm tracking-wide transition-all duration-300 hover:opacity-90 hover:scale-[1.02]"
                    >
                      Apply to Volunteer
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </FadeIn>

            {/* Copy */}
            <div className="order-1 lg:order-2">
              <FadeIn>
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-px w-8 bg-gold" />
                  <span className="font-body text-xs text-gold tracking-widest uppercase">Volunteer</span>
                </div>
                <h2 className="font-display font-thin text-4xl sm:text-5xl text-contrast tracking-tight mb-8">
                  Give your time.
                  <br />
                  <span className="text-gold font-extralight">Change a life.</span>
                </h2>
                <p className="font-body text-muted text-base leading-loose mb-10">
                  Our volunteers are the heartbeat of the Foundation. From mentors to
                  event coordinators, every role matters — and every volunteer carries
                  forward a piece of Ashraf's spirit.
                </p>
              </FadeIn>

              <FadeIn delay={0.15}>
                <div className="space-y-6">
                  {[
                    { role: 'Youth Mentor', time: '4 hrs/month' },
                    { role: 'Event Coordinator', time: 'Flexible' },
                    { role: 'School Presenter', time: 'As available' },
                    { role: 'Communications', time: 'Remote' },
                  ].map(({ role, time }) => (
                    <div key={role} className="flex items-center justify-between py-4 border-b border-faint/30">
                      <div>
                        <div className="font-display font-semibold text-contrast text-sm">{role}</div>
                        <div className="font-body text-xs text-muted mt-0.5">{time} commitment</div>
                      </div>
                      <ArrowRight size={16} strokeWidth={1} className="text-gold" />
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact / Schools CTA ─────────────────────────────────── */}
      <section className="bg-void py-28 px-6 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,175,55,0.06) 0%, transparent 70%)' }}
        />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <FadeIn>
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-gold/30 font-body text-xs text-gold tracking-widest uppercase">
              Schools & Organisations
            </div>
            <h2 className="font-display font-thin text-4xl sm:text-5xl text-contrast tracking-tight mb-6">
              Bring us to
              <br />
              <span className="gold-shimmer font-extralight">your school.</span>
            </h2>
            <p className="font-body text-muted text-lg leading-relaxed mb-10">
              We deliver powerful, evidence-based workshops tailored for secondary
              schools, colleges, and youth organisations. Sessions are delivered by
              experienced facilitators — including Mithe herself.
            </p>
            <a
              href="mailto:schools@ashrafhabimanafoundation.org"
              className="inline-flex items-center gap-3 px-10 py-4 rounded-full gold-gradient text-void font-body font-bold text-sm tracking-wide transition-all duration-300 hover:opacity-90 hover:scale-105"
            >
              Book a Workshop
              <ArrowRight size={16} strokeWidth={2} />
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
