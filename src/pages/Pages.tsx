import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, Search } from "lucide-react";
import { CONTACT, FAQS, POSTS, SERVICES, STATS, STEPS, WHY } from "@/data/site";
import { Counter, Reveal } from "@/components/Motion";

function PageHero({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <Reveal className="container max-w-3xl py-20 text-center">
      <p className="eyebrow justify-center">{eyebrow}</p>
      <h1 className="h-display mt-4 sm:text-6xl">{title}</h1>
      {body && <p className="mx-auto mt-5 max-w-2xl text-white/75">{body}</p>}
    </Reveal>
  );
}

export function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="The team behind your pipeline." body="Streamlinerz is a BPO built for real estate. We run the sourcing, calling, qualification and back-office work so investors can focus on closing." />
      <section className="container grid gap-6 pb-16 lg:grid-cols-2">
        <Reveal><img src="/images/team.jpg" alt="Streamlinerz team" className="h-full min-h-[320px] w-full rounded-3xl object-cover" /></Reveal>
        <Reveal delay={0.1} className="glass p-10">
          <h2 className="text-2xl font-extrabold">Built to Scale With You</h2>
          <p className="mt-4 text-white/75">One campaign, one lead, one win at a time. We started as callers for a handful of investors and grew into a managed team covering data, calling, QA and IT.</p>
          <ul className="mt-6 space-y-3">
            {WHY.map(([t, b]) => (
              <li key={t} className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" /><span><b>{t}.</b> <span className="text-white/75">{b}</span></span></li>
            ))}
          </ul>
        </Reveal>
      </section>
      <section className="container grid gap-5 pb-16 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s) => (
          <Reveal key={s.label} className="glass p-7 text-center">
            <div className="text-4xl font-extrabold text-cyan-300"><Counter to={s.value} suffix={s.suffix} /></div>
            <div className="mt-2 text-sm font-bold">{s.label}</div>
          </Reveal>
        ))}
      </section>
      <section className="container pb-24">
        <div className="glass p-10">
          <h2 className="text-2xl font-extrabold">How we work</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map(([t, b], i) => (
              <li key={t}><span className="text-sm font-extrabold text-cyan-300">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-1 font-bold">{t}</h3><p className="mt-1 text-sm text-white/70">{b}</p></li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

export function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Everything behind a full pipeline." body="Mix and match the services you need, or let us run the whole system end to end." />
      <section className="container grid gap-6 pb-24 lg:grid-cols-2">
        {SERVICES.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 2) * 0.08}>
            <Link to={`/services/${s.slug}`} className="glass group flex h-full flex-col overflow-hidden sm:flex-row">
              <img src={s.image} alt="" loading="lazy" className="h-48 w-full object-cover sm:h-auto sm:w-48" />
              <div className="flex flex-1 flex-col p-7">
                <s.icon className="h-7 w-7 text-cyan-300" />
                <h2 className="mt-3 text-xl font-bold">{s.title}</h2>
                <p className="mt-2 flex-1 text-sm text-white/70">{s.short}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-cyan-300">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>
    </>
  );
}

