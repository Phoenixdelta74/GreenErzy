"use client";

import React from "react";
import { Network, BrainCircuit, Factory, Layers } from "lucide-react";

const DIMENSIONS = [
  {
    num: "01",
    tag: "DIGITAL INFRASTRUCTURE",
    verb: "Digital connects.",
    headline: "Connecting Products, People, Businesses and Ecosystems.",
    description:
      "Building digital platforms and cryptographic product passports that enable persistent device identity, lifecycle visibility, enterprise ERP connectivity, and effortless compliance.",
    proof: "Digital Product Passports • Custody Ledgers • Open APIs",
    icon: Network,
    accent: "text-emerald-400",
    border: "border-emerald-500/30 hover:border-emerald-400",
  },
  {
    num: "02",
    tag: "INTELLIGENCE ENGINE",
    verb: "Intelligence empowers.",
    headline: "Transforming Data into Intelligence. Intelligence into Value.",
    description:
      "Applying Artificial Intelligence, computer vision grading, and predictive analytics to estimate remaining useful life, price residual hardware value, and optimize reverse logistics.",
    proof: "AI Component Triage • RUL Forecasting • Resource Mapping",
    icon: BrainCircuit,
    accent: "text-cyan-400",
    border: "border-cyan-500/30 hover:border-cyan-400",
  },
  {
    num: "03",
    tag: "PHYSICAL INFRASTRUCTURE",
    verb: "Physical infrastructure delivers.",
    headline: "Turning Intelligence into Real-World Capabilities.",
    description:
      "Developing connected industrial facilities, regional aggregation hubs, and neighborhood repair spokes that deliver certified refurbishment, safe dismantling, and clean mineral recovery.",
    proof: "Regional Hubs • Authorized Repair Spokes • Clean Smelting",
    icon: Factory,
    accent: "text-teal-400",
    border: "border-teal-500/30 hover:border-teal-400",
  },
];

export default function ThreeDimensionsSection() {
  return (
    <section className="py-24 bg-[#06090A] relative overflow-hidden circuit-grid border-b border-slate-800/80">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-emerald-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-400 uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>The GreenERZY Approach</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            Three Dimensions. One Connected Vision. <br className="hidden sm:block" />
            <span className="text-gradient-emerald">An Integrated Ecosystem. Built for the Future.</span>
          </h2>

          <p className="text-base text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
            GreenERZY unites three interconnected layers of technology and infrastructure—so digital insights translate directly into physical circular outcomes.
          </p>
        </div>

        {/* 3 Dimension Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {DIMENSIONS.map((dim) => {
            const Icon = dim.icon;
            return (
              <div
                key={dim.num}
                className={`p-7 sm:p-8 rounded-2xl bg-[#090F13] border ${dim.border} transition-all duration-300 flex flex-col justify-between space-y-6 group hover:-translate-y-1 hover:shadow-xl`}
              >
                <div className="space-y-4 text-left">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono uppercase tracking-widest ${dim.accent} bg-slate-950 px-2.5 py-1 rounded border border-slate-800`}>
                      {dim.num} / {dim.tag}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-emerald-500/40 transition-colors">
                      <Icon className={`w-5 h-5 ${dim.accent}`} />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-xl text-white leading-snug group-hover:text-emerald-300 transition-colors">
                    {dim.headline}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    {dim.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 space-y-1.5 text-left">
                  <p className={`text-xs font-display font-bold ${dim.accent}`}>{dim.verb}</p>
                  <p className="text-[11px] font-mono text-slate-400">{dim.proof}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing Signature Strip */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-[#090F13] via-[#0C1418] to-[#090F13] border border-emerald-500/25 text-center">
          <p className="font-display font-bold text-base sm:text-lg text-white tracking-wide">
            <span className="text-emerald-400">Digital connects.</span>{" "}
            <span className="text-cyan-400">Intelligence empowers.</span>{" "}
            <span className="text-white">Physical infrastructure delivers.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
