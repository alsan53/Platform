"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Mail,
  MoonStar,
  Send,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL, feedbackMailto } from "@/lib/contact";
import { fadeUp, staggerContainer, viewportOnce, EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/* Gambar lokal — ikut ter-bundle di folder proyek (public/images). */
const GATHERING_IMAGE = "/images/about/gathering.jpg";
const MOON_IMAGE = "/images/about/moon.png";

const REASONS = [
  {
    index: "01",
    title: "The signal gets lost",
    body: "The show that would have changed your year usually dies in a group chat, a story that expires, or a listing nobody refreshed. We built YUEVENT so that stop being the default.",
  },
  {
    index: "02",
    title: "One grid, five frequencies",
    body: "Technology, music, business, gaming, and design used to live on different planets. The radar puts them on one map — dated, located, and ranked by how soon they happen.",
  },
  {
    index: "03",
    title: "Straight to the source",
    body: "We don't resell the ticket. Every event opens the organizer's official site, so the room you walk into is the one that was actually announced.",
  },
] as const;

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface SentNote {
  name: string;
  email: string;
  message: string;
  id: string;
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function AboutView() {
  return (
    <div className="pb-8 pt-24 sm:pt-28">
      <AboutHero />
      <WhySection />
      <NameSection />
      <FeedbackSection />
    </div>
  );
}

function AboutHero() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={staggerContainer(0.1, 0.05)}
        initial="hidden"
        animate="visible"
        className="max-w-3xl"
      >
        <motion.div variants={fadeUp}>
          <Badge
            variant="glass"
            className="gap-2 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em]"
          >
            <Sparkles className="size-3 text-cyan-300" />
            About · Transmission 03
          </Badge>
        </motion.div>
        <motion.h1
          variants={fadeUp}
          className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl"
        >
          A moonlit grid for the nights{" "}
          <span className="text-cyan-300 [text-shadow:0_0_28px_rgba(34,211,238,0.45)]">
            worth leaving home for
          </span>
          .
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
        >
          YUEVENT is an event radar with a name borrowed from two languages.
          This page is why it exists, where the word came from, and a direct
          line if you want to talk back.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => scrollToId("why")}>
            Why we exist
          </Button>
          <Button variant="ghost" onClick={() => scrollToId("feedback")}>
            <Mail className="size-4" />
            Send a note
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}

