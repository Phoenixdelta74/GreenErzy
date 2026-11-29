"use client";

import React, { useState } from "react";
import {
  Cpu,
  BatteryCharging,
  Layers,
  Box,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const CIRCULAR_ACTIVITIES = [
  {
    num: "01",
    title: "Product Life Extension",
    desc: "Prolonging active hardware utility through predictive diagnostics and responsible ownership.",
  },
  {
    num: "02",
    title: "Repair, Reuse & Refurbishment",
    desc: "Connecting certified repair spokes and second-life marketplaces with verified component ledgers.",
  },
  {
    num: "03",
    title: "Remanufacturing & Component Recovery",
    desc: "Harvesting high-grade modules—processors, memory, displays—for certified reuse.",
  },
  {
    num: "04",
    title: "Responsible Collection & Processing",
    desc: "Traceable hub-and-spoke reverse logistics preventing hazardous informal dumping.",
  },
  {
    num: "05",
    title: "Resource Efficiency & Secondary Supply",
    desc: "Extracting >95% purity strategic elements to reduce reliance on virgin open-pit mining.",
  },
  {
    num: "06",
    title: "Reintegration into Value Chains",
    desc: "Returning refined metals and circular polymers directly to manufacturing partners.",
  },
];

const FOCUS_STREAMS = [
  {
    id: "ewaste",
    title: "Electrical & Electronic Waste",
    short: "E-Waste",
    icon: Cpu,
    inputs: "Smartphones, laptops, servers, printed circuit boards (PCBs), appliances",
    recovered: "Gold (Au), Silver (Ag), Copper (Cu), Palladium (Pd), Rare Earth Magnets",
    impact: "Prevents toxic heavy-metal leaching while turning urban silicon into high-grade mineral feedstock.",
    accent: "text-emerald-400",
  },
  {
    id: "battery",
    title: "Battery Waste & Resource Recovery",
    short: "Battery Waste",
    icon: BatteryCharging,
    inputs: "EV packs, consumer Li-ion cells, industrial UPS & storage batteries",
    recovered: "Lithium (Li), Cobalt (Co), Nickel (Ni), Manganese (Mn), Graphite",
    impact: "Secures domestic critical battery minerals and eliminates thermal-runaway landfill hazards.",
    accent: "text-cyan-400",
  },
  {
    id: "plastic",
    title: "Plastic Waste & Material Circularity",
    short: "Plastic Waste",
    icon: Layers,
    inputs: "ABS, polycarbonate device casings, cables, industrial polymer housings",
    recovered: "High-purity recycled polymer pellets & flame-retardant resin feedstocks",
    impact: "Replaces virgin petroleum plastics in new hardware enclosures and industrial molding.",
    accent: "text-teal-400",
  },
  {
    id: "other",
    title: "Other Resource Streams",
    short: "Other Streams",
    icon: Box,
    inputs: "Solar PV modules, power electronics, industrial sensors & specialty alloys",
    recovered: "Silicon wafers, aluminum frames, specialty conductors & glass",
    impact: "Scales circular infrastructure across emerging clean-energy and industrial hardware verticals.",
    accent: "text-amber-400",
  },
];

const WHY_THIS_MATTERS = [
  "Reducing environmental pollution and improper informal disposal.",
  "Recovering valuable and critical strategic materials.",
  "Supporting domestic resource availability and mineral security.",
  "Enabling formal, clean industrial processing and recycling.",
  "Creating new circular businesses, skilled jobs, and investment opportunities.",
  "Strengthening resilient, low-carbon manufacturing supply chains.",
];

export default function CircularResourceSection() {
  const [activeStreamId, setActiveStreamId] = useState("ewaste");
  const activeStream = FOCUS_STREAMS.find((s) => s.id === activeStreamId) || FOCUS_STREAMS[0];

  return (
    <section className="py-24 bg-[#05080A] relative overflow-hidden circuit-grid border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
        {/* Section 7: CIRCULAR ECONOMY & RESOURCE MANAGEMENT */}
        <div className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider">
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Circular Economy &amp; Resource Management</span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
                From a Product Economy to a{" "}
                <span className="text-gradient-emerald">Circular Resource Economy.</span>
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-3 text-left">
              <p className="text-sm text-slate-300 font-light leading-relaxed">
                Extending Value. Conserving Resources. Creating a Circular Future. When products can no longer serve their original purpose, their components and materials still hold immense economic potential.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CIRCULAR_ACTIVITIES.map((act) => (
              <div
                key={act.num}
                className="p-6 rounded-2xl bg-[#090F13] border border-slate-800/90 hover:border-emerald-500/40 transition-all space-y-3 text-left"
              >
                <span className="text-xs font-mono text-emerald-400 font-bold">{act.num}</span>
                <h3 className="font-display font-bold text-lg text-white">{act.title}</h3>
                <p className="text-xs text-slate-400 font-light leading-relaxed">{act.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-2xl bg-[#090F13] border border-emerald-500/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
            <p className="text-sm font-display font-semibold text-white">
              &ldquo;Circular economy is the larger economic vision. Responsible resource recovery is an essential part of making it work.&rdquo;
            </p>
            <span className="text-xs font-mono text-emerald-400 whitespace-nowrap">
              Value Retained &bull; Waste Eliminated
            </span>
          </div>
        </div>

        {/* Section 8: END-OF-LIFE & RESOURCE RECOVERY */}
        <div className="space-y-10 pt-8 border-t border-slate-800/80">
          <div className="max-w-3xl space-y-4 text-left">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              End-of-Life &amp; Resource Recovery
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              Turning End-of-Life Challenges into{" "}
              <span className="text-gradient-emerald">Resource Opportunities.</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
              When products reach the end of their useful life, resources still matter. E-waste, battery waste, and plastic waste are not isolated disposal problems—they are vital domestic resource streams connected to national industrial supply chains.
            </p>
          </div>

          {/* Interactive 4 Focus Streams */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: 4 Selectable Streams */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {FOCUS_STREAMS.map((stream) => {
                const Icon = stream.icon;
                const isSelected = activeStreamId === stream.id;
                return (
                  <button
                    key={stream.id}
                    type="button"
                    onClick={() => setActiveStreamId(stream.id)}
                    className={`p-4 rounded-2xl text-left transition-all border flex items-center gap-4 ${
                      isSelected
                        ? "bg-emerald-500/15 border-emerald-400 shadow-lg shadow-emerald-500/10"
                        : "bg-[#090F13] border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        isSelected
                          ? "bg-emerald-400 text-slate-950"
                          : "bg-slate-900 border border-slate-800 text-emerald-400"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-sm text-white">{stream.title}</p>
                      <p className="text-[11px] font-mono text-slate-400 mt-0.5">
                        {isSelected ? "Inspecting material stream" : "Click to inspect recovery"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Stream Breakdown + Why This Matters */}
            <div className="lg:col-span-7 space-y-6">
              {/* Active Stream Inspector */}
              <div className="rounded-2xl bg-[#090F13] border border-emerald-500/30 p-6 sm:p-8 space-y-5 text-left shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">
                      Our Areas of Focus
                    </span>
                    <h3 className="font-display font-bold text-2xl text-white mt-0.5">
                      {activeStream.title}
                    </h3>
                  </div>
                  <Sparkles className={`w-5 h-5 ${activeStream.accent}`} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                    <p className="font-mono uppercase text-[10px] text-slate-400">Input Streams</p>
                    <p className="text-slate-200 leading-relaxed font-light">{activeStream.inputs}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-950/80 border border-emerald-500/20 space-y-1">
                    <p className="font-mono uppercase text-[10px] text-emerald-400">Materials Recovered</p>
                    <p className="text-emerald-200 leading-relaxed font-medium">{activeStream.recovered}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-xs text-slate-300 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{activeStream.impact}</span>
                </div>
              </div>

              {/* Why This Matters */}
              <div className="rounded-2xl bg-[#080D10] border border-slate-800 p-6 space-y-4 text-left">
                <p className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                  Why This Matters
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {WHY_THIS_MATTERS.map((pt) => (
                    <div key={pt} className="flex items-start gap-2 text-xs text-slate-300 font-light">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-xs sm:text-sm font-mono text-slate-400 pt-2">
            E-waste, battery waste, and plastic waste management form part of our wider ecosystem—not the limits of our ambition.
          </p>
        </div>
      </div>
    </section>
  );
}
