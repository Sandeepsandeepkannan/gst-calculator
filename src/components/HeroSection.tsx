"use client";

import { motion } from "framer-motion";
import { ArrowDown, Zap, Shield, Clock } from "lucide-react";

const badges = [
  { icon: Zap, text: "Instant Results" },
  { icon: Shield, text: "100% Accurate" },
  { icon: Clock, text: "Always Free" },
];

export default function HeroSection() {
  return (
    <section className="relative pt-16 pb-14 px-4 sm:px-6 lg:px-8 text-center">
      {/* Pill badge */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold px-4 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800 mb-6"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        Updated for GST regulations 2025
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight mb-4"
      >
        India&apos;s Fastest
        <br />
        <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
          GST Calculator
        </span>
      </motion.h1>

      {/* Sub */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.2 }}
        className="max-w-xl mx-auto text-base sm:text-lg text-slate-500 dark:text-slate-400 mb-8 leading-relaxed"
      >
        Calculate GST in seconds. Add or remove GST across all slabs — 5%, 12%, 18%, and 28%.
        Built for Indian businesses, freelancers, and individuals.
      </motion.p>

      {/* Trust badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-wrap items-center justify-center gap-4 mb-10"
      >
        {badges.map(({ icon: Icon, text }) => (
          <div
            key={text}
            className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400"
          >
            <Icon className="w-4 h-4 text-emerald-500" />
            {text}
          </div>
        ))}
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex justify-center"
      >
        <a
          href="#calculator"
          className="flex flex-col items-center gap-1.5 text-slate-400 hover:text-emerald-500 transition-colors group"
          aria-label="Go to calculator"
        >
          <span className="text-xs font-medium">Try it now</span>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
