import React from "react";
import Link from "next/link";
import { ArrowUpRight, RefreshCw, Sun, Globe, Flag, Sparkles } from "lucide-react";

const VISION_PILLARS = [
  {
    num: "01 / OUR VISION",
    title: "Greener for the environment.",
    desc: "Keeping resources in active use, eliminating hazardous waste, and creating space for a regenerative future.",
    icon: ArrowUpRight,
    accent: "text-emerald-400",
  },
  {
    num: "02 / OUR VISION",
    title: "Stronger for the economy.",
    desc: "Unlocking stranded economic value in devices and critical minerals to power new circular industries and local enterprises.",
    icon: RefreshCw,
    accent: "text-cyan-400",
  },
  {
    num: "03 / OUR VISION",
    title: "Better for society.",
    desc: "Bringing citizens, repair technicians, industries, and institutions together to build shared and lasting progress.",
    icon: Sun,
    accent: "text-teal-400",
  },
];

export default function ProgressAndIndiaSection() {
  return (
    <section className="py-24 bg-[#080D10] border-b border-slate-800/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
        {/* Section 9: PROGRESS WITH PURPOSE */}
        <div className="space-y-12">
          <div className="max-w-3xl space-y-3 text-left">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              Progress With Purpose
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              A better cycle. <br />
              An even <span className="text-gradient-emerald italic">better tomorrow.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VISION_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.num}
                  className="pt-6 border-t border-slate-800 space-y-4 text-left group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400 tracking-wider">
                      {pillar.num}
                    </span>
                    <Icon className={`w-5 h-5 ${pillar.accent} group-hover:scale-110 transition-transform`} />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white leading-snug group-hover:text-emerald-300 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-400 font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 10: BUILDING FOR INDIA. CONNECTING WITH THE WORLD. */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0B1418] via-[#090F13] to-[#05080A] border border-emerald-500/30 p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5" />
                <span>Building for India. Connecting With the World.</span>
              </div>

              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                An Indian Vision. A Global Opportunity. <br />
                <span className="text-gradient-emerald">
                  Advancing India’s Digital &amp; Circular Economy.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                India is entering a defining era of industrial transformation—driven by electronics manufacturing, digital public infrastructure, AI, and clean resource security. Starting in Assam and the Northeast, GreenERZY is building scalable circular capabilities designed to empower Indian industries and connect with global supply chains.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
                <Link
                  href="/vision"
                  className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors"
                >
                  <span>Explore Our Vision &amp; Roadmap</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <span>&bull;</span>
                <span>Guwahati, Assam &rarr; Pan-India &rarr; Global</span>
              </div>
            </div>

            {/* Right: Dark-Tech Institutional Alignment Card (Viksit Bharat @ 2047) */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-4 text-center">
                <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                  Our Vision Complements
                </p>

                <div className="py-4 px-4 rounded-xl bg-gradient-to-b from-slate-900 to-slate-950 border border-emerald-500/25 space-y-2">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-400/40 flex items-center justify-center mx-auto">
                    <Flag className="w-5 h-5 text-emerald-400" />
                  </div>
                  <p className="font-display font-extrabold text-xl tracking-wide text-white">
                    VIKSIT BHARAT <span className="text-emerald-400">@2047</span>
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                    A Vision of a Developed India
                  </p>
                </div>

                <p className="text-[11px] text-slate-400 font-light leading-relaxed">
                  Aligning domestic critical mineral security, circular manufacturing, and green-tech employment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
