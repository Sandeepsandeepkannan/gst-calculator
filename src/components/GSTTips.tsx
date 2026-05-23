"use client";

import { motion } from "framer-motion";
import { Lightbulb, FileText, ShoppingCart, Utensils, Smartphone, Home } from "lucide-react";

const tips = [
  {
    icon: ShoppingCart,
    color: "from-blue-400 to-indigo-500",
    bg: "bg-blue-50 dark:bg-blue-900/20",
    title: "5% Slab",
    desc: "Essential food items, basic medicines, unbranded atta, dal, and life-saving drugs.",
  },
  {
    icon: Utensils,
    color: "from-teal-400 to-cyan-500",
    bg: "bg-teal-50 dark:bg-teal-900/20",
    title: "12% Slab",
    desc: "Processed foods, business class flights, butter, ghee, and certain textiles.",
  },
  {
    icon: Smartphone,
    color: "from-violet-400 to-purple-500",
    bg: "bg-violet-50 dark:bg-violet-900/20",
    title: "18% Slab",
    desc: "Most services, electronics, capital goods, telecom, IT services, and restaurants.",
  },
  {
    icon: Home,
    color: "from-rose-400 to-pink-500",
    bg: "bg-rose-50 dark:bg-rose-900/20",
    title: "28% Slab",
    desc: "Luxury goods, vehicles, tobacco, aerated drinks, and pan masala.",
  },
  {
    icon: FileText,
    color: "from-amber-400 to-orange-500",
    bg: "bg-amber-50 dark:bg-amber-900/20",
    title: "File Timely",
    desc: "Late GST returns attract ₹50/day penalty (₹20/day for nil returns). Stay compliant.",
  },
  {
    icon: Lightbulb,
    color: "from-emerald-400 to-green-500",
    bg: "bg-emerald-50 dark:bg-emerald-900/20",
    title: "Input Tax Credit",
    desc: "Businesses can claim ITC on GST paid for business inputs. Keep all invoices handy.",
  },
];

export default function GSTTips() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8" id="gst-tips">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-3">
            GST Slab Guide & Tips
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Know which rate applies to your goods or services in India.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tips.map(({ icon: Icon, color, bg, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white dark:bg-slate-900/70 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-700/50 shadow-md hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/20 transition-shadow"
            >
              <div className={`inline-flex p-2.5 rounded-xl ${bg} mb-3`}>
                <div className={`w-5 h-5 bg-gradient-to-br ${color} rounded-md flex items-center justify-center`}>
                  <Icon className="w-3 h-3 text-white" />
                </div>
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1.5">{title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
