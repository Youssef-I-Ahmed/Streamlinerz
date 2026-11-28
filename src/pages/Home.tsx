import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, AudioLines, Check, CheckCircle2, Clock, Download, Gauge, Layers, Minus, Phone, Sparkles, Target, TrendingUp } from "lucide-react";
import { COMPARE, CONTACT, PARTNERS, POSTS, SERVICES, STATS, STEPS, TESTIMONIALS, WHY } from "@/data/site";
import { Counter, Reveal, SectionTitle } from "@/components/Motion";
import { ContactForm } from "./Contact";

const WHY_ICONS = [Clock, Target, Gauge, TrendingUp, Layers];

/** Animated "Call answered → Qualified → Delivered to CRM" loop from the hero. */
function PipelineOrbit() {
  const nodes = [
    { label: "Call Answered", Icon: AudioLines, pos: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" },
    { label: "Qualified", Icon: CheckCircle2, pos: "right-[6%] bottom-[14%] translate-x-1/2" },
    { label: "Delivered to CRM", Icon: Download, pos: "left-[6%] bottom-[14%] -translate-x-1/2" },
  ];
  return (
    <div className="glass relative flex aspect-square w-full max-w-md flex-col items-center justify-center p-10">
      <div className="relative aspect-square w-[78%]">
        <div className="absolute inset-0 rounded-full border border-dashed border-brand-300/40" />
        <div className="absolute inset-0 animate-orbit">
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_14px_4px_rgba(34,211,238,.7)]" />
        </div>
        <div className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white">
          <span className="logo-mask h-8 w-8 text-navy" />
        </div>
        {nodes.map(({ label, Icon, pos }, i) => (
          <div key={label} className={`absolute flex flex-col items-center gap-2 ${pos}`}>
            <span className="relative grid h-12 w-12 place-items-center rounded-full bg-brand-500 shadow-lg">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-400" style={{ animationDelay: `${i * 0.8}s` }} />
              <Icon className="relative h-5 w-5" />
            </span>
            <span className="whitespace-nowrap text-[11px] font-bold">{label}</span>
          </div>
        ))}
      </div>
      <p className="absolute bottom-5 text-[10px] font-bold tracking-[0.3em] text-brand-300">RUNS CONTINUOUSLY</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="container grid min-h-[calc(100svh-100px)] items-center gap-10 py-16 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="glass p-8 sm:p-12">
          <p className="eyebrow">Expert BPO & Lead Generation Services</p>
          <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] sm:text-6xl">
            Real Conversations.
            <br />
            <span className="text-brand-400">Faster Pipelines.</span>
          </h1>
          <p className="mt-6 max-w-lg text-white/75">
            We find, qualify, and deliver motivated seller opportunities straight to your CRM, so you spend your time closing deals, not chasing cold leads.
          </p>
          <Link to={CONTACT.bookingPath} className="btn-primary mt-8">Book Now <ArrowRight className="h-4 w-4" /></Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.15 }} className="flex justify-center lg:justify-end">
          <PipelineOrbit />
        </motion.div>
      </section>

      {/* About */}
      <section className="container py-24">
        <div className="glass grid items-center gap-10 p-8 lg:grid-cols-2 lg:p-12">
          <Reveal className="grid grid-cols-2 gap-3">
            <img src="/images/team-table.jpg" alt="Streamlinerz team planning a campaign" className="col-span-2 h-56 w-full rounded-2xl object-cover" loading="lazy" />
            <img src="/images/customer-support.jpg" alt="Caller speaking with a homeowner" className="h-36 w-full rounded-2xl object-cover" loading="lazy" />
            <img src="/images/operations.jpg" alt="Operations dashboard" className="h-36 w-full rounded-2xl object-cover" loading="lazy" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Get to know Streamlinerz</p>
            <h2 className="h-display mt-4">Built to Scale With You One Campaign, One Lead, One Win at a Time</h2>
            <p className="mt-5 text-white/75">
              At Streamlinerz, we help real estate investors run smarter, more efficient operations by taking care of the behind-the-scenes work. Whether it is generating leads, handling data, managing IT, or supporting marketing efforts, we have the tools and talent to make it easier.
            </p>
            <Link to="/about" className="btn-ghost mt-8">Discover How We Work</Link>
          </Reveal>
        </div>
      </section>

      {/* Why */}
      <section className="container py-24">
        <SectionTitle eyebrow="Why Streamlinerz" title="A fully managed lead generation system," accent="built for investors" center />
        <Reveal className="mx-auto mt-4 max-w-2xl text-center text-white/70">
          We handle sourcing, calling, and qualification, so you spend your time working real opportunities, not creating them from scratch.
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {WHY.map(([title, body], i) => {
            const Icon = WHY_ICONS[i]!;
            return (
              <Reveal key={title} delay={i * 0.06} className="glass p-6">
                <Icon className="h-7 w-7 text-cyan-300" />
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-sm text-white/70">{body}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Services */}
      <section className="container py-24">
        <SectionTitle eyebrow="Services" title="We Are Offering All Kinds of" accent="IT Solutions Services" />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08}>
              <Link to={`/services/${s.slug}`} className="glass group flex h-full flex-col p-7 transition hover:-translate-y-1 hover:border-brand-300/50">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500/30 transition group-hover:bg-brand-500"><s.icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm text-white/70">{s.short}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-cyan-300">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={0.16}>
            <Link to="/services" className="glass flex h-full min-h-[220px] items-center justify-center p-7 text-lg font-bold text-cyan-300 hover:border-brand-300/50">View all services →</Link>
          </Reveal>
        </div>
      </section>

      {/* Working process stats */}
      <section className="container py-24">
        <div className="glass ml-auto max-w-4xl p-8 lg:p-12">
          <p className="eyebrow">Working Process</p>
          <h2 className="h-display mt-4">Our Working Process - How We Work</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {STATS.map((s) => (
              <Reveal key={s.label}>
                <div className="text-5xl font-extrabold text-cyan-300"><Counter to={s.value} suffix={s.suffix} /></div>
                <div className="mt-2 font-bold">{s.label}</div>
                <p className="mt-1 text-sm text-white/65">{s.body}</p>
              </Reveal>
            ))}
          </div>
          <Link to="/contact" className="btn-primary mt-10">Contact Us</Link>
        </div>
      </section>

      {/* How it works */}
      <section className="container py-24">
        <SectionTitle eyebrow="How it works" title="FROM RAW DATA TO A" accent="READY-TO-BOOK CONVERSATION" center />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-3">
          {STEPS.map(([title, body], i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <li className="text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-brand-300/40 bg-brand-500/20 text-lg font-extrabold text-cyan-300">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-extrabold uppercase tracking-wide">{title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm text-white/70">{body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Comparison */}
      <section className="container py-24">
        <SectionTitle eyebrow="How we compare" title="Streamlinerz vs" accent="any other solution" center />
        <Reveal className="glass mt-12 overflow-x-auto p-2">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-white/60">
                <th className="p-4">Features</th>
                {COMPARE.columns.map((c, i) => <th key={c} className={`p-4 text-center ${i === 0 ? "rounded-t-2xl bg-brand-500 text-white" : ""}`}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {COMPARE.rows.map(([feature, vals]) => (
                <tr key={feature} className="border-t border-white/10">
                  <td className="p-4 font-semibold">{feature}</td>
                  {vals.map((v, i) => (
                    <td key={i} className={`p-4 text-center ${i === 0 ? "bg-brand-500/90" : ""}`}>
                      {v ? <Check className="mx-auto h-5 w-5 text-cyan-300" aria-label="Yes" /> : <Minus className="mx-auto h-5 w-5 text-white/30" aria-label="No" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container">
          <SectionTitle eyebrow="Testimonials" title="See what real investors say about" accent="Streamlinerz" center />
        </div>
        <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex w-max animate-marquee gap-5 hover:[animation-play-state:paused]">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
              <figure key={i} className="glass w-[380px] shrink-0 p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-500 text-sm font-bold">{t.initials}</span>
                  <figcaption>
                    <div className="font-bold">{t.initials}</div>
                    <div className="text-xs text-white/60">{t.role} · {t.company}</div>
                  </figcaption>
                  <span className="ml-auto text-4xl leading-none text-cyan-300">”</span>
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-white/85">“{t.quote}”</blockquote>
              </figure>
            ))}
          </div>
        </div>
        <div className="container mt-20 text-center">
          <Reveal>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Trusted by real estate investors and PPL platforms across the US</h2>
            <p className="mt-3 text-white/70">Teams closing more deals every month rely on our workflows to keep leads moving.</p>
          </Reveal>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {PARTNERS.map((p) => <span key={p} className="rounded-xl bg-white px-6 py-3 text-sm font-extrabold tracking-wide text-navy shadow">{p}</span>)}
          </div>
        </div>
      </section>

      {/* Blog teaser */}
      <section className="container py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="Insights" title="Read Our Latest" accent="Tips & Tricks" />
          <Link to="/blog" className="btn-ghost">View all articles →</Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {POSTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link to={`/blog/${p.slug}`} className="glass group block overflow-hidden">
                <img src={p.image} alt="" loading="lazy" className="h-44 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="p-6">
                  <p className="text-xs font-bold text-cyan-300">{p.category} · {new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
                  <h3 className="mt-2 font-bold leading-snug">{p.title}</h3>
                  <p className="mt-2 text-sm text-white/65">{p.excerpt}</p>
                  <span className="mt-4 inline-block text-sm font-bold text-cyan-300">Learn More →</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Call + contact */}
      <section className="container grid gap-6 pb-24 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="glass flex flex-col justify-center p-10">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-500"><Phone className="h-6 w-6" /></span>
          <p className="mt-6 text-xs font-bold tracking-[0.25em] text-brand-300">CALL US 24/7</p>
          <a href={CONTACT.phoneHref} className="mt-2 text-3xl font-extrabold hover:text-cyan-300">{CONTACT.phone}</a>
          <p className="mt-4 text-white/70">Have an idea or project in mind? Call us or schedule an appointment. Our representative will reply shortly.</p>
          <Link to={CONTACT.bookingPath} className="btn-primary mt-8 self-start"><Sparkles className="h-4 w-4" />Let's Talk</Link>
        </Reveal>
        <Reveal delay={0.1} className="glass p-8 lg:p-10">
          <p className="eyebrow">Let's talk</p>
          <h2 className="h-display mt-3 text-3xl sm:text-4xl">Speak With Expert Team.</h2>
          <div className="mt-6"><ContactForm compact /></div>
        </Reveal>
      </section>
    </>
  );
}
