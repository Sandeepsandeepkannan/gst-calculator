"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "What is GST in India?",
    a: "GST (Goods and Services Tax) is a unified indirect tax levied on the supply of goods and services in India. It replaced multiple indirect taxes like VAT, service tax, and excise duty. It has four main slabs: 5%, 12%, 18%, and 28%.",
  },
  {
    q: "How do I add GST to a price?",
    a: "To add GST: GST Amount = (Base Price × GST Rate) ÷ 100. Final Price = Base Price + GST Amount. For example, if your base price is ₹1,000 and GST rate is 18%, GST = ₹180, Final = ₹1,180.",
  },
  {
    q: "How do I remove GST from an inclusive price?",
    a: "To remove GST from a GST-inclusive price: Original Price = Inclusive Price ÷ (1 + GST Rate ÷ 100). For example, ₹1,180 ÷ 1.18 = ₹1,000 original price.",
  },
  {
    q: "Which GST rate applies to services?",
    a: "Most services in India attract 18% GST. However, certain services like healthcare and education are exempt, and some like insurance attract 18%, restaurants 5% (without ITC) or 18% (with ITC).",
  },
  {
    q: "Is this GST calculator accurate?",
    a: "Yes, this calculator uses the official GST formulas prescribed by the Indian government. However, for official filing, invoicing, or legal purposes, always verify with a chartered accountant or the GST portal at gst.gov.in.",
  },
  {
    q: "Can I use this for invoicing?",
    a: "This tool is designed for quick reference calculations. For official invoicing, use GST-compliant accounting software that generates proper tax invoices as required under the CGST Act.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/80 dark:bg-slate-800/30 backdrop-blur-sm border-t border-slate-200/60 dark:border-slate-700/50"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Everything you need to know about GST calculations in India.
          </p>
        </motion.div>

        <div className="space-y-3">
          {FAQS.map(({ q, a }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="bg-white dark:bg-slate-900/70 rounded-2xl border border-slate-200/60 dark:border-slate-700/50 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left group"
                aria-expanded={open === i}
              >
                <span className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="shrink-0 text-slate-400"
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                      {a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
