import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GSTForm from "@/components/GSTForm";
import HowItWorks from "@/components/HowItWorks";
import GSTTips from "@/components/GSTTips";
import FAQ from "@/components/FAQ";
import HeroSection from "@/components/HeroSection";

export const metadata: Metadata = {
  title: "GST Calculator India 2025 — Free Instant GST Tool | GSTCalc",
  description:
    "Calculate GST online instantly for free. Add or remove GST for 5%, 12%, 18%, 28% slabs. Get accurate GST amount, original price, and final price in seconds.",
  keywords: [
    "GST calculator",
    "GST calculator India",
    "add GST",
    "remove GST",
    "inclusive GST",
    "exclusive GST",
    "18% GST",
    "28% GST",
    "GST online",
    "free GST tool",
  ],
  authors: [{ name: "GSTCalc" }],
  robots: "index, follow",
  openGraph: {
    title: "GST Calculator India 2025 — Free Instant GST Tool",
    description:
      "Instantly calculate GST for all slabs — 5%, 12%, 18%, 28%. Add or remove GST with one click.",
    type: "website",
    locale: "en_IN",
    siteName: "GSTCalc",
  },
  twitter: {
    card: "summary_large_image",
    title: "GST Calculator India 2025",
    description: "Free instant GST calculator for all Indian GST slabs.",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-emerald-950/20 transition-colors duration-300">
      {/* Ambient blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-400/10 dark:bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-teal-400/10 dark:bg-teal-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-cyan-400/10 dark:bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <Header />

      <main className="relative z-10">
        <HeroSection />

        {/* Calculator */}
        <section className="px-4 sm:px-6 lg:px-8 pb-20" aria-label="GST Calculator">
          <Suspense fallback={<div className="h-96 rounded-3xl bg-slate-100 dark:bg-slate-800 animate-pulse max-w-2xl mx-auto" />}>
            <GSTForm />
          </Suspense>
        </section>

        <HowItWorks />
        <GSTTips />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}
