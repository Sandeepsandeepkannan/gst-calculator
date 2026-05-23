"use client";

import { motion } from "framer-motion";
import { Calculator, Heart, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center">
                <Calculator className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-slate-900 dark:text-white">GST<span className="text-emerald-500">Calc</span></span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Fast, accurate GST calculations for Indian businesses and individuals. Free forever.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              {["Calculator", "How it Works", "GST Tips", "FAQ"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                    className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">GST Slabs (2025)</h3>
            <ul className="space-y-1 text-sm text-slate-500 dark:text-slate-400">
              {[
                { rate: "5%", desc: "Essential goods" },
                { rate: "12%", desc: "Standard goods" },
                { rate: "18%", desc: "Most services" },
                { rate: "28%", desc: "Luxury items" },
              ].map(({ rate, desc }) => (
                <li key={rate} className="flex items-center gap-2">
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 text-xs w-8">{rate}</span>
                  <span>{desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> in India · {new Date().getFullYear()}
          </p>
          <p className="text-xs text-slate-400">
            For reference only. Consult a CA for official GST filing.
          </p>
          <a
            href="https://www.gst.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1 transition-colors"
          >
            GST Portal <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
