"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, RotateCcw, TrendingUp, Receipt, IndianRupee } from "lucide-react";
import { GSTResult } from "@/types";
import { formatINR, formatResultText } from "@/utils/gst";

interface ResultCardProps {
  result: GSTResult;
  onReset: () => void;
}

/** Animated number hook */
function useCountUp(target: number, duration = 600) {
  const [current, setCurrent] = useState(0);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const start = performance.now();
    const from = current;

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(from + (target - from) * eased);
      if (progress < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return current;
}

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  accent: string;
  delay?: number;
  isMain?: boolean;
}

function StatCard({ label, value, icon, accent, delay = 0, isMain = false }: StatCardProps) {
  const animated = useCountUp(value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`relative overflow-hidden rounded-2xl p-5 ${
        isMain
          ? "bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xl shadow-emerald-500/25"
          : "bg-white dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/50 shadow-md"
      }`}
    >
      {isMain && (
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white" />
          <div className="absolute -bottom-6 -left-4 w-32 h-32 rounded-full bg-white" />
        </div>
      )}
      <div className="relative z-10">
        <div className={`flex items-center gap-2 mb-2 ${isMain ? "text-white/80" : "text-slate-500 dark:text-slate-400"}`}>
          <span className={`p-1.5 rounded-lg ${isMain ? "bg-white/20" : `${accent}`}`}>
            {icon}
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider">{label}</span>
        </div>
        <p className={`text-2xl sm:text-3xl font-black tabular-nums ${isMain ? "text-white" : "text-slate-900 dark:text-white"}`}>
          {formatINR(animated)}
        </p>
      </div>
    </motion.div>
  );
}

export default function ResultCard({ result, onReset }: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatResultText(result));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback: show error silently
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="space-y-4"
    >
      {/* Header badge */}
      <div className="flex items-center gap-2">
        <div className="flex-1 h-px bg-gradient-to-r from-emerald-400/0 via-emerald-400/50 to-emerald-400/0" />
        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
          ✦ Results · {result.gstRate}% GST · {result.mode === "add" ? "Added" : "Removed"}
        </span>
        <div className="flex-1 h-px bg-gradient-to-r from-emerald-400/50 via-emerald-400/50 to-emerald-400/0" />
      </div>

      {/* Main result */}
      <StatCard
        label={result.mode === "add" ? "Total Amount (incl. GST)" : "Amount Entered"}
        value={result.finalAmount}
        icon={<IndianRupee className="w-3.5 h-3.5" />}
        accent=""
        isMain
      />

      {/* Sub results */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="Original Amount"
          value={result.originalAmount}
          icon={<Receipt className="w-3.5 h-3.5 text-blue-500" />}
          accent="bg-blue-50 dark:bg-blue-900/30"
          delay={0.08}
        />
        <StatCard
          label={`GST (${result.gstRate}%)`}
          value={result.gstAmount}
          icon={<TrendingUp className="w-3.5 h-3.5 text-amber-500" />}
          accent="bg-amber-50 dark:bg-amber-900/30"
          delay={0.14}
        />
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 pt-1">
        <motion.button
          onClick={handleCopy}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
            copied
              ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
              : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-700 dark:hover:bg-slate-100"
          }`}
        >
          <AnimatePresence mode="wait">
            {copied ? (
              <motion.span
                key="check"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Check className="w-4 h-4" /> Copied!
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Copy className="w-4 h-4" /> Copy Result
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        <motion.button
          onClick={onReset}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97, rotate: -15 }}
          className="flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-900/30 dark:hover:text-rose-400 border border-slate-200 dark:border-slate-700 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </motion.button>
      </div>
    </motion.div>
  );
}
