"use client";

import React from "react";
import Image from "next/image";
import { Network, BrainCircuit, Factory, Layers } from "lucide-react";
import digitalInfraImg from "@/public/images/dimensions/01-digital-infrastructure.jpg";
import intelligenceEngineImg from "@/public/images/dimensions/02-intelligence-engine.jpg";
import physicalInfraImg from "@/public/images/dimensions/03-physical-infrastructure.jpg";

const DIMENSIONS = [
  {
    num: "01",
    tag: "DIGITAL INFRASTRUCTURE",
    verb: "Digital connects.",
    headline: "Connecting Products, People, Businesses and Ecosystems.",
    description:
      "Building digital platforms led by AI-powered Digital Product Identity and Blockchain custody rails—supporting Digital Product Passports, lifecycle visibility, enterprise connectivity, and effortless compliance.",
    proof: "Digital Product Identity • Blockchain Custody • Digital Product Passports",
    icon: Network,
    accent: "text-emerald-400",
    numBg: "bg-emerald-500/15 border-emerald-400/40 text-emerald-300",
    border: "border-emerald-500/30 hover:border-emerald-400/70",
    image: digitalInfraImg,
    alt: "Modern connected software and hardware desk displaying network nodes and structured product identity workflows",
    cardLeft: true,
  },
  {
    num: "02",
    tag: "INTELLIGENCE ENGINE",
    verb: "Intelligence empowers.",
    headline: "Transforming Data into Intelligence. Intelligence into Value.",
    description:
      "Applying Artificial Intelligence, computer vision grading, and predictive analytics to estimate remaining useful life, assess residual hardware value, and optimize reverse logistics.",
    proof: "AI Component Triage • RUL Forecasting • Resource Intelligence",
    icon: BrainCircuit,
    accent: "text-cyan-400",
    numBg: "bg-cyan-500/15 border-cyan-400/40 text-cyan-300",
    border: "border-cyan-500/30 hover:border-cyan-400/70",
    image: intelligenceEngineImg,
    alt: "R&D engineer analyzing electronics lifecycle charts and component grading dashboards on dual widescreen monitors",
    cardLeft: false,
  },
  {
    num: "03",
    tag: "PHYSICAL INFRASTRUCTURE",
    verb: "Physical infrastructure delivers.",
    headline: "Turning Intelligence into Real-World Capabilities.",
    description:
      "Developing connected industrial facilities and distributed physical infrastructure networks that enable certified refurbishment, safe dismantling, and responsible material recovery.",
    proof: "Connected Industrial Facilities • Authorized Repair • Material Recovery",
    icon: Factory,
    accent: "text-teal-400",
    numBg: "bg-teal-500/15 border-teal-400/40 text-teal-300",
    border: "border-teal-500/30 hover:border-teal-400/70",
    image: physicalInfraImg,
    alt: "Modern skylight-lit circular electronics recovery warehouse bay with refurbishment stations, modular equipment, and organized crates",
    cardLeft: true,
  },
];

export default function ThreeDimensionsSection() {
  return (
    <section className="py-24 bg-[#06090A] relative overflow-hidden circuit-grid border-b border-slate-800/80">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-400 uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>The GreenERZY Approach</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            Three Dimensions. One Connected Vision. <br className="hidden sm:block" />
            <span className="text-gradient-emerald">
              An Integrated Ecosystem. Built for the Future.
            </span>
          </h2>

          <p className="text-base text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
            GreenERZY unites three interconnected layers of technology and infrastructure—so
            digital insights translate directly into physical circular outcomes.
          </p>
        </div>

        {/* 3 Alternating Zig-Zag Pillar Rows */}
        <div className="space-y-10 lg:space-y-14">
          {DIMENSIONS.map((dim) => {
            const Icon = dim.icon;
            return (
              <div
                key={dim.num}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
              >
                {/* Solid Pillar Card */}
                <div
                  className={`lg:col-span-6 p-7 sm:p-9 rounded-2xl bg-[#090F13] border ${dim.border} transition-all duration-300 flex flex-col justify-between space-y-6 text-left shadow-xl ${
                    dim.cardLeft ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="space-y-5">
                    {/* Bold, Large Pillar Title */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full border font-mono text-xs font-bold tracking-wider ${dim.numBg}`}
                        >
                          PILLAR {dim.num}
                        </span>
                        <h3
                          className={`font-display font-extrabold text-2xl sm:text-3xl lg:text-[2.15rem] uppercase tracking-tight leading-[1.08] ${dim.accent}`}
                        >
                          {dim.tag}
                        </h3>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                        <Icon className={`w-6 h-6 ${dim.accent}`} />
                      </div>
                    </div>

                    <p className="font-display font-bold text-lg sm:text-xl text-white leading-snug">
                      {dim.headline}
                    </p>

                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                      {dim.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 space-y-1.5">
                    <p className={`text-sm font-display font-bold ${dim.accent}`}>{dim.verb}</p>
                    <p className="text-xs font-mono text-slate-400">{dim.proof}</p>
                  </div>
                </div>

                {/* Photorealistic Representative Picture (Liquid Glass Frame Only) */}
                <div
                  className={`lg:col-span-6 ${
                    dim.cardLeft ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div
                    className="p-2 sm:p-2.5 rounded-3xl"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 55%, rgba(0,229,153,0.05) 100%)",
                      backdropFilter: "blur(20px) saturate(160%)",
                      WebkitBackdropFilter: "blur(20px) saturate(160%)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.32), 0 22px 55px rgba(0,0,0,0.5)",
                    }}
                  >
                    <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/15 bg-[#050809]">
                      <Image
                        src={dim.image}
                        alt={dim.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 600px"
                        className="object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(125deg, rgba(255,255,255,0.1) 0%, transparent 28%, transparent 72%, rgba(255,255,255,0.05) 100%)",
                        }}
                      />
                    </div>
                  </div>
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
