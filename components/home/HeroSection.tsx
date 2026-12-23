"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  ShieldCheck,
  Sparkles,
  BrainCircuit,
  Recycle,
  CheckCircle2,
  Award,
  Blocks,
} from "lucide-react";
import HeroBackground from "./HeroBackground";
import HeroStoryReel from "./HeroStoryReel";

const HERO_PILLARS = [
  {
    text: "Product Has Value.",
    bgClass: "bg-gradient-to-r from-emerald-500/20 via-emerald-950/80 to-cyan-950/70",
    borderClass: "border-emerald-400/55",
    shadowClass: "shadow-[0_0_24px_rgba(0,208,132,0.22)]",
    dotClass: "bg-emerald-400 w-5",
  },
  {
    text: "Resource Matters.",
    bgClass: "bg-gradient-to-r from-cyan-500/20 via-slate-950/85 to-amber-950/50",
    borderClass: "border-sky-400/60",
    shadowClass: "shadow-[0_0_24px_rgba(56,189,248,0.24)]",
    dotClass: "bg-sky-400 w-5",
  },
] as const;

const PASSPORT_MODES = {
  identity: {
    label: "01. Digital",
    title: "Digital Product Identity",
    badge: "AI + Blockchain",
    rows: [
      { k: "Asset ID", v: "did:erzy:in:2026-X89", accent: "text-emerald-400" },
      { k: "Architecture", v: "Product Identity + Blockchain Ledger", accent: "text-white" },
      { k: "Compliance", v: "Digital Product Passport & EPR Ready", accent: "text-cyan-400" },
    ],
    footer: "Connects products, industries & ecosystems on verified digital rails",
  },
  intelligence: {
    label: "02. Intelligence",
    title: "AI Lifecycle Intelligence Engine",
    badge: "AI Decisioning",
    rows: [
      { k: "Next Best Step", v: "Repair / Reuse → Second Life", accent: "text-emerald-400" },
      { k: "Composition", v: "Embedded Materials & Value Mapped", accent: "text-white" },
      { k: "Triage Layer", v: "AI Diagnostics & Lifecycle Insights", accent: "text-cyan-400" },
    ],
    footer: "Transforms raw lifecycle data into actionable resource intelligence",
  },
  physical: {
    label: "03. Physical",
    title: "Connected Physical Infrastructure",
    badge: "Pan-India",
    rows: [
      { k: "Network Scope", v: "Pan-India Physical Infrastructure", accent: "text-emerald-400" },
      { k: "Recovery Flow", v: "Controlled Dismantling & Recovery", accent: "text-white" },
      { k: "Feedstock Loop", v: "Return to Manufacturing", accent: "text-amber-400" },
    ],
    footer: "Turns digital intelligence into real-world circular recovery",
  },
} as const;

