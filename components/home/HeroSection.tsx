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
  Factory,
  Recycle,
  CheckCircle2,
  Award,
} from "lucide-react";
import HeroBackground from "./HeroBackground";

const ROTATING_PHRASES = [
  {
    rest: "Product Has Value.",
    subtag: "Digital Identity & Lifecycle Visibility",
  },
  {
    rest: "Resource Matters.",
    subtag: "Gold, Copper, Lithium & Rare Earths",
  },
  {
    rest: "Device Joins a Smarter Cycle.",
    subtag: "2–4x Extended Life & Clean Recovery",
  },
];

const PASSPORT_MODES = {
  identity: {
    label: "01. Digital",
    title: "Cryptographic Product Identity",
    badge: "DPP Verified",
    rows: [
      { k: "Asset ID", v: "did:erzy:in:2026-X89", accent: "text-emerald-400" },
      { k: "Material BOM", v: "Au 0.24g • Cu 42.5g • Li-NMC", accent: "text-white" },
      { k: "EPR / ESPR", v: "100% Audit-Ready Provenance", accent: "text-cyan-400" },
    ],
    footer: "Connects products, OEMs & recyclers on shared rails",
  },
  intelligence: {
    label: "02. Intelligence",
    title: "AI Lifecycle Decision Engine",
    badge: "96.2% Health",
    rows: [
      { k: "Next Best Step", v: "Battery Cell Swap → 2nd Life", accent: "text-emerald-400" },
      { k: "Residual Value", v: "₹14,200 Trade-In Benchmark", accent: "text-white" },
      { k: "Triage Confidence", v: "Computer Vision Grade A", accent: "text-cyan-400" },
    ],
    footer: "Transforms raw device data into actionable recovery value",
  },
  physical: {
    label: "03. Physical",
    title: "Regional Recovery & Reintegration",
    badge: ">95% Purity",
    rows: [
      { k: "Routing Node", v: "Guwahati Regional Hub 01", accent: "text-emerald-400" },
      { k: "Recovery Process", v: "Zero-Emission Hydrometallurgy", accent: "text-white" },
      { k: "Feedstock Loop", v: "Returned to Manufacturing", accent: "text-amber-400" },
    ],
    footer: "Turns intelligence into real-world industrial recovery",
  },
} as const;

export default function HeroSection() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [passportMode, setPassportMode] = useState<keyof typeof PASSPORT_MODES>("identity");

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  const activePhrase = ROTATING_PHRASES[phraseIdx];
  const activeCard = PASSPORT_MODES[passportMode];

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 overflow-hidden circuit-grid">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <HeroBackground />
      {/* Darken behind text for crisp readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#06090A]/95 via-[#06090A]/60 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Recognition & Eyebrow Bar */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-mono tracking-wider uppercase">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Intelligence for a Circular &amp; Sustainable Economy</span>
              </div>

              {/* DPIIT Startup India Dark-Tech Institutional Badge */}
              <div
                title="DPIIT #startupindia Recognized"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-[11px] font-mono text-slate-200"
              >
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-slate-400">Recognized by</span>
                <span className="font-bold text-white tracking-wide">DPIIT</span>
                <span className="text-emerald-400 font-semibold">#startupindia</span>
              </div>
            </div>

            {/* Kinetic "Every" Sticky Headline */}
            <div className="space-y-2">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.1]">
                <span className="inline-flex flex-wrap items-baseline gap-x-3">
                  <span className="text-gradient-emerald">Every</span>
                  <span
                    key={phraseIdx}
                    className="text-white transition-all duration-500 inline-block"
                  >
                    {activePhrase.rest}
                  </span>
                </span>
              </h1>
              <p className="text-xs font-mono text-emerald-400/90 tracking-wide flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{activePhrase.subtag}</span>
                <span className="text-slate-600">&bull;</span>
                <button
                  type="button"
                  onClick={() => setPhraseIdx((prev) => (prev + 1) % ROTATING_PHRASES.length)}
                  className="text-slate-400 hover:text-emerald-300 underline decoration-slate-700 underline-offset-4 transition-colors"
                >
                  Next pillar ({phraseIdx + 1}/3)
                </button>
              </p>
            </div>

            {/* Supporting Value Proposition */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-light">
              Building an intelligent ecosystem for the entire electronics and electrical economy—so devices last <span className="text-white font-medium">2–4x longer</span>, repairs are effortless, and critical metals like <span className="text-white font-medium">gold, copper, and lithium</span> return cleanly to manufacturing.
            </p>

            {/* Primary & Secondary CTAs (4 Pathways) */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  href="/ecosystem"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-semibold text-sm tracking-wide transition-all duration-200 shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 group"
                >
                  <span>Explore Our Ecosystem</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/join?tab=partner"
                  className="px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-emerald-500/35 hover:border-emerald-400 text-emerald-300 font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <span>Partner With Us</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-slate-400 pt-1">
                <Link
                  href="/investors"
                  className="hover:text-emerald-300 transition-colors flex items-center gap-1"
                >
                  <span>Invest With Us</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-slate-700">&bull;</span>
                <Link
                  href="/join"
                  className="hover:text-emerald-300 transition-colors flex items-center gap-1"
                >
                  <span>Join Our Mission</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-slate-700 hidden sm:inline">&bull;</span>
                <span className="text-slate-500 hidden sm:inline">Connected by intelligence. Driven by purpose.</span>
              </div>
            </div>

            {/* 3-Step Progression Ribbon */}
            <div className="pt-5 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">01</p>
                <p className="text-xs font-semibold text-white mt-0.5">From Products to Intelligence</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <p className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">02</p>
                <p className="text-xs font-semibold text-white mt-0.5">From Intelligence to Value</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">03</p>
                <p className="text-xs font-semibold text-white mt-0.5">From Value to a Circular Future</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Intelligence-to-Value Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md w-full">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-emerald-500/10 blur-xl opacity-60" />
              <div className="relative rounded-2xl bg-[#090F13]/90 border border-emerald-500/30 p-6 backdrop-blur-xl shadow-2xl space-y-5">
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                      <Cpu className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-display font-semibold text-white text-sm">
                        Lifecycle Intelligence Preview
                      </p>
                      <p className="text-[10px] font-mono text-slate-400">
                        Hardware + AI + Recovery
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/25">
                    {activeCard.badge}
                  </span>
                </div>

                {/* 3-Layer Switcher */}
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-950/90 rounded-xl border border-slate-800 text-[11px] font-mono">
                  {(Object.keys(PASSPORT_MODES) as Array<keyof typeof PASSPORT_MODES>).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPassportMode(key)}
                      className={`py-1.5 px-2 rounded-lg transition-all ${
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
                    {passportMode === "identity" && <ShieldCheck className="w-4 h-4 text-emerald-400" />}
                    {passportMode === "intelligence" && <BrainCircuit className="w-4 h-4 text-cyan-400" />}
                    {passportMode === "physical" && <Recycle className="w-4 h-4 text-emerald-400" />}
                  </div>

                  <div className="space-y-2 pt-1 font-mono text-[11px]">
                    {activeCard.rows.map((r) => (
                      <div key={r.k} className="flex justify-between gap-3 border-b border-slate-900 pb-1.5 last:border-0 last:pb-0">
                        <span className="text-slate-400">{r.k}:</span>
                        <span className={`font-medium text-right ${r.accent}`}>{r.v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center gap-2 text-xs text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>{activeCard.footer}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
