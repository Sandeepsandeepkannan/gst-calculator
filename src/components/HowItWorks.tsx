"use client";

import { motion } from "framer-motion";
import { PlusCircle, MinusCircle, Equal } from "lucide-react";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/80 dark:bg-slate-800/30 backdrop-blur-sm border-y border-slate-200/60 dark:border-slate-700/50"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-3">
            How GST is Calculated
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Two straightforward formulas power every calculation. No hidden complexity.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Add GST */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white dark:bg-slate-900/70 rounded-2xl p-6 border border-slate-200/60 dark:border-slate-700/50 shadow-md"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-900/30">
                <PlusCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">Add GST (Exclusive)</h3>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              You have a base price and want to find the total after adding GST.
            </p>
            <div className="space-y-2 font-mono text-sm">
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 rounded-lg px-4 py-2.5">
                <span className="text-slate-400">GST Amount</span>
                <Equal className="w-3.5 h-3.5 text-slate-300 mx-auto" />
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">(Amount × Rate) ÷ 100</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 rounded-lg px-4 py-2.5">
                <span className="text-slate-400">Final Amount</span>
                <Equal className="w-3.5 h-3.5 text-slate-300 mx-auto" />
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">Amount + GST Amount</span>
              </div>
            </div>
            <div className="mt-4 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/50">
              <p className="text-xs text-emerald-700 dark:text-emerald-400">
                <strong>Example:</strong> ₹1,000 base + 18% GST = ₹180 GST → Total: ₹1,180
              </p>
            </div>
          </motion.div>

          {/* Remove GST */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="bg-white dark:bg-slate-900/70 rounded-2xl p-6 border border-slate-200/60 dark:border-slate-700/50 shadow-md"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-900/30">
                <MinusCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">Remove GST (Inclusive)</h3>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              You have a GST-inclusive price and want the original base price.
            </p>
            <div className="space-y-2 font-mono text-sm">
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 rounded-lg px-4 py-2.5">
                <span className="text-slate-400">Original</span>
                <Equal className="w-3.5 h-3.5 text-slate-300 mx-auto" />
                <span className="text-rose-600 dark:text-rose-400 font-bold">Amount ÷ (1 + Rate÷100)</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 rounded-lg px-4 py-2.5">
                <span className="text-slate-400">GST Amount</span>
                <Equal className="w-3.5 h-3.5 text-slate-300 mx-auto" />
                <span className="text-rose-600 dark:text-rose-400 font-bold">Amount − Original</span>
              </div>
            </div>
            <div className="mt-4 p-3 rounded-lg bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-800/50">
              <p className="text-xs text-rose-700 dark:text-rose-400">
                <strong>Example:</strong> ₹1,180 (incl. 18% GST) → Original: ₹1,000 · GST: ₹180
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
