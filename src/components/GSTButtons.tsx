"use client";

import { motion } from "framer-motion";
import { PlusCircle, MinusCircle } from "lucide-react";
import { GSTMode, GSTSlab } from "@/types";

interface GSTButtonsProps {
  mode: GSTMode;
  selectedSlab: GSTSlab;
  onModeChange: (mode: GSTMode) => void;
  onSlabChange: (slab: GSTSlab) => void;
}

const SLABS: GSTSlab[] = [5, 12, 18, 28];

const SLAB_COLORS: Record<GSTSlab, string> = {
  5:  "from-emerald-400 to-green-500",
  12: "from-teal-400 to-cyan-500",
  18: "from-blue-400 to-indigo-500",
  28: "from-violet-400 to-purple-600",
};

const SLAB_DESCRIPTIONS: Record<GSTSlab, string> = {
  5:  "Essential",
  12: "Standard",
  18: "Services",
  28: "Luxury",
};

export default function GSTButtons({ mode, selectedSlab, onModeChange, onSlabChange }: GSTButtonsProps) {
  return (
    <div className="space-y-5">
      {/* Mode Toggle */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2.5">
          Calculation Mode
        </label>
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/60">
          {(["add", "remove"] as GSTMode[]).map((m) => (
            <motion.button
              key={m}
              onClick={() => onModeChange(m)}
              whileTap={{ scale: 0.97 }}
              className={`relative flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ${
                mode === m
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-md shadow-black/10"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
              aria-pressed={mode === m}
            >
              {m === "add" ? (
                <PlusCircle className={`w-4 h-4 ${mode === m ? "text-emerald-500" : ""}`} />
              ) : (
                <MinusCircle className={`w-4 h-4 ${mode === m ? "text-rose-500" : ""}`} />
              )}
              {m === "add" ? "Add GST" : "Remove GST"}
            </motion.button>
          ))}
        </div>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1.5 pl-1">
          {mode === "add"
            ? "Calculate total after adding GST to base price"
            : "Find original price before GST was applied"}
        </p>
      </div>

      {/* Slab Selection */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2.5">
          GST Slab Rate
        </label>
        <div className="grid grid-cols-4 gap-2">
          {SLABS.map((slab) => (
            <motion.button
              key={slab}
              onClick={() => onSlabChange(slab)}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className={`relative group flex flex-col items-center justify-center py-3.5 rounded-xl border-2 transition-all duration-200 overflow-hidden ${
                selectedSlab === slab
                  ? "border-transparent shadow-lg"
                  : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-slate-800/50"
              }`}
              aria-pressed={selectedSlab === slab}
            >
              {/* Active gradient background */}
              {selectedSlab === slab && (
                <motion.div
                  layoutId="slabHighlight"
                  className={`absolute inset-0 bg-gradient-to-br ${SLAB_COLORS[slab]}`}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className={`relative z-10 text-xl font-black leading-none ${
                selectedSlab === slab ? "text-white" : "text-slate-800 dark:text-slate-100"
              }`}>
                {slab}%
              </span>
              <span className={`relative z-10 text-[10px] font-medium mt-0.5 ${
                selectedSlab === slab ? "text-white/80" : "text-slate-400 dark:text-slate-500"
              }`}>
                {SLAB_DESCRIPTIONS[slab]}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
