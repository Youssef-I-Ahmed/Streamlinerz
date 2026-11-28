import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, MessageSquare, X } from "lucide-react";

/** "Have a question?" widget — validates in the browser; nothing is sent. */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (!String(data.get("name")).trim()) return setError("Please add your name.");
    if (!/^\S+@\S+\.\S+$/.test(String(data.get("email")))) return setError("Please add a valid email.");
    setError("");
    setSent(true);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="absolute bottom-16 right-0 w-80 overflow-hidden rounded-2xl bg-white text-navy shadow-2xl"
          >
            <div className="bg-brand-500 px-4 py-3 font-bold text-white">Have a question?</div>
            {sent ? (
              <div className="p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
                <p className="mt-3 text-sm font-semibold">Thanks! A representative will get right back to you.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-3 p-4 text-sm" noValidate>
                <p className="rounded-xl bg-brand-50 p-3 text-xs">Enter your question below and a representative will get right back to you.</p>
                <input name="name" placeholder="Name" className="w-full rounded-lg border px-3 py-2" />
                <input name="email" type="email" placeholder="Email" className="w-full rounded-lg border px-3 py-2" />
                <textarea name="message" rows={3} placeholder="Message" className="w-full resize-none rounded-lg border px-3 py-2" />
                {error && <p className="text-xs text-red-600">{error}</p>}
                <button className="w-full rounded-lg bg-brand-500 py-2 font-bold text-white hover:bg-brand-600">Send</button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => {
          setOpen((o) => !o);
          setSent(false);
        }}
        aria-label={open ? "Close chat" : "Open chat"}
        className="grid h-14 w-14 place-items-center rounded-full bg-brand-500 text-white shadow-lg transition hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>
    </div>
  );
}
