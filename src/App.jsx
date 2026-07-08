import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'The Log', href: '#log' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Coach', href: '#coach' },
]

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-charcoal/95 backdrop-blur border-b border-charcoal-lighter' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-2xl tracking-widest2 text-chalk">
          FORGE<span className="text-forge">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest2 text-chalk/80">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-forge transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#book"
          className="hidden md:inline-block bg-forge hover:bg-forge-dark text-chalk font-mono text-xs uppercase tracking-widest2 px-5 py-3 transition-colors"
        >
          Book Free Session
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-chalk"
          aria-label="Toggle menu"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-charcoal-light border-t border-charcoal-lighter px-6 py-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-mono text-sm uppercase tracking-widest2 text-chalk/80"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setOpen(false)}
            className="bg-forge text-center text-chalk font-mono text-xs uppercase tracking-widest2 px-5 py-3"
          >
            Book Free Session
          </a>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-24 px-6 overflow-hidden">
      {/* Ambient plate-stack texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <div className="absolute -top-10 -right-20 w-[500px] h-[500px] rounded-full border-[40px] border-chalk" />
        <div className="absolute top-40 -right-40 w-[300px] h-[300px] rounded-full border-[24px] border-chalk" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        <p className="font-mono text-xs uppercase tracking-widest2 text-forge mb-6">
          Online &amp; In-Person Coaching — Austin, TX + Worldwide Remote
        </p>

        <h1 className="font-display text-[15vw] leading-[0.85] md:text-[8rem] tracking-tightest text-chalk uppercase">
          Train like
          <br />
          you mean <span className="text-forge">it</span>
        </h1>

        <p className="mt-8 max-w-xl text-lg text-chalk/80 font-body">
          Coach Alex Rowan builds strength programs for people done guessing their
          way through workouts. No fluff, no fads — just programming that adds up,
          week after week.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#book"
            className="bg-forge hover:bg-forge-dark text-chalk font-mono text-sm uppercase tracking-widest2 px-8 py-4 transition-colors"
          >
            Book Your Free Session
          </a>
          <a
            href="#programs"
            className="border border-chalk/30 hover:border-chalk text-chalk font-mono text-sm uppercase tracking-widest2 px-8 py-4 transition-colors"
          >
            See Programs
          </a>
        </div>

        {/* Scoreboard stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 border-t border-charcoal-lighter">
          {[
            { value: '512', label: 'Clients Coached' },
            { value: '8', label: 'Years Coaching' },
            { value: '96%', label: 'Program Adherence' },
            { value: '0', label: 'Cookie-Cutter Plans' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border-r last:border-r-0 border-charcoal-lighter px-4 py-6 first:pl-0"
            >
              <div className="font-mono text-4xl md:text-5xl text-ochre">{stat.value}</div>
              <div className="font-mono text-[11px] uppercase tracking-widest2 text-chalk/50 mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Coach() {
  return (
    <section id="coach" className="px-6 py-24 bg-charcoal-light">
      <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-2">
          <div className="aspect-[4/5] bg-charcoal-lighter border border-charcoal-lighter flex items-center justify-center">
            <span className="font-mono text-xs uppercase tracking-widest2 text-chalk/40">
              Coach Photo
            </span>
          </div>
        </div>

        <div className="md:col-span-3">
          <p className="font-mono text-xs uppercase tracking-widest2 text-forge mb-4">
            The Coach
          </p>
          <h2 className="font-display text-5xl md:text-6xl uppercase tracking-tightest mb-6">
            Alex Rowan
          </h2>
          <p className="text-chalk/80 text-lg mb-4">
            Former competitive powerlifter, now full-time coach. Alex spent three
            years writing plans in a notebook before ever taking a paying client —
            the same notebook system now runs every program at Forge.
          </p>
          <p className="text-chalk/70 mb-8">
            Certified strength &amp; conditioning specialist (CSCS). Coached clients
            across the US, UK, and Australia entirely online since 2019, alongside
            in-person sessions out of the Austin studio.
          </p>
          <div className="flex gap-8 font-mono text-xs uppercase tracking-widest2 text-chalk/60">
            <span>CSCS Certified</span>
            <span>Ex-Competitive Powerlifter</span>
          </div>
        </div>
      </div>
    </section>
  )
}

const PROGRAMS = [
  {
    num: 'Strength Foundations',
    desc: 'For lifters new to structured training. Learn the big lifts, build a base, and stop wondering if you\'re "doing it right."',
    details: ['3 sessions / week', '12-week block', 'Form review every session'],
  },
  {
    num: 'Fat Loss Reset',
    desc: 'Strength training paired with a nutrition framework you can actually stick to — built around your schedule, not a meal-plan PDF.',
    details: ['4 sessions / week', 'Weekly check-ins', 'Macro coaching included'],
  },
  {
    num: 'Athletic Performance',
    desc: 'For competitive lifters and athletes chasing a specific number or event. Programming adjusts weekly based on your data.',
    details: ['5 sessions / week', 'Competition prep', 'Direct coach messaging'],
  },
]

function Programs() {
  return (
    <section id="programs" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-widest2 text-forge mb-4">
          Programs
        </p>
        <h2 className="font-display text-5xl md:text-6xl uppercase tracking-tightest mb-14 max-w-2xl">
          Pick your starting point
        </h2>

        <div className="grid md:grid-cols-3 gap-px bg-charcoal-lighter">
          {PROGRAMS.map((p) => (
            <div key={p.num} className="bg-charcoal p-8 flex flex-col">
              <h3 className="font-display text-3xl uppercase tracking-tightest text-chalk mb-4">
                {p.num}
              </h3>
              <p className="text-chalk/70 mb-6 flex-1">{p.desc}</p>
              <ul className="space-y-2 mb-8">
                {p.details.map((d) => (
                  <li key={d} className="font-mono text-xs uppercase tracking-widest2 text-chalk/50">
                    {d}
                  </li>
                ))}
              </ul>
              <a
                href="#book"
                className="font-mono text-xs uppercase tracking-widest2 text-forge hover:text-ochre transition-colors"
              >
                Start This Program →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const LOG_ENTRIES = [
  { name: 'M. Sinclair', loc: 'Bristol, UK', change: 'Squat 60kg → 105kg', span: '9 months' },
  { name: 'J. Okafor', loc: 'Melbourne, AU', change: 'Lost 14kg, kept lifting', span: '7 months' },
  { name: 'D. Whitfield', loc: 'Denver, US', change: 'First strict pull-up', span: '4 months' },
  { name: 'R. Ashworth', loc: 'Leeds, UK', change: 'Deadlift 80kg → 150kg', span: '11 months' },
  { name: 'S. Kapoor', loc: 'Toronto, CA', change: 'Back pain-free, squatting again', span: '6 months' },
]

function TrainingLog() {
  return (
    <section id="log" className="px-6 py-24 bg-charcoal-light overflow-hidden">
      <div className="max-w-6xl mx-auto mb-12">
        <p className="font-mono text-xs uppercase tracking-widest2 text-forge mb-4">
          The Training Log
        </p>
        <h2 className="font-display text-5xl md:text-6xl uppercase tracking-tightest max-w-2xl">
          Every client, logged
        </h2>
      </div>

      <div className="max-w-6xl mx-auto border-t border-charcoal-lighter">
        {LOG_ENTRIES.map((entry, i) => (
          <div
            key={entry.name}
            className="grid grid-cols-12 items-center gap-4 py-5 border-b border-charcoal-lighter font-mono text-sm"
          >
            <span className="col-span-2 md:col-span-1 text-chalk/40">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="col-span-5 md:col-span-3 text-chalk uppercase tracking-widest2 text-xs">
              {entry.name}
            </span>
            <span className="hidden md:block md:col-span-3 text-chalk/50 text-xs">
              {entry.loc}
            </span>
            <span className="col-span-5 md:col-span-3 text-ochre text-xs md:text-sm">
              {entry.change}
            </span>
            <span className="col-span-12 md:col-span-2 text-chalk/40 text-xs md:text-right mt-1 md:mt-0">
              {entry.span}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

const PLANS = [
  {
    name: 'Starter',
    price: '$149',
    period: '/month',
    features: ['App-based programming', 'Monthly check-in call', 'Form video reviews'],
    highlight: false,
  },
  {
    name: 'Committed',
    price: '$299',
    period: '/month',
    features: ['Everything in Starter', 'Weekly check-in call', 'Direct coach messaging', 'Nutrition coaching'],
    highlight: true,
  },
  {
    name: 'All-In',
    price: '$549',
    period: '/month',
    features: ['Everything in Committed', '2x live sessions / week', 'Competition-day support'],
    highlight: false,
  },
]

function Pricing() {
  return (
    <section id="pricing" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-widest2 text-forge mb-4">Pricing</p>
        <h2 className="font-display text-5xl md:text-6xl uppercase tracking-tightest mb-14 max-w-2xl">
          Coaching that fits your level
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`p-8 flex flex-col border ${
                plan.highlight
                  ? 'border-forge bg-charcoal-light'
                  : 'border-charcoal-lighter'
              }`}
            >
              {plan.highlight && (
                <span className="font-mono text-[10px] uppercase tracking-widest2 text-forge mb-4">
                  Most Coached
                </span>
              )}
              <h3 className="font-display text-3xl uppercase tracking-tightest mb-2">
                {plan.name}
              </h3>
              <div className="mb-6">
                <span className="font-mono text-4xl text-chalk">{plan.price}</span>
                <span className="font-mono text-sm text-chalk/50">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="text-sm text-chalk/70 flex gap-2">
                    <span className="text-ochre">—</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#book"
                className={`text-center font-mono text-xs uppercase tracking-widest2 px-6 py-4 transition-colors ${
                  plan.highlight
                    ? 'bg-forge hover:bg-forge-dark text-chalk'
                    : 'border border-chalk/30 hover:border-chalk text-chalk'
                }`}
              >
                Choose {plan.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const TESTIMONIALS = [
  {
    quote: 'Alex writes programs like he\'s watching every session. Nothing about my plan feels copy-pasted.',
    name: 'M. Sinclair',
    loc: 'Bristol, UK',
  },
  {
    quote: 'First coach who cared more about my squat pattern than selling me a supplement stack.',
    name: 'D. Whitfield',
    loc: 'Denver, US',
  },
  {
    quote: 'Six months in and I still look forward to opening the app to see what\'s next.',
    name: 'J. Okafor',
    loc: 'Melbourne, AU',
  },
]

function Testimonials() {
  return (
    <section className="px-6 py-24 bg-charcoal-light">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((t) => (
          <div key={t.name} className="border-l-2 border-forge pl-6">
            <p className="text-chalk/90 text-lg mb-6">&ldquo;{t.quote}&rdquo;</p>
            <p className="font-mono text-xs uppercase tracking-widest2 text-chalk/50">
              {t.name} — {t.loc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

function BookSession() {
  const [form, setForm] = useState({ name: '', email: '', goal: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="book" className="px-6 py-24">
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-mono text-xs uppercase tracking-widest2 text-forge mb-4">
          Start Here
        </p>
        <h2 className="font-display text-5xl md:text-6xl uppercase tracking-tightest mb-6">
          Book your free session
        </h2>
        <p className="text-chalk/70 mb-12 max-w-lg mx-auto">
          15 minutes, no obligation. We talk about your goals, your training
          history, and whether Forge is the right fit — nothing gets sold on
          this call.
        </p>

        {submitted ? (
          <div className="border border-ochre p-10">
            <p className="font-display text-2xl uppercase tracking-tightest text-ochre mb-2">
              Logged.
            </p>
            <p className="text-chalk/70">
              Alex will email you within one business day to find a time.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-4 text-left">
            <div>
              <label className="font-mono text-xs uppercase tracking-widest2 text-chalk/50 block mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full bg-charcoal-light border border-charcoal-lighter focus:border-forge outline-none px-4 py-3 text-chalk"
                placeholder="Jordan Lee"
              />
            </div>
            <div>
              <label className="font-mono text-xs uppercase tracking-widest2 text-chalk/50 block mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full bg-charcoal-light border border-charcoal-lighter focus:border-forge outline-none px-4 py-3 text-chalk"
                placeholder="jordan@email.com"
              />
            </div>
            <div>
              <label className="font-mono text-xs uppercase tracking-widest2 text-chalk/50 block mb-2">
                Main Goal
              </label>
              <textarea
                name="goal"
                rows="3"
                value={form.goal}
                onChange={handleChange}
                className="w-full bg-charcoal-light border border-charcoal-lighter focus:border-forge outline-none px-4 py-3 text-chalk resize-none"
                placeholder="Get stronger, lose fat, fix my squat..."
              />
            </div>
            <button
              type="submit"
              className="mt-4 bg-forge hover:bg-forge-dark text-chalk font-mono text-sm uppercase tracking-widest2 px-8 py-4 transition-colors"
            >
              Request My Session
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="px-6 py-12 border-t border-charcoal-lighter">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-display text-xl tracking-widest2 text-chalk">
          FORGE<span className="text-forge">.</span>
        </span>
        <p className="font-mono text-xs text-chalk/40 uppercase tracking-widest2">
          © {new Date().getFullYear()} Forge Fitness — Austin, TX
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Coach />
        <Programs />
        <TrainingLog />
        <Pricing />
        <Testimonials />
        <BookSession />
      </main>
      <Footer />
    </div>
  )
}