export default function HeroSection() {
  const [pillarIdx, setPillarIdx] = useState(0);
  const [passportMode, setPassportMode] = useState<keyof typeof PASSPORT_MODES>("identity");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setPillarIdx((prev) => (prev + 1) % HERO_PILLARS.length);
    }, 2900);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const activePillar = HERO_PILLARS[pillarIdx];
  const activeCard = PASSPORT_MODES[passportMode];

  return (
    <section className="relative pt-28 pb-16 overflow-hidden circuit-grid">
      <style jsx>{`
        .hero-text-cyan-gold {
          background: linear-gradient(135deg, #e0f2fe 0%, #38bdf8 50%, #fbbf24 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        @keyframes heroShimmerSweep {
          0% {
            transform: translateX(-130%) skewX(-18deg);
          }
          100% {
            transform: translateX(240%) skewX(-18deg);
          }
        }
        @keyframes heroPillPop {
          0% {
            opacity: 0;
            transform: translateY(8px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .hero-shimmer-bar {
          animation: heroShimmerSweep 1.15s ease-in-out forwards;
        }
        .hero-pill-enter {
          animation: heroPillPop 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-shimmer-bar,
          .hero-pill-enter {
            animation: none;
          }
        }
      `}</style>

      {/* Ambient light behind the translucent glass visual reel */}
      <div className="absolute top-1/3 right-1/4 w-[620px] h-[480px] bg-emerald-500/14 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-[420px] h-[360px] bg-cyan-500/12 rounded-full blur-[130px] pointer-events-none" />
      <HeroBackground />
      <div className="absolute inset-0 bg-gradient-to-r from-[#06090A]/90 via-[#06090A]/60 to-[#06090A]/45 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full space-y-10">
        {/* ROW 1 — 5/7 Split: Headline & CTAs (Left) | 3-Logo Strip + Apple Liquid Glass 5-View Reel (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-center">
          {/* Left Column (5 cols) — Solid Crisp Typography & CTAs */}
          <div className="lg:col-span-5 space-y-5 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-mono tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span>Intelligence for a Circular and Sustainable Economy.</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-display font-extrabold tracking-tight text-white">
                {/* Line 1: Locked anchor "Every" (0px shift) + Shimmer Pill */}
                <span className="flex items-center gap-2 sm:gap-2.5 min-h-[3.2rem] sm:min-h-[3.7rem] flex-nowrap">
                  <span className="text-gradient-emerald text-3xl sm:text-4xl lg:text-[2.6rem] leading-none shrink-0 select-none">
                    Every
                  </span>
                  <span
                    key={pillarIdx}
                    className={`hero-pill-enter relative inline-flex items-center px-3 sm:px-4 py-2 rounded-2xl border overflow-hidden min-w-0 ${activePillar.bgClass} ${activePillar.borderClass} ${activePillar.shadowClass}`}
                  >
                    <span
                      aria-hidden="true"
                      className="hero-shimmer-bar pointer-events-none absolute inset-y-0 left-0 w-[45%] bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                    <span
                      className={`relative text-xl sm:text-3xl lg:text-[1.95rem] leading-none whitespace-nowrap ${
                        pillarIdx === 0 ? "text-gradient-emerald" : "hero-text-cyan-gold"
                      }`}
                    >
                      {activePillar.text}
                    </span>
                  </span>
                </span>

                {/* Line 2: Fixed action statement */}
                <span className="block mt-2.5 text-xl sm:text-2xl lg:text-[1.65rem] text-slate-100 font-bold leading-snug">
                  Make Every Product Part of a{" "}
                  <span className="text-gradient-emerald">Smarter Cycle.</span>
                </span>
              </h1>

              {/* Indicator dots + AI & Blockchain tags */}
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <div
                  className="inline-flex items-center gap-1.5"
                  role="group"
                  aria-label="Headline pillar switcher"
                >
                  {HERO_PILLARS.map((p, i) => (
                    <button
                      key={p.text}
                      type="button"
                      onClick={() => setPillarIdx(i)}
                      aria-label={`Show headline: Every ${p.text}`}
                      aria-pressed={pillarIdx === i}
                      className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                        pillarIdx === i ? p.dotClass : "w-2 bg-slate-700 hover:bg-slate-500"
                      }`}
                    />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 border border-emerald-500/25 text-[10px] font-mono text-emerald-300">
                  <BrainCircuit className="w-3.5 h-3.5 text-emerald-400" />
                  <span>AI Intelligence</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 border border-cyan-500/25 text-[10px] font-mono text-cyan-300">
                  <Blocks className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Blockchain Identity</span>
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              Building an{" "}
              <span className="text-white font-medium underline decoration-emerald-500/50 underline-offset-4">
                intelligent ecosystem
              </span>{" "}
              for the entire{" "}
              <span className="text-emerald-300 font-medium">
                electronics and electrical economy.
              </span>
            </p>

            {/* 4 Solid CTA Buttons (2x2 compact grid) */}
            <div className="space-y-2 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Link
                  href="/ecosystem"
                  className="px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-semibold text-sm tracking-wide transition-all duration-200 shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-1.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <span>Explore Our Ecosystem</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/investors"
                  className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/45 hover:border-cyan-400 text-cyan-300 font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <span>Invest With Us</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/join?tab=partner"
                  className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 hover:border-emerald-400 text-emerald-300 font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <span>Partner With Us</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/join?tab=community"
                  className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-emerald-400/50 text-slate-200 font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <span>Join Our Mission</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
              <p className="text-xs font-mono text-slate-400">
                Connected by intelligence. Driven by purpose.
              </p>
            </div>
          </div>

          {/* Right Column (7 cols) — Solid White 3-Logo Strip + Apple Liquid Glass 5-View Reel */}
          <div className="lg:col-span-7 space-y-3 flex flex-col lg:items-end">
            <div className="space-y-1 self-start lg:self-end">
              <div className="flex items-center justify-between gap-6 px-2 text-[10px] font-mono uppercase tracking-wider text-slate-400">
                <span>Recognized by</span>
                <span>Aligning with</span>
              </div>
              <div className="rounded-full bg-white border border-slate-200 px-4 py-2 shadow-xl flex items-center gap-3.5">
                <div
                  title="Recognized by DPIIT #startupindia"
                  className="flex flex-col items-start justify-center leading-tight"
                >
                  <div className="flex items-center gap-1 leading-none">
                    <Award className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span className="font-display font-extrabold text-xs tracking-tight text-slate-900">
                      DPIIT
                    </span>
                  </div>
                  <span className="text-[10px] font-bold tracking-tight text-orange-600 whitespace-nowrap">
                    #startup<span className="text-emerald-700">india</span>
                  </span>
                </div>

                <span aria-hidden="true" className="w-px h-6 bg-slate-300 shrink-0" />

                <div
                  title="Our vision complements Viksit Bharat @2047"
                  className="flex flex-col items-center justify-center leading-tight"
                >
                  <span className="font-display font-extrabold text-[11px] tracking-tight text-slate-900 whitespace-nowrap">
                    VIKSIT BHARAT
                  </span>
                  <span className="text-[10px] font-bold tracking-wide text-teal-700 whitespace-nowrap">
                    @2047
                  </span>
                </div>

                <span aria-hidden="true" className="w-px h-6 bg-slate-300 shrink-0" />

                <div
                  title="Our vision complements Swachh Bharat"
                  className="flex flex-col items-end justify-center leading-tight"
                >
                  <span className="font-display font-extrabold text-[11px] tracking-tight text-slate-900 whitespace-nowrap">
                    Swachh Bharat
                  </span>
                  <span className="text-[10px] font-medium text-emerald-700 whitespace-nowrap">
                    Clean India
                  </span>
                </div>
              </div>
            </div>

            <HeroStoryReel />
          </div>
        </div>

        {/* ROW 2 — 5/7 Split: Restored Interactive Preview Card (Left) | Progression Ribbon + Vision/Ecosystem (Right) */}
        <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left (5 cols): Restored Solid Lifecycle Intelligence Preview Card */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl bg-[#090F13] border border-emerald-500/30 p-5 sm:p-6 shadow-xl flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3.5 border-b border-slate-800/80">
                  <div className="flex items-center gap-2.5 text-left">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                      <Cpu className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-display font-semibold text-white text-sm">
                        Lifecycle Intelligence Preview
                      </p>
                      <p className="text-[10px] font-mono text-slate-400">
                        AI + Blockchain + Physical Infrastructure
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/25 whitespace-nowrap">
                    {activeCard.badge}
                  </span>
                </div>

                {/* 3-Layer Switcher */}
                <div
                  role="tablist"
                  aria-label="Lifecycle intelligence layers"
                  className="grid grid-cols-3 gap-1 p-1 bg-slate-950 rounded-xl border border-slate-800 text-[11px] font-mono"
                >
                  {(Object.keys(PASSPORT_MODES) as Array<keyof typeof PASSPORT_MODES>).map((key) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={passportMode === key}
                      onClick={() => setPassportMode(key)}
                      className={`py-1.5 px-2 rounded-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                        passportMode === key
                          ? "bg-emerald-500 text-slate-950 font-bold shadow"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {PASSPORT_MODES[key].label}
                    </button>
                  ))}
                </div>

                {/* Active Layer Details */}
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/90 space-y-3 text-left">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold text-sm text-white">
                      {activeCard.title}
                    </h3>
                    {passportMode === "identity" && (
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    )}
                    {passportMode === "intelligence" && (
                      <BrainCircuit className="w-4 h-4 text-cyan-400" />
                    )}
                    {passportMode === "physical" && (
                      <Recycle className="w-4 h-4 text-emerald-400" />
                    )}
                  </div>

                  <div className="space-y-2 pt-1 font-mono text-[11px]">
                    {activeCard.rows.map((r) => (
                      <div
                        key={r.k}
                        className="flex justify-between gap-3 border-b border-slate-900 pb-1.5 last:border-0 last:pb-0"
                      >
                        <span className="text-slate-400">{r.k}:</span>
                        <span className={`font-medium text-right ${r.accent}`}>{r.v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center gap-2 text-xs text-emerald-300 text-left">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>{activeCard.footer}</span>
              </div>
            </div>
          </div>

          {/* Right (7 cols): 01 → 02 → 03 Progression Ribbon + Vision & Ecosystem Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 text-left">
              <div className="flex-1 p-3 rounded-xl bg-[#090F13] border border-slate-800">
                <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">
                  01
                </p>
                <p className="text-xs font-semibold text-white mt-0.5">
                  From Products to Intelligence
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-400 flex-shrink-0 self-center rotate-90 sm:rotate-0" />
              <div className="flex-1 p-3 rounded-xl bg-[#090F13] border border-slate-800">
                <p className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">02</p>
                <p className="text-xs font-semibold text-white mt-0.5">
                  From Intelligence to Value
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-cyan-400 flex-shrink-0 self-center rotate-90 sm:rotate-0" />
              <div className="flex-1 p-3 rounded-xl bg-[#090F13] border border-slate-800">
                <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">
                  03
                </p>
                <p className="text-xs font-semibold text-white mt-0.5">
                  From Value to a Circular Future.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              <div className="p-5 rounded-2xl bg-[#090F13] border border-emerald-500/25 space-y-2 text-left">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-emerald-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  Our Vision
                </span>
                <p className="text-xs sm:text-sm text-slate-200 font-light leading-relaxed">
                  We envision a world where{" "}
                  <span className="text-white font-medium">
                    every product is understood throughout its lifecycle
                  </span>
                  ,{" "}
                  <span className="text-white font-medium">
                    every embedded resource is intelligently identified and valued
                  </span>
                  , and{" "}
                  <span className="text-emerald-300 font-medium">
                    every recoverable material returns to productive use.
                  </span>
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#090F13] border border-cyan-500/25 space-y-2 text-left">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-cyan-400">
                  <BrainCircuit className="w-3.5 h-3.5" />
                  Integrated Ecosystem
                </span>
                <p className="text-xs sm:text-sm text-slate-200 font-light leading-relaxed">
                  <strong className="text-white font-semibold">GreenERZY EcoTech</strong> is
                  building an integrated ecosystem powered by{" "}
                  <span className="text-cyan-300 font-medium">
                    AI-driven digital intelligence
                  </span>{" "}
                  and{" "}
                  <span className="text-emerald-300 font-medium">
                    connected physical infrastructure
                  </span>{" "}
                  to transform how products and resources are identified, valued, managed and
                  recovered — creating lasting{" "}
                  <span className="text-white font-medium">
                    Economic Value, Environmental Sustainability and Societal Impact.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
