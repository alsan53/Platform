"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { EASE } from "@/lib/motion";

const BOOT_LINES = [
  "Initializing grid…",
  "Uplink to event satellite…",
  "Decrypting 2026/2027 catalog…",
  "Signal sync complete.",
] as const;

const BRAND_LETTERS = "YUEVENT".split("");

/**
 * Overlay boot penuh layar. Di-unmount oleh <AnimatePresence> di page
 * sehingga transisi exit (fade + scale) berjalan mulus saat data siap.
 */
export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    const started = Date.now();
    const id = window.setInterval(() => {
      const elapsed = Date.now() - started;
      // menuju ~100% dalam ±1.5 detik, easing keluar
      const t = Math.min(1, elapsed / 1450);
      setProgress(Math.round((1 - Math.pow(1 - t, 2.4)) * 100));
    }, 40);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLineIndex((i) => Math.min(i + 1, BOOT_LINES.length - 1));
    }, 420);
    return () => window.clearInterval(id);
  }, []);

  return (
    <motion.div
      key="yuevent-loader"
      className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-slate-950"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.06,
        transition: { duration: 0.6, ease: EASE },
      }}
      role="status"
      aria-label="Loading event catalog"
    >
      <div className="cyber-grid absolute inset-0 opacity-70" />
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[100px]" />

      <div className="relative flex flex-col items-center px-6">
        {/* Ikon inti */}
        <motion.div
          className="relative mb-8"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <span className="absolute inset-0 rounded-2xl bg-cyan-400/40 blur-xl animate-pulse" />
          <div className="relative flex size-16 items-center justify-center rounded-2xl border border-cyan-400/50 bg-slate-900/80 shadow-[0_0_40px_rgba(34,211,238,0.35)]">
            <Zap className="size-8 text-cyan-300" strokeWidth={2.2} />
          </div>
        </motion.div>

        {/* Wordmark per-huruf */}
        <div className="flex overflow-hidden font-display text-3xl font-bold tracking-[0.4em] text-white sm:text-4xl">
          {BRAND_LETTERS.map((letter, i) => (
            <motion.span
              key={`${letter}-${i}`}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: EASE }}
              className={i >= 2 ? "text-cyan-300" : undefined}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        <motion.p
          className="mt-3 font-mono text-[10px] uppercase tracking-[0.35em] text-slate-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Event_Discovery_Protocol v2.6
        </motion.p>

        {/* Progress */}
        <div className="mt-10 w-64 sm:w-80">
          <div className="h-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-linear-to-r from-cyan-400 to-purple-500 shadow-[0_0_16px_rgba(34,211,238,0.8)] transition-[width] duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate-500">
            <span className="text-cyan-400/80">{BOOT_LINES[lineIndex]}</span>
            <span className="tabular-nums text-slate-300">{progress}%</span>
          </div>
        </div>
      </div>

      {/* Sudut bracket dekoratif */}
      <div className="absolute left-6 top-6 size-6 border-l-2 border-t-2 border-cyan-400/40" />
      <div className="absolute right-6 top-6 size-6 border-r-2 border-t-2 border-cyan-400/40" />
      <div className="absolute bottom-6 left-6 size-6 border-b-2 border-l-2 border-cyan-400/40" />
      <div className="absolute bottom-6 right-6 size-6 border-b-2 border-r-2 border-cyan-400/40" />
    </motion.div>
  );
}