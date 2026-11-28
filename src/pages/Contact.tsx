import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { CONTACT, SERVICES } from "@/data/site";
import { Reveal } from "@/components/Motion";

type Errors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

function validate(d: Record<string, string>): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) e.email = "Please enter a valid email address.";
  if (d.phone && !/^[+\d][\d\s().-]{6,}$/.test(d.phone)) e.phone = "Please enter a valid phone number.";
  if (d.message.trim().length < 10) e.message = "Tell us a little more (10+ characters).";
  return e;
}

/** Validated contact form. The rebuild has no backend, so submissions stay in the browser. */
export function ContactForm({ compact }: { compact?: boolean }) {
  const [params] = useSearchParams();
  const booking = params.get("topic") === "booking";
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSent(data.name.split(" ")[0]!);
    e.currentTarget.reset();
  }

  const err = (k: keyof Errors) => errors[k] && <p id={`${k}-error`} className="mt-1 text-xs text-rose-300">{errors[k]}</p>;

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-emerald-300/30 bg-emerald-400/10 p-8 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-300" />
          <h3 className="mt-4 text-xl font-bold">Thanks, {sent}!</h3>
          <p className="mt-2 text-white/75">Your message is in. A member of our team will reach out within one business day.</p>
          <button onClick={() => setSent(null)} className="btn-ghost mt-6">Send another message</button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="sr-only">Name</label>
            <input id="name" name="name" placeholder="Full name *" className="field" aria-invalid={!!errors.name} aria-describedby="name-error" />
            {err("name")}
          </div>
          <div>
            <label htmlFor="email" className="sr-only">Email</label>
            <input id="email" name="email" type="email" placeholder="Email address *" className="field" aria-invalid={!!errors.email} aria-describedby="email-error" />
            {err("email")}
          </div>
          <div>
            <label htmlFor="phone" className="sr-only">Phone</label>
            <input id="phone" name="phone" type="tel" placeholder="Phone number" className="field" aria-invalid={!!errors.phone} aria-describedby="phone-error" />
            {err("phone")}
          </div>
          <div>
            <label htmlFor="service" className="sr-only">Service</label>
            <select id="service" name="service" className="field [&>option]:text-navy" defaultValue={booking ? "Book a call" : ""}>
              <option value="">Select a service</option>
              <option>Book a call</option>
              {SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className="sr-only">Message</label>
            <textarea id="message" name="message" rows={compact ? 4 : 6} placeholder="How can we help? *" className="field resize-none" aria-invalid={!!errors.message} aria-describedby="message-error" />
            {err("message")}
          </div>
          <div className="sm:col-span-2">
            <button className="btn-primary"><Send className="h-4 w-4" />Send message</button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

export default function Contact() {
  return (
    <section className="container py-20">
      <Reveal className="max-w-2xl">
        <p className="eyebrow">Contact</p>
        <h1 className="h-display mt-4 sm:text-6xl">Let's build your pipeline.</h1>
        <p className="mt-4 text-white/75">Tell us about your markets and buying criteria — we'll put together a campaign plan.</p>
      </Reveal>
      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.6fr]">
        <Reveal className="glass space-y-6 p-8">
          {[
            [Mail, "Email", CONTACT.email, `mailto:${CONTACT.email}`],
            [Phone, "Phone", CONTACT.phone, CONTACT.phoneHref],
            [MapPin, "Office", CONTACT.address, undefined],
          ].map(([Icon, label, value, href]) => {
            const I = Icon as typeof Mail;
            return (
              <div key={label as string} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-500"><I className="h-5 w-5" /></span>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-brand-300">{label as string}</div>
                  {href ? <a href={href as string} className="font-semibold hover:text-cyan-300">{value as string}</a> : <div className="font-semibold">{value as string}</div>}
                </div>
              </div>
            );
          })}
        </Reveal>
        <Reveal delay={0.1} className="glass p-8">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
