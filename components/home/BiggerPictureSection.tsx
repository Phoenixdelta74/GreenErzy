"use client";

import React, { useState } from "react";
import { Tag, LineChart, RefreshCw, Sparkles, ArrowRight } from "lucide-react";

const INTELLIGENCES = [
  {
    id: "product",
    icon: Tag,
    title: "Product Intelligence",
    tagline: "Every device carries a verifiable digital identity.",
    description:
      "Understand products beyond their physical shell: cryptographic identity, component Bill of Materials (BOM), repair manuals, and complete lifecycle history.",
    example: "Example: Knowing a laptop’s exact battery cycle count & genuine screen replacement history in 1 scan.",
    accent: "text-emerald-400",
    borderActive: "border-emerald-400 bg-emerald-500/10",
  },
  {
    id: "industrial",
    icon: LineChart,
    title: "Industrial Intelligence",
    tagline: "Connect fragmented factories, repairers & enterprises.",
    description:
      "Connect OEMs, logistics carriers, service networks, and enterprise IT fleets for real-time custody tracking, automated EPR compliance, and faster operations.",
    example: "Example: Routing retired corporate laptops directly from offices to certified refurbishers instead of scrapyards.",
    accent: "text-cyan-400",
    borderActive: "border-cyan-400 bg-cyan-500/10",
  },
  {
    id: "resource",
    icon: RefreshCw,
    title: "Resource Intelligence",
    tagline: "Turn urban electronics into high-grade mineral reserves.",
    description:
      "Unlock the hidden value of critical materials—gold, copper, lithium, cobalt, and rare earths—through visibility, precision recovery, and clean reintegration.",
    example: "Example: 1 ton of circuit boards yields up to 50x more gold than 1 ton of mined ore—recovered without toxic burning.",
    accent: "text-amber-400",
    borderActive: "border-amber-400 bg-amber-500/10",
  },
];

export default function BiggerPictureSection() {
  const [activeId, setActiveId] = useState("product");
  const activeItem = INTELLIGENCES.find((i) => i.id === activeId) || INTELLIGENCES[0];

  return (
    <section className="py-24 bg-[#0A0F13] border-t border-b border-slate-800/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-20">
        {/* Section 2: THE BIGGER PICTURE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The Bigger Picture</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.12]">
              A new economy. <br />
              <span className="text-gradient-emerald">A world of possibility.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-4 text-left">
            <p className="text-base sm:text-lg text-slate-200 font-light leading-relaxed">
              The electronics and electrical economy are evolving. Connecting products, understanding resources, and unlocking value throughout their lifecycle is the next industrial frontier.
            </p>
            <p className="text-sm text-slate-400 font-light leading-relaxed">
              <strong className="text-white font-medium">GreenERZY EcoTech</strong> is building AI-powered digital intelligence infrastructure paired with an integrated network of advanced physical hubs—connecting products, industries, and recovery systems into one seamless circular economy.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800/80" />

        {/* Section 3: A NEW INDUSTRIAL OPPORTUNITY */}
        <div className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-3 text-left">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                A New Industrial Opportunity
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.12]">
                The next opportunity is about connecting everything.
              </h2>
            </div>
            <div className="lg:col-span-5 text-left">
              <p className="text-sm text-slate-300 font-light leading-relaxed">
                Every product carries information, components, materials, and economic potential through its whole life. Today, that value is scattered across disconnected silos. <span className="text-emerald-400 font-medium">We connect it.</span>
              </p>
            </div>
          </div>

          {/* 3 Interactive Intelligence Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INTELLIGENCES.map((item) => {
              const Icon = item.icon;
              const isSelected = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`p-7 rounded-2xl text-left transition-all duration-200 border flex flex-col justify-between space-y-5 group ${
                    isSelected
                      ? `bg-[#0C1418] ${item.borderActive} shadow-xl`
                      : "bg-[#070B0E] border-slate-800/90 hover:border-slate-700"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                        <Icon className={`w-5 h-5 ${item.accent}`} />
                      </div>
                      <span className="text-[10px] font-mono uppercase text-slate-500">
                        {isSelected ? "Active" : "Inspect"}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-xl text-white group-hover:text-emerald-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className={`text-xs font-mono mt-1 ${item.accent}`}>{item.tagline}</p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 text-[11px] font-mono text-slate-400">
                    {item.example}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Concrete Highlight Strip */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#06090A] border border-emerald-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs font-mono text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
              <span>
                <strong className="text-white">{activeItem.title}:</strong> {activeItem.example}
              </span>
            </div>
            <span className="text-[11px] font-mono text-emerald-400 whitespace-nowrap flex items-center gap-1">
              <span>Unified on GreenERZY</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