function WhySection() {
  return (
    <section id="why" className="mx-auto mt-16 max-w-7xl scroll-mt-24 px-4 sm:mt-24 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="lg:col-span-6"
        >
          <motion.p
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400"
          >
            {"// WHY_THIS_EXISTS"}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl"
          >
            We kept missing the room.
          </motion.h2>
          <motion.div
            variants={fadeUp}
            className="mt-5 space-y-4 text-sm leading-relaxed text-slate-400 sm:text-[15px]"
          >
            <p>
              A friend would mention a festival three days after the lights
              came down. A conference that could have bent a career sat behind
              a banner nobody scrolled far enough to see. Tickets lived on
              twelve sites, and the only discovery tool was a chat that forgot
              you were in it.
            </p>
            <p>
              YUEVENT exists to end that. It is a single, living grid for the
              events people actually travel for — curated, dated, and linked
              to the organizer who is running the night. Not a marketplace.
              A signal.
            </p>
            <p>
              We made it for anyone who would rather be in the room than
              reading about the room the morning after.
            </p>
          </motion.div>
        </motion.div>

        <motion.figure
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative lg:col-span-6"
        >
          <div className="absolute -inset-3 rounded-3xl bg-linear-to-br from-cyan-500/20 via-transparent to-purple-600/25 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_24px_80px_rgba(2,6,23,0.85)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={GATHERING_IMAGE}
              alt="Two people smiling under neon lights at a night event"
              className="aspect-4/5 w-full object-cover sm:aspect-5/4 lg:aspect-4/5"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/10 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-300">
                The point of the grid
              </p>
              <p className="mt-1 max-w-sm font-display text-lg font-bold text-white sm:text-xl">
                The best hours still happen in a room full of strangers.
              </p>
            </figcaption>
          </div>
        </motion.figure>
      </div>

      <motion.ul
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-10 grid gap-4 md:grid-cols-3"
      >
        {REASONS.map((reason) => (
          <motion.li
            key={reason.index}
            variants={fadeUp}
            className="rounded-xl border border-white/10 bg-white/4 p-5 backdrop-blur-md transition-colors duration-300 hover:border-cyan-400/40"
          >
            <span className="font-mono text-xs font-bold text-cyan-400">
              {reason.index}
            </span>
            <h3 className="mt-3 font-display text-lg font-bold text-white">
              {reason.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {reason.body}
            </p>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

function NameSection() {
  return (
    <section id="name" className="mx-auto mt-20 max-w-7xl scroll-mt-24 px-4 sm:mt-28 sm:px-6 lg:px-8">
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="max-w-2xl"
      >
        <motion.p
          variants={fadeUp}
          className="font-mono text-xs uppercase tracking-[0.3em] text-purple-400"
        >
          {"// NAME_ORIGIN"}
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl"
        >
          Two languages. One word.
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
          The name was locked before the catalog, before the grid, before the
          first ticket link. It is a compound — Mandarin on one side, English
          on the other.
        </motion.p>
      </motion.div>

      <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
        <motion.figure
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden rounded-2xl border border-white/10 lg:col-span-7"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={MOON_IMAGE}
            alt="A full moon rising over a city skyline at night"
            className="h-full min-h-72 w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-tr from-slate-950/80 via-slate-950/20 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cyan-300">
                月 · yuè · moon
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                The gathering light.
              </p>
            </div>
            <MoonStar className="size-8 shrink-0 text-cyan-200/80" />
          </div>
        </motion.figure>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/4 p-6 backdrop-blur-md sm:p-8 lg:col-span-5"
        >
          <div>
            <p
              lang="zh-Hans"
              className="font-display text-7xl font-bold leading-none text-cyan-300 [text-shadow:0_0_36px_rgba(34,211,238,0.45)] sm:text-8xl"
            >
              月
            </p>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.28em] text-slate-500">
              Mandarin · yuè · /ɥe˥˩/
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              <span className="font-semibold text-white">月</span> means moon.
              In Chinese culture it is a reunion signal — Mid-Autumn tables,
              lantern nights, the hour people in different cities look up at
              the same sky. Quiet, cyclical, shared.
            </p>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="font-display text-3xl font-bold tracking-[0.18em] text-white">
              EVENT
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.28em] text-slate-500">
              English · the thing itself
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              A conference. A festival. A room that only exists for a few
              hours. The English half is deliberately plain — the moment worth
              leaving the house for.
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-6 rounded-2xl border border-purple-400/25 bg-purple-500/5 p-6 backdrop-blur-md sm:p-8"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-purple-300">
          The join
        </p>
        <p className="mt-3 max-w-3xl font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
          月 + event ={" "}
          <span className="text-cyan-300">YUEVENT</span>
        </p>
        <div className="mt-4 grid gap-4 text-sm leading-relaxed text-slate-400 md:grid-cols-2">
          <p>
            Spoken together, the two words become one: gatherings under a
            shared moon. The spelling was chosen so the Mandarin syllable
            stays intact — <span className="text-slate-200">yue</span>, not a
            translation, not an abbreviation.
          </p>
          <p>
            Read it quickly and a second meaning shows up for free:{" "}
            <span className="text-slate-200">you + event</span>. The grid is
            meant to feel addressed to a person, not broadcast at a crowd.
            That double reading was kept on purpose.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

function FeedbackSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState<SentNote | null>(null);

  function openEmailDraft() {
    const link = document.createElement("a");
    link.href = feedbackMailto({ name, email, message });
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    const local = validateFeedback(name, email, message);
    setErrors(local);
    if (Object.keys(local).length > 0) return;

    // Buka klien email selagi gestur klik masih aktif, lalu simpan salinannya.
    openEmailDraft();
    setSubmitting(true);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });
      const json: unknown = await res.json().catch(() => null);
      const payload = json as
        | { ok: true; id: string }
        | { ok: false; error?: string; errors?: FieldErrors }
        | null;

      if (!res.ok || !payload || payload.ok !== true) {
        if (payload && payload.ok === false && payload.errors) {
          setErrors(payload.errors);
        }
        setFormError(
          payload && payload.ok === false && payload.error
            ? payload.error
            : "The note didn't go through. You can still email us directly.",
        );
        return;
      }

      setSent({ name: name.trim(), email: email.trim(), message: message.trim(), id: payload.id });
    } catch {
      setFormError("Network dropped. You can still email us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  const mailto = feedbackMailto({
    name: sent?.name ?? name,
    email: sent?.email ?? email,
    message: sent?.message ?? message,
  });

  return (
    <section
      id="feedback"
      className="mx-auto mt-20 max-w-7xl scroll-mt-24 px-4 sm:mt-28 sm:px-6 lg:px-8"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="lg:col-span-5"
        >
          <motion.p
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400"
          >
            {"// WRITE_TO_US"}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl"
          >
            Send a note by email.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base"
          >
            Missed an event we should list? Found a broken signal? Have a
            sharper idea for the grid? Leave it here — we read every note and
            reply to the address you give us.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-8 flex items-center gap-4 rounded-xl border border-white/10 bg-white/4 p-4 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_0_28px_rgba(34,211,238,0.15)]"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-400/10 text-cyan-300">
              <Mail className="size-5" />
            </span>
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                Direct inbox
              </span>
              <span className="mt-0.5 block font-display text-lg font-bold text-white">
                {CONTACT_EMAIL}
              </span>
            </span>
          </motion.a>

          <motion.ul
            variants={fadeUp}
            className="mt-6 space-y-2 text-sm text-slate-500"
          >
            <li>We only use your email to reply. No newsletter, no resale.</li>
            <li>A copy is kept on our desk so nothing vanishes in a spam folder.</li>
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: EASE }}
          className="rounded-2xl border border-white/10 bg-slate-900/50 p-5 shadow-[0_24px_80px_rgba(2,6,23,0.55)] backdrop-blur-md sm:p-7 lg:col-span-7"
        >
          {sent ? (
            <div className="flex min-h-80 flex-col items-start justify-center">
              <span className="flex size-12 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-400/10 text-emerald-300 shadow-[0_0_24px_rgba(52,211,153,0.35)]">
                <Check className="size-6" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">
                Note received, {sent.name.split(" ")[0]}.
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                Saved to the YUEVENT desk. We&apos;ll reply to{" "}
                <span className="text-cyan-300">{sent.email}</span>. Open the
                draft below if you also want it to leave from your own inbox.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <a href={mailto}>
                    <Mail className="size-4" />
                    Open email draft
                  </a>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSent(null);
                    setMessage("");
                  }}
                >
                  Write another
                </Button>
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">
                Ref {sent.id.slice(0, 8)}
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  id="feedback-name"
                  label="Name"
                  error={errors.name}
                >
                  <input
                    id="feedback-name"
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={inputClass(Boolean(errors.name))}
                  />
                </Field>
                <Field
                  id="feedback-email"
                  label="Email"
                  error={errors.email}
                >
                  <input
                    id="feedback-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className={inputClass(Boolean(errors.email))}
                  />
                </Field>
              </div>

              <Field
                id="feedback-message"
                label="Message"
                error={errors.message}
                hint={`${message.length}/2000`}
              >
                <textarea
                  id="feedback-message"
                  name="message"
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="An event we missed, a bug in the grid, or a sharper idea…"
                  className={cn(inputClass(Boolean(errors.message)), "resize-y py-3")}
                />
              </Field>

              {/* Honeypot — hidden from people, tempting for bots. */}
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
                <label htmlFor="feedback-website">Website</label>
                <input
                  id="feedback-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {formError && (
                <p role="alert" className="text-sm text-rose-300">
                  {formError}{" "}
                  <a
                    href={mailto}
                    className="underline decoration-rose-300/40 underline-offset-2 hover:text-rose-200"
                  >
                    Email {CONTACT_EMAIL} instead.
                  </a>
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  Delivers to {CONTACT_EMAIL}
                </p>
                <Button type="submit" disabled={submitting} className="h-11">
                  <Send className="size-4" />
                  {submitting ? "Sending…" : "Send via email"}
                </Button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function validateFeedback(name: string, email: string, message: string): FieldErrors {
  const errors: FieldErrors = {};
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();
  if (trimmedName.length < 2 || trimmedName.length > 80) {
    errors.name = "Enter your name (2–80 characters).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) || trimmedEmail.length > 120) {
    errors.email = "Enter a valid email so we can reply.";
  }
  if (trimmedMessage.length < 12 || trimmedMessage.length > 2000) {
    errors.message = "Write a little more — 12 to 2000 characters.";
  }
  return errors;
}

function inputClass(invalid: boolean): string {
  return cn(
    "h-11 w-full rounded-lg border bg-white/5 px-3 text-sm text-slate-100 outline-none backdrop-blur-md transition-all placeholder:text-slate-600 focus:shadow-[0_0_20px_rgba(34,211,238,0.18)]",
    invalid
      ? "border-rose-400/60 focus:border-rose-400"
      : "border-white/10 focus:border-cyan-400/60",
  );
}

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-xs font-semibold tracking-wide text-slate-300">
          {label}
        </label>
        {hint && (
          <span className="font-mono text-[10px] tabular-nums text-slate-600">
            {hint}
          </span>
        )}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-rose-300">
          {error}
        </p>
      )}
    </div>
  );
}