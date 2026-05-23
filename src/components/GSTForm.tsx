"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IndianRupee, Calculator, AlertCircle, Sparkles } from "lucide-react";
import GSTButtons from "@/components/GSTButtons";
import ResultCard from "@/components/ResultCard";
import { GSTMode, GSTSlab, GSTResult } from "@/types";
import { calculateGST, validateAmount } from "@/utils/gst";

export default function GSTForm() {
  const [amount, setAmount] = useState("");
  const [mode, setMode] = useState<GSTMode>("add");
  const [slab, setSlab] = useState<GSTSlab>(18);
  const [result, setResult] = useState<GSTResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCalculate = useCallback(async () => {
    const validationError = validateAmount(amount);
    if (validationError) {
      setError(validationError);
      setResult(null);
      return;
    }
    setError(null);
    setLoading(true);
    // Simulate async for UX polish
    await new Promise((r) => setTimeout(r, 320));
    const res = calculateGST({ amount: parseFloat(amount), rate: slab, mode });
    setResult(res);
    setLoading(false);
  }, [amount, slab, mode]);

  const handleReset = () => {
    setAmount("");
    setResult(null);
    setError(null);
  };

  const handleModeChange = (m: GSTMode) => {
    setMode(m);
    if (result) setResult(null);
  };

  const handleSlabChange = (s: GSTSlab) => {
    setSlab(s);
    if (result) setResult(null);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
    if (error) setError(null);
    if (result) setResult(null);
  };

  return (
    <div
      id="calculator"
      className="relative max-w-2xl mx-auto"
    >
      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl rounded-3xl border border-slate-200/60 dark:border-slate-700/50 shadow-2xl shadow-black/10 dark:shadow-black/30 overflow-hidden"
      >
        {/* Top accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500" />

        <div className="p-6 sm:p-8 space-y-6">
          {/* Card header */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">GST Calculator</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Instant GST computation for India</p>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-900/30">
              <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>

          {/* Mode + Slab buttons */}
          <GSTButtons
            mode={mode}
            selectedSlab={slab}
            onModeChange={handleModeChange}
            onSlabChange={handleSlabChange}
          />

          {/* Amount input */}
          <div>
            <label htmlFor="amount" className="block text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2.5">
              {mode === "add" ? "Base Amount (excl. GST)" : "Amount (incl. GST)"}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                <IndianRupee className="w-5 h-5 text-slate-400" />
              </div>
              <input
                id="amount"
                type="number"
                min="0"
                step="0.01"
                value={amount}
                onChange={handleAmountChange}
                onKeyDown={(e) => e.key === "Enter" && handleCalculate()}
                placeholder="e.g. 1000"
                className={`w-full pl-11 pr-4 py-3.5 text-lg font-semibold rounded-xl border-2 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600 outline-none transition-all duration-200 ${
                  error
                    ? "border-rose-400 dark:border-rose-600 focus:border-rose-500"
                    : "border-slate-200 dark:border-slate-700 focus:border-emerald-400 dark:focus:border-emerald-500 focus:ring-4 focus:ring-emerald-400/15"
                }`}
                aria-describedby={error ? "amount-error" : undefined}
                aria-invalid={!!error}
              />
            </div>

            {/* Error message */}
            <AnimatePresence>
              {error && (
                <motion.p
                  id="amount-error"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="flex items-center gap-1.5 text-xs text-rose-500 mt-1.5 pl-1"
                  role="alert"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Calculate button */}
          <motion.button
            onClick={handleCalculate}
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            className="w-full relative py-4 rounded-xl font-bold text-base text-white bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-emerald-500/30 transition-all duration-200 overflow-hidden"
          >
            {/* shimmer effect */}
            {!loading && (
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700" />
            )}
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
                Calculating…
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Calculator className="w-5 h-5" />
                Calculate GST
              </span>
            )}
          </motion.button>

          {/* Results */}
          <AnimatePresence>
            {result && !loading && (
              <motion.div
                key="result"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35 }}
              >
                <ResultCard result={result} onReset={handleReset} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