export function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return <Navigate to="/services" replace />;
  const others = SERVICES.filter((s) => s.slug !== slug);
  return (
    <section className="container grid gap-8 py-16 lg:grid-cols-[1fr_320px]">
      <Reveal className="glass overflow-hidden">
        <img src={service.image} alt="" className="h-72 w-full object-cover" />
        <div className="p-8 lg:p-10">
          <Link to="/services" className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-300 hover:underline"><ArrowLeft className="h-4 w-4" />All services</Link>
          <h1 className="h-display mt-4">{service.title}</h1>
          <p className="mt-4 text-white/80">{service.intro}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {service.points.map((p) => (
              <li key={p} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm"><CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-300" />{p}</li>
            ))}
          </ul>
          <Link to={CONTACT.bookingPath} className="btn-primary mt-10">Book a call about this service</Link>
        </div>
      </Reveal>
      <aside className="space-y-4">
        <div className="glass p-6">
          <h2 className="font-bold">Other services</h2>
          <ul className="mt-3 space-y-1">
            {others.map((s) => (
              <li key={s.slug}><Link to={`/services/${s.slug}`} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm hover:bg-white/10"><s.icon className="h-4 w-4 text-cyan-300" />{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div className="glass p-6">
          <p className="text-xs font-bold tracking-[0.25em] text-brand-300">CALL US 24/7</p>
          <a href={CONTACT.phoneHref} className="mt-2 block text-2xl font-extrabold hover:text-cyan-300">{CONTACT.phone}</a>
        </div>
      </aside>
    </section>
  );
}

export function Blog() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = ["All", ...new Set(POSTS.map((p) => p.category))];
  const posts = useMemo(
    () => POSTS.filter((p) => (cat === "All" || p.category === cat) && (p.title + p.excerpt).toLowerCase().includes(q.toLowerCase())),
    [q, cat],
  );
  return (
    <>
      <PageHero eyebrow="Insights" title="Tips & tricks for investors." />
      <section className="container pb-24">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${cat === c ? "bg-white text-navy" : "border border-white/20 hover:bg-white/10"}`}>{c}</button>
            ))}
          </div>
          <label className="relative sm:w-72">
            <span className="sr-only">Search articles</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" className="field pl-10" />
          </label>
        </div>
        <motion.div layout className="mt-10 grid gap-5 md:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {posts.map((p) => (
              <motion.div layout key={p.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Link to={`/blog/${p.slug}`} className="glass group block h-full overflow-hidden">
                  <img src={p.image} alt="" loading="lazy" className="h-44 w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="p-6">
                    <p className="text-xs font-bold text-cyan-300">{p.category}</p>
                    <h2 className="mt-2 font-bold leading-snug">{p.title}</h2>
                    <p className="mt-2 text-sm text-white/65">{p.excerpt}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {posts.length === 0 && <p className="mt-10 text-center text-white/70">No articles match “{q}”.</p>}
      </section>
    </>
  );
}

export function Post() {
  const { slug } = useParams();
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return <Navigate to="/blog" replace />;
  return (
    <article className="container max-w-3xl py-16">
      <Link to="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-300 hover:underline"><ArrowLeft className="h-4 w-4" />All articles</Link>
      <p className="mt-6 text-xs font-bold uppercase tracking-widest text-brand-300">{post.category} · {new Date(post.date).toLocaleDateString("en-US", { dateStyle: "long" })}</p>
      <h1 className="h-display mt-3">{post.title}</h1>
      <img src={post.image} alt="" className="mt-8 h-72 w-full rounded-3xl object-cover" />
      <div className="glass mt-8 space-y-5 p-8 leading-relaxed text-white/85">
        {post.body.map((para, i) => <p key={i}>{para}</p>)}
      </div>
    </article>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions, answered." />
      <section className="container max-w-3xl pb-24">
        <div className="space-y-3">
          {FAQS.map(([q, a], i) => (
            <div key={q} className="glass overflow-hidden rounded-2xl">
              <button className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-bold" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                {q}
                <ChevronDown className={`h-5 w-5 shrink-0 transition ${open === i ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                    <p className="px-6 pb-5 text-white/75">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-white/70">Still have questions? <Link to="/contact" className="font-bold text-cyan-300 hover:underline">Contact our team</Link></p>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <section className="container grid min-h-[60vh] place-items-center text-center">
      <div>
        <span className="logo-mask mx-auto block h-16 w-16 text-cyan-300" />
        <p className="mt-6 text-sm font-bold tracking-widest text-brand-300">404</p>
        <h1 className="mt-2 text-3xl font-extrabold">This page dropped the call.</h1>
        <Link to="/" className="btn-primary mt-8">Back home</Link>
      </div>
    </section>
  );
}
