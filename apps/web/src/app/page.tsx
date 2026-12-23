"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Camera,
  ChefHat,
  Sparkles,
  ArrowRight,
  Leaf,
  Clock,
  UtensilsCrossed,
  ScanLine,
  CheckCircle2,
  AlertCircle,
  Carrot,
  Apple,
  Milk,
} from "lucide-react";

const PREVIEW_ITEMS = [
  { name: "Baby Spinach", qty: "1 bag", expires: "1 day left", urgent: true, icon: Leaf, iconStyle: "bg-orange-50 text-orange-600" },
  { name: "Cherry Tomatoes", qty: "1 pint", expires: "2 days left", urgent: true, icon: Apple, iconStyle: "bg-amber-50 text-amber-600" },
  { name: "Farm Eggs", qty: "6 pcs", expires: "5 days left", urgent: false, icon: Milk, iconStyle: "bg-sky-50 text-sky-600" },
  { name: "Carrots", qty: "4 pcs", expires: "7 days left", urgent: false, icon: Carrot, iconStyle: "bg-emerald-50 text-emerald-600" },
];

const FEATURES = [
  {
    title: "Instant Vision Scan",
    desc: "Snap one photo of your open fridge. Gemini Vision extracts ingredients, quantities, and estimated shelf life in seconds.",
    icon: ScanLine,
    badge: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Zero-Waste Priority",
    desc: "Expiring produce and leftovers surface automatically so you cook what matters most before anything spoils.",
    icon: Leaf,
    badge: "bg-amber-50 text-amber-700",
  },
  {
    title: "Tailored AI Recipes",
    desc: "Chef Pappy generates step-by-step meals matched to your fridge, complete with prep time, difficulty, and waste-saving notes.",
    icon: UtensilsCrossed,
    badge: "bg-teal-50 text-teal-700",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Snap your fridge",
    desc: "Upload a quick photo from your phone or desktop—zero manual inventory entry required.",
  },
  {
    num: "02",
    title: "Review freshness alerts",
    desc: "See everything you have on hand sorted by expiration urgency so nothing gets forgotten.",
  },
  {
    num: "03",
    title: "Cook zero-waste meals",
    desc: "Generate a custom recipe in one click and follow clear, structured cooking steps.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#18181B]">
      {/* Sticky Frosted Navbar */}
      <header className="sticky top-0 z-50 bg-[#FAF9F6]/85 backdrop-blur-md border-b border-[#E7E5E0]">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center shadow-xs group-hover:bg-teal-800 transition-colors">
              <ChefHat className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight">Forage</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
            <Link href="#features" className="hover:text-zinc-900 transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="hover:text-zinc-900 transition-colors">
              How It Works
            </Link>
            <Link href="/dashboard" className="hover:text-zinc-900 transition-colors">
              Studio
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/auth"
              className="hidden sm:inline-flex text-sm font-medium text-zinc-700 hover:text-zinc-950 px-3 py-2 transition-colors"
            >
              Sign in
            </Link>
            <Link href="/dashboard" className="btn-primary px-4 py-2 text-sm">
              Open Studio
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-24">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-emerald-800 mb-7"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Powered by Gemini Vision &amp; Chef Pappy AI</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.06] text-zinc-900 mb-6"
          >
            Turn everyday leftovers into{" "}
            <span className="font-serif italic font-normal text-teal-700">
              effortless dinners.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto mb-9 leading-relaxed"
          >
            Snap a quick photo of your fridge, track ingredients before they expire, and get
            tailored zero-waste recipes built around what you already have.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5"
          >
            <Link href="/dashboard" className="btn-primary w-full sm:w-auto px-6 py-3.5 text-sm">
              <Camera className="w-4 h-4" />
              Scan Your Fridge
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="#how-it-works" className="btn-secondary w-full sm:w-auto px-6 py-3.5 text-sm">
              See How It Works
            </Link>
          </motion.div>
        </div>

        {/* Clean SaaS Product Preview */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 sm:mt-20"
        >
          <div className="rounded-3xl bg-white border border-[#E7E5E0] shadow-xl shadow-stone-900/[0.04] overflow-hidden">
            {/* Mock Window Chrome */}
            <div className="px-5 py-3.5 bg-[#F4F3EF] border-b border-[#E7E5E0] flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-stone-300" />
                <span className="w-3 h-3 rounded-full bg-stone-300" />
                <span className="w-3 h-3 rounded-full bg-stone-300" />
              </div>
              <span className="text-xs font-medium text-zinc-500">
                Forage Studio &middot; Live Preview
              </span>
              <div className="w-12" />
            </div>

            <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#FAF9F6]/60">
              {/* Left Column: Detected Ingredients */}
              <div className="lg:col-span-5 surface-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-sm text-zinc-900 flex items-center gap-2">
                    <ScanLine className="w-4 h-4 text-teal-700" />
                    Detected Inventory
                  </h2>
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                    4 items
                  </span>
                </div>

                <div className="space-y-2.5">
                  {PREVIEW_ITEMS.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center ${item.iconStyle}`}
                        >
                          <item.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-zinc-900 leading-tight">
                            {item.name}
                          </p>
                          <p className="text-xs text-zinc-500">{item.qty}</p>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-medium px-2.5 py-1 rounded-full inline-flex items-center gap-1 ${
                          item.urgent
                            ? "bg-orange-50 text-orange-700 border border-orange-200/70"
                            : "bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                        }`}
                      >
                        {item.urgent && <AlertCircle className="w-3 h-3" />}
                        {item.expires}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Generated Recipe */}
              <div className="lg:col-span-7 surface-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200/70">
                      <Sparkles className="w-3.5 h-3.5" />
                      Recommended Recipe
                    </span>
                    <div className="flex items-center gap-2 text-xs font-medium text-zinc-600">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F4F3EF]">
                        <Clock className="w-3.5 h-3.5" /> 15 mins
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#F4F3EF]">Easy</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight text-zinc-900 mb-2">
                    Crispy Spinach &amp; Blistered Tomato Frittata
                  </h3>
                  <p className="text-sm text-zinc-600 mb-5 leading-relaxed">
                    Rescues your expiring baby spinach and cherry tomatoes in a single 15-minute
                    skillet meal with zero waste.
                  </p>

                  <ol className="space-y-3 mb-6">
                    {[
                      "Blister cherry tomatoes in olive oil over medium heat for 3 minutes.",
                      "Fold in baby spinach until just wilted, then pour in whisked farm eggs.",
                      "Cover and cook 6–8 minutes until golden and set around the edges.",
                    ].map((step, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-zinc-700">
                        <span className="w-6 h-6 rounded-full bg-zinc-900 text-white text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E7E5E0]">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    Uses 2 expiring ingredients
                  </div>
                  <Link href="/dashboard" className="btn-primary px-4 py-2 text-xs">
                    Try with your fridge
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Features */}
      <section id="features" className="py-20 sm:py-24 bg-white border-y border-[#E7E5E0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 mb-3">
              Features
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 mb-3">
              Designed for calm, zero-waste cooking
            </h2>
            <p className="text-base text-zinc-600">
              Spend less time wondering what to make and stop throwing away forgotten groceries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="surface-card-hover p-6">
                <div
                  className={`w-11 h-11 rounded-xl ${f.badge} flex items-center justify-center mb-5`}
                >
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-zinc-900 mb-2">{f.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 mb-3">
              How It Works
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
              From fridge photo to dinner in three steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <div key={step.num} className="surface-card p-6">
                <span className="inline-block font-serif italic text-3xl text-teal-700 mb-4">
                  {step.num}
                </span>
                <h3 className="text-lg font-bold text-zinc-900 mb-2">{step.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-4 sm:px-6 pb-20">
        <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-900 text-white p-10 sm:p-14 text-center shadow-lg">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            Ready to rescue tonight&apos;s dinner?
          </h2>
          <p className="text-sm sm:text-base text-teal-100 max-w-xl mx-auto mb-8">
            Open Forage Studio, scan your ingredients, and let AI plan a delicious zero-waste
            meal in seconds.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-teal-950 font-semibold text-sm hover:bg-teal-50 transition-colors"
          >
            Launch Kitchen Studio
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-white border-t border-[#E7E5E0] px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-teal-700 text-white flex items-center justify-center">
              <ChefHat className="w-4 h-4" />
            </div>
            <span className="font-bold text-sm">Forage</span>
          </Link>
          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} Forage. Cook smarter, waste less.
          </p>
        </div>
      </footer>
    </div>
  );
}
