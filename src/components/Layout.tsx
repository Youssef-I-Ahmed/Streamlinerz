import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ChevronDown, Facebook, Instagram, Linkedin, Mail, MapPin, Menu, Phone, Twitter, X, Youtube } from "lucide-react";
import clsx from "clsx";
import { CONTACT, SERVICES } from "@/data/site";
import { Constellation } from "./Constellation";
import { ChatWidget } from "./ChatWidget";

const NAV = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Blog", "/blog"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
] as const;

export function Wordmark({ dark }: { dark?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Streamlinerz home">
      <span className={clsx("logo-mask h-7 w-7", dark ? "text-navy" : "text-white")} />
      <span className={clsx("text-lg font-extrabold tracking-wide", dark ? "text-brand-500" : "text-white")}>STREAMLINERZ</span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [services, setServices] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
    setServices(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden bg-brand-500 text-[11px] font-semibold text-white md:block">
        <div className="container flex h-9 items-center gap-6">
          <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-1.5 hover:underline"><Mail className="h-3.5 w-3.5" />{CONTACT.email}</a>
          <a href={CONTACT.phoneHref} className="flex items-center gap-1.5 hover:underline"><Phone className="h-3.5 w-3.5" />{CONTACT.phone}</a>
          <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{CONTACT.address}</span>
          <span className="ml-auto flex items-center gap-3 opacity-90">
            {[Facebook, Twitter, Linkedin, Instagram, Youtube].map((Icon, i) => <Icon key={i} className="h-3.5 w-3.5" aria-hidden />)}
          </span>
        </div>
      </div>
      <nav className="border-b border-black/5 bg-white text-navy shadow-sm" aria-label="Main">
        <div className="container flex h-16 items-center justify-between">
          <Wordmark dark />
          <ul className="hidden items-center gap-8 text-sm font-semibold md:flex">
            {NAV.map(([label, to]) =>
              label === "Services" ? (
                <li key={to} className="relative" onMouseEnter={() => setServices(true)} onMouseLeave={() => setServices(false)}>
                  <NavLink to={to} className={({ isActive }) => clsx("flex items-center gap-1 hover:text-brand-500", isActive && "text-brand-500")} aria-haspopup="true" aria-expanded={services}>
                    Services <ChevronDown className="h-3.5 w-3.5" />
                  </NavLink>
                  <AnimatePresence>
                    {services && (
                      <motion.ul
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="absolute left-1/2 top-full w-72 -translate-x-1/2 rounded-2xl border border-black/5 bg-white p-2 shadow-xl"
                      >
                        {SERVICES.map((s) => (
                          <li key={s.slug}>
                            <Link to={`/services/${s.slug}`} className="flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium hover:bg-brand-50">
                              <s.icon className="h-4 w-4 text-brand-500" /> {s.title}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              ) : (
                <li key={to}>
                  <NavLink to={to} end className={({ isActive }) => clsx("hover:text-brand-500", isActive && "text-brand-500")}>{label}</NavLink>
                </li>
              ),
            )}
          </ul>
          <Link to={CONTACT.bookingPath} className="hidden rounded-full bg-brand-500 px-5 py-2 text-sm font-bold text-white transition hover:bg-brand-600 lg:inline-flex">Book Now</Link>
          <button className="rounded-lg p-2 md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden border-t md:hidden">
              {NAV.map(([label, to]) => (
                <li key={to}><NavLink to={to} end className="block px-6 py-3 font-semibold hover:bg-brand-50">{label}</NavLink></li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

/** The logo mark drifts down the page as you scroll and settles above the footer. */
function LogoJourney() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
  const x = useTransform(p, [0, 0.25, 0.5, 0.75, 1], ["62vw", "10vw", "70vw", "12vw", "12vw"]);
  const y = useTransform(p, [0, 1], ["38vh", "62vh"]);
  const rotate = useTransform(p, [0, 1], [0, 360]);
  const scale = useTransform(p, [0, 0.9, 1], [1, 0.9, 0.6]);
  return (
    <motion.div aria-hidden style={{ x, y, rotateY: rotate, scale }} className="pointer-events-none fixed left-0 top-0 -z-[5] hidden lg:block">
      <span className="logo-mask block h-28 w-28 text-cyan-300/80 drop-shadow-[0_0_30px_rgba(34,211,238,0.6)]" />
    </motion.div>
  );
}

function Footer() {
  return (
    <footer className="bg-brand-50 text-navy">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Wordmark dark />
          <p className="mt-4 max-w-xs text-sm text-navy/70">Fully managed lead generation and back-office support for real estate investors.</p>
        </div>
        <div>
          <h3 className="font-bold">IT Services</h3>
          <ul className="mt-4 space-y-2 text-sm text-navy/75">
            {SERVICES.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`} className="hover:text-brand-500">{s.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-bold">Contact Info</h3>
          <ul className="mt-4 space-y-2 text-sm text-navy/75">
            <li>{CONTACT.address}</li>
            <li><a href={CONTACT.phoneHref} className="hover:text-brand-500">{CONTACT.phone}</a></li>
            <li><a href={`mailto:${CONTACT.email}`} className="hover:text-brand-500">{CONTACT.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy/10">
        <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-navy/60 sm:flex-row">
          <span>© Streamlinerz {new Date().getFullYear()} All Rights Reserved.</span>
          <span className="flex gap-4"><Link to="/faq" className="hover:text-brand-500">Privacy Policy</Link><Link to="/faq" className="hover:text-brand-500">Terms & Conditions</Link></span>
        </div>
      </div>
    </footer>
  );
}

export function Layout() {
  const { pathname } = useLocation();
  // Block body on purpose: newer browsers return a Promise from scrollTo, which React would treat as a cleanup.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return (
    <div className="relative isolate flex min-h-screen flex-col">
      <Constellation />
      <LogoJourney />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
